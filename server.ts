import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ALLOWED_REDIRECT_HOSTS = new Set([
  'docs.google.com',
  'googleusercontent.com',
]);

function isAllowedGoogleHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (ALLOWED_REDIRECT_HOSTS.has(lower)) return true;
  return lower.endsWith('.googleusercontent.com');
}

function parseGoogleSheetUrl(raw: string): { sheetId: string; gid: string | null } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname.toLowerCase() !== 'docs.google.com') return null;

    const match = parsed.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]{20,100})/);
    if (!match) return null;

    let gid = parsed.searchParams.get('gid');
    if (!gid && parsed.hash) {
      const hashMatch = parsed.hash.match(/gid=(\d+)/);
      if (hashMatch) gid = hashMatch[1];
    }
    if (gid && !/^\d+$/.test(gid)) {
      gid = null;
    }

    return { sheetId: match[1], gid };
  } catch {
    return null;
  }
}

function unwrapGoogleRedirectUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if ((host === 'www.google.com' || host === 'google.com') && parsed.pathname === '/url') {
      const q = parsed.searchParams.get('q') || parsed.searchParams.get('url');
      if (q) return q;
    }
  } catch {
    // Keep original
  }
  return trimmed;
}

function extractYouTubeVideoId(url: string): string | null {
  let trimmed = unwrapGoogleRedirectUrl(url).trim().replace(/^["']|["']$/g, '');
  if (!trimmed) return null;

  if (/^(www\.|m\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const hostname = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com' ||
      hostname === 'youtube-nocookie.com'
    ) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const parts = parsed.pathname.split('/').filter(Boolean);
      if (
        parts.length >= 2 &&
        (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v') &&
        /^[a-zA-Z0-9_-]{11}$/.test(parts[1])
      ) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

function sanitizeHttpsUrl(raw: string): string | undefined {
  const trimmed = unwrapGoogleRedirectUrl(raw).trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

interface ParsedCell {
  text: string;
  hrefs: string[];
}

interface ParsedReel {
  id: string;
  title: string;
  youtubeUrl: string;
  videoId: string;
  category?: string;
  thumbnailUrl?: string;
  note?: string;
  source: 'sheet';
}

const MAX_ZIP_ENTRIES = 80;
const MAX_XML_ENTRY_BYTES = 2_000_000;

/**
 * Extracts UTF-8 XML entries from an XLSX buffer via the ZIP central directory
 * (handles Google Sheets data-descriptor ZIP files safely with strict size limits).
 */
function readZipXmlEntries(buf: Buffer): Map<string, string> {
  const entries = new Map<string, string>();
  let eocd = -1;
  for (let p = buf.length - 22; p >= 0 && p > buf.length - 65558; p--) {
    if (buf.readUInt32LE(p) === 0x06054b50) {
      eocd = p;
      break;
    }
  }
  if (eocd < 0) return entries;

  const cdOffset = buf.readUInt32LE(eocd + 16);
  const totalEntries = Math.min(buf.readUInt16LE(eocd + 10), MAX_ZIP_ENTRIES);
  let cp = cdOffset;

  for (let e = 0; e < totalEntries && cp + 46 <= buf.length; e++) {
    if (buf.readUInt32LE(cp) !== 0x02014b50) break;
    const method = buf.readUInt16LE(cp + 10);
    const compSize = buf.readUInt32LE(cp + 20);
    const nLen = buf.readUInt16LE(cp + 28);
    const xLen = buf.readUInt16LE(cp + 30);
    const cLen = buf.readUInt16LE(cp + 32);
    const localOff = buf.readUInt32LE(cp + 42);
    const name = buf.subarray(cp + 46, cp + 46 + nLen).toString('utf8');

    cp += 46 + nLen + xLen + cLen;

    if (!name.endsWith('.xml') && !name.endsWith('.rels')) continue;
    if (localOff + 30 > buf.length) continue;

    const lNLen = buf.readUInt16LE(localOff + 26);
    const lXLen = buf.readUInt16LE(localOff + 28);
    const dataStart = localOff + 30 + lNLen + lXLen;
    if (dataStart + compSize > buf.length) continue;

    const compData = buf.subarray(dataStart, dataStart + compSize);
    try {
      const raw =
        method === 8
          ? zlib.inflateRawSync(compData, { maxOutputLength: MAX_XML_ENTRY_BYTES })
          : method === 0 && compData.length <= MAX_XML_ENTRY_BYTES
            ? compData
            : null;
      if (raw) {
        entries.set(name, raw.toString('utf8'));
      }
    } catch {
      // Skip unreadable or oversized XML entry
    }
  }

  return entries;
}

function colLettersToIndex(letters: string): number {
  let idx = 0;
  for (let i = 0; i < letters.length; i++) {
    idx = idx * 26 + (letters.charCodeAt(i) - 64);
  }
  return Math.max(0, idx - 1);
}

function parseCellRef(ref: string): { row: number; col: number } | null {
  const m = ref.match(/^([A-Z]+)(\d+)$/i);
  if (!m) return null;
  return {
    col: colLettersToIndex(m[1].toUpperCase()),
    row: Math.max(0, Number(m[2]) - 1),
  };
}

/**
 * Parses Google Sheets XLSX bytes into rows preserving BOTH display text AND
 * underlying hyperlink / YouTube Smart Chip target URLs!
 */
function parseXlsxToRows(buf: Buffer): ParsedCell[][] {
  const entries = readZipXmlEntries(buf);
  const sharedStringsXml = entries.get('xl/sharedStrings.xml') ?? '';
  const sharedStrings: string[] = [];

  const siRegex = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
  const tRegex = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
  let siMatch: RegExpExecArray | null;
  while ((siMatch = siRegex.exec(sharedStringsXml)) !== null) {
    let combined = '';
    tRegex.lastIndex = 0;
    let tMatch: RegExpExecArray | null;
    while ((tMatch = tRegex.exec(siMatch[1])) !== null) {
      combined += decodeXmlEntities(tMatch[1]);
    }
    sharedStrings.push(combined.trim());
  }

  // Locate target worksheet (sheet1.xml fallback)
  const sheetXmlPath = entries.has('xl/worksheets/sheet1.xml')
    ? 'xl/worksheets/sheet1.xml'
    : [...entries.keys()].find((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k));
  if (!sheetXmlPath) return [];

  const sheetXml = entries.get(sheetXmlPath) ?? '';
  const relsPath = sheetXmlPath.replace('xl/worksheets/', 'xl/worksheets/_rels/') + '.rels';
  const relsXml = entries.get(relsPath) ?? '';

  // Map rId -> Target URL
  const relTargets = new Map<string, string>();
  const relRegex = /<Relationship\b([^>]+)\/?>/g;
  let relMatch: RegExpExecArray | null;
  while ((relMatch = relRegex.exec(relsXml)) !== null) {
    const attrs = relMatch[1];
    const idMatch = attrs.match(/\bId="([^"]+)"/);
    const targetMatch = attrs.match(/\bTarget="([^"]+)"/);
    if (idMatch && targetMatch) {
      relTargets.set(idMatch[1], unwrapGoogleRedirectUrl(decodeXmlEntities(targetMatch[1])));
    }
  }

  // Map cell ref (e.g. "C3") -> hyperlink URL(s)
  const cellHyperlinks = new Map<string, string[]>();
  const hlRegex = /<hyperlink\b([^>]+)\/?>/g;
  let hlMatch: RegExpExecArray | null;
  while ((hlMatch = hlRegex.exec(sheetXml)) !== null) {
    const attrs = hlMatch[1];
    const refMatch = attrs.match(/\bref="([^"]+)"/);
    const rIdMatch = attrs.match(/\br:id="([^"]+)"/);
    if (refMatch && rIdMatch) {
      const targetUrl = relTargets.get(rIdMatch[1]);
      if (targetUrl) {
        const rangeRef = refMatch[1].split(':')[0].toUpperCase();
        const existing = cellHyperlinks.get(rangeRef) ?? [];
        existing.push(targetUrl);
        cellHyperlinks.set(rangeRef, existing);
      }
    }
  }

  // Parse all cells into row grid
  const rowMap = new Map<number, ParsedCell[]>();
  const cellRegex = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
  let cMatch: RegExpExecArray | null;
  while ((cMatch = cellRegex.exec(sheetXml)) !== null) {
    const attrs = cMatch[1];
    const body = cMatch[2] ?? '';
    const refMatch = attrs.match(/\br="([^"]+)"/);
    if (!refMatch) continue;
    const coord = parseCellRef(refMatch[1]);
    if (!coord) continue;

    const typeMatch = attrs.match(/\bt="([^"]+)"/);
    const cellType = typeMatch ? typeMatch[1] : '';

    let text = '';
    if (cellType === 's') {
      const vMatch = body.match(/<v\b[^>]*>(\d+)<\/v>/);
      if (vMatch) {
        text = sharedStrings[Number(vMatch[1])] ?? '';
      }
    } else if (cellType === 'inlineStr') {
      tRegex.lastIndex = 0;
      let tMatch: RegExpExecArray | null;
      while ((tMatch = tRegex.exec(body)) !== null) {
        text += decodeXmlEntities(tMatch[1]);
      }
      text = text.trim();
    } else {
      const vMatch = body.match(/<v\b[^>]*>([\s\S]*?)<\/v>/);
      if (vMatch) text = decodeXmlEntities(vMatch[1]).trim();
    }

    const hrefs = cellHyperlinks.get(refMatch[1].toUpperCase()) ?? [];
    if (!text && hrefs.length === 0) continue;

    const rowArr = rowMap.get(coord.row) ?? [];
    while (rowArr.length <= coord.col) {
      rowArr.push({ text: '', hrefs: [] });
    }
    rowArr[coord.col] = { text, hrefs };
    rowMap.set(coord.row, rowArr);
  }

  // Also ensure hyperlink-only cells without <c> body are captured
  for (const [ref, hrefs] of cellHyperlinks.entries()) {
    const coord = parseCellRef(ref);
    if (!coord) continue;
    const rowArr = rowMap.get(coord.row) ?? [];
    while (rowArr.length <= coord.col) {
      rowArr.push({ text: '', hrefs: [] });
    }
    if (rowArr[coord.col].hrefs.length === 0) {
      rowArr[coord.col].hrefs = hrefs;
    }
    rowMap.set(coord.row, rowArr);
  }

  return [...rowMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, cells]) => cells)
    .filter((row) => row.some((c) => c.text.length > 0 || c.hrefs.length > 0));
}

/**
 * RFC-4180 CSV parser fallback supporting quoted fields, escaped quotes, and UTF-8 text.
 */
function parseCsvRows(csvText: string): ParsedCell[][] {
  const rows: ParsedCell[][] = [];
  let currentRow: ParsedCell[] = [];
  let currentCell = '';
  let inQuotes = false;

  const pushCell = () => {
    currentRow.push({ text: currentCell.trim(), hrefs: [] });
    currentCell = '';
  };

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        currentCell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentCell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      pushCell();
    } else if (char === '\r' && next === '\n') {
      pushCell();
      rows.push(currentRow);
      currentRow = [];
      i++;
    } else if (char === '\n' || char === '\r') {
      pushCell();
      rows.push(currentRow);
      currentRow = [];
    } else {
      currentCell += char;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    pushCell();
    rows.push(currentRow);
  }

  return rows.filter((row) => row.some((c) => c.text.length > 0));
}

function mapRowsToReels(rows: ParsedCell[][], order: 'sheet' | 'newest'): ParsedReel[] {
  if (rows.length === 0) return [];

  // Detect real header row (supports banner rows like "My Portfolio" in Row 1)
  let headerRowIdx = -1;
  for (let i = 0; i < Math.min(rows.length, 6); i++) {
    const rowText = rows[i].map((c) => c.text.toLowerCase());
    const looksLikeHeader = rowText.some((t) =>
      ['title', 'youtube url', 'video url', 'reel url', 'url', 'link', 'শিরোনাম', 'লিংক'].some(
        (kw) => t === kw || t.includes(kw)
      )
    );
    const hasYouTube = rows[i].some(
      (c) =>
        extractYouTubeVideoId(c.text) !== null ||
        c.hrefs.some((h) => extractYouTubeVideoId(h) !== null)
    );
    if (looksLikeHeader && !hasYouTube) {
      headerRowIdx = i;
      break;
    }
  }

  const startRow = headerRowIdx >= 0 ? headerRowIdx + 1 : 0;
  const headers =
    headerRowIdx >= 0 ? rows[headerRowIdx].map((c) => c.text.toLowerCase().trim()) : [];

  const findCol = (aliases: string[], exclude: string[] = []): number =>
    headers.findIndex(
      (h) =>
        h.length > 0 &&
        !exclude.some((ex) => h.includes(ex)) &&
        aliases.some((alias) => h === alias || h.includes(alias))
    );

  const titleIdx = findCol(
    ['title', 'name', 'caption', 'শিরোনাম', 'নাম'],
    ['url', 'link', 'thumb']
  );
  const urlIdx = findCol(
    ['url', 'link', 'youtube', 'reel', 'short', 'video', 'লিংক'],
    ['title', 'name', 'caption', 'thumb', 'image', 'cover', 'শিরোনাম', 'থাম্বনেইল']
  );
  const categoryIdx = findCol(['category', 'tag', 'type', 'ক্যাটাগরি']);
  const thumbIdx = findCol(['thumbnail', 'thumb', 'image', 'cover', 'থাম্বনেইল']);
  const noteIdx = findCol(['note', 'description', 'summary', 'desc', 'বিবরণ']);
  const showIdx = findCol(['show', 'visible', 'active', 'publish', 'status', 'দেখাবে']);

  const reels: ParsedReel[] = [];
  const seenIds = new Set<string>();

  const extractCellVideoId = (cell: ParsedCell | undefined): string | null => {
    if (!cell) return null;
    for (const h of cell.hrefs) {
      const id = extractYouTubeVideoId(h);
      if (id) return id;
    }
    return extractYouTubeVideoId(cell.text);
  };

  for (let r = startRow; r < rows.length; r++) {
    const row = rows[r];

    if (showIdx >= 0) {
      const flag = (row[showIdx]?.text ?? '').toLowerCase().trim();
      if (flag === 'no' || flag === 'false' || flag === '0' || flag === 'hide' || flag === 'না') {
        continue;
      }
    }

    let foundUrlIdx = urlIdx;
    let videoId = urlIdx >= 0 ? extractCellVideoId(row[urlIdx]) : null;

    if (!videoId) {
      for (let c = 0; c < row.length; c++) {
        if (c === thumbIdx) continue;
        const candidate = extractCellVideoId(row[c]);
        if (candidate) {
          videoId = candidate;
          foundUrlIdx = c;
          break;
        }
      }
    }

    if (!videoId || seenIds.has(videoId)) continue;
    seenIds.add(videoId);

    let rawTitle = titleIdx >= 0 ? (row[titleIdx]?.text ?? '').trim() : '';
    if (!rawTitle) {
      const fallbackCell = row.find((cell, idx) => {
        if (idx === foundUrlIdx || idx === thumbIdx || idx === categoryIdx || idx === showIdx) {
          return false;
        }
        const txt = cell.text.trim();
        if (!txt) return false;
        if (/^https?:\/\//i.test(txt)) return false;
        if (/^(yes|no|true|false|0|1)$/i.test(txt)) return false;
        return true;
      });
      rawTitle = fallbackCell?.text.trim() ?? '';
    }

    const title = rawTitle || `Reel ${reels.length + 1}`;
    const category = categoryIdx >= 0 ? (row[categoryIdx]?.text ?? '').trim() || undefined : undefined;
    const rawThumbCell = thumbIdx >= 0 ? row[thumbIdx] : undefined;
    const rawThumb =
      rawThumbCell?.hrefs.find((h) => sanitizeHttpsUrl(h)) ?? rawThumbCell?.text ?? '';
    const thumbnailUrl = sanitizeHttpsUrl(rawThumb);
    const note = noteIdx >= 0 ? (row[noteIdx]?.text ?? '').trim() || undefined : undefined;

    reels.push({
      id: `sheet-${r}-${videoId}`,
      title: title.slice(0, 120),
      youtubeUrl: `https://www.youtube.com/shorts/${videoId}`,
      videoId,
      category: category?.slice(0, 40),
      thumbnailUrl,
      note: note?.slice(0, 240),
      source: 'sheet',
    });
  }

  return order === 'newest' ? reels.reverse() : reels;
}

async function fetchAllowedGoogleBuffer(
  url: string,
  accept: string
): Promise<{ buf: Buffer; contentType: string }> {
  let currentUrl = url;

  for (let hop = 0; hop < 4; hop++) {
    const target = new URL(currentUrl);
    if (target.protocol !== 'https:' || !isAllowedGoogleHost(target.hostname)) {
      throw new Error('Blocked unexpected redirect destination.');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(currentUrl, {
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          Accept: accept,
          'Cache-Control': 'no-cache',
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) throw new Error('Google Sheets returned an empty redirect.');
        currentUrl = new URL(location, currentUrl).toString();
        continue;
      }

      if (!response.ok) {
        throw new Error(
          response.status === 401 || response.status === 403
            ? 'Sheet is private. Set sharing to "Anyone with the link can view".'
            : `Could not read Google Sheet (status ${response.status}).`
        );
      }

      const contentType = (response.headers.get('content-type') ?? '').toLowerCase();
      const buf = Buffer.from(await response.arrayBuffer());
      if (buf.length > 2_500_000) {
        throw new Error('Google Sheet export is too large.');
      }

      return { buf, contentType };
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error('Too many redirects while loading Google Sheet.');
}

async function fetchSheetReels(
  sheetId: string,
  gid: string | null,
  order: 'sheet' | 'newest'
): Promise<ParsedReel[]> {
  // Primary: XLSX preserves plain URLs, =HYPERLINK() formulas, AND YouTube Smart Chips!
  const xlsxUrl = new URL(`https://docs.google.com/spreadsheets/d/${sheetId}/export`);
  xlsxUrl.searchParams.set('format', 'xlsx');
  if (gid) xlsxUrl.searchParams.set('gid', gid);

  try {
    const { buf, contentType } = await fetchAllowedGoogleBuffer(
      xlsxUrl.toString(),
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,*/*;q=0.1'
    );
    if (!contentType.includes('text/html') && buf.length > 4 && buf.readUInt32LE(0) === 0x04034b50) {
      const xlsxRows = parseXlsxToRows(buf);
      const xlsxReels = mapRowsToReels(xlsxRows, order);
      if (xlsxReels.length > 0) return xlsxReels;
    }
  } catch {
    // Fall back to CSV export below
  }

  // Fallback: direct CSV export
  const csvUrl = new URL(`https://docs.google.com/spreadsheets/d/${sheetId}/export`);
  csvUrl.searchParams.set('format', 'csv');
  if (gid) csvUrl.searchParams.set('gid', gid);

  const { buf: csvBuf, contentType } = await fetchAllowedGoogleBuffer(
    csvUrl.toString(),
    'text/csv,text/plain;q=0.9,*/*;q=0.1'
  );
  if (contentType.includes('text/html')) {
    throw new Error(
      'Sheet appears private or requires sign-in. Set sharing to "Anyone with the link can view".'
    );
  }

  const csvRows = parseCsvRows(csvBuf.toString('utf8').replace(/^\uFEFF/, ''));
  return mapRowsToReels(csvRows, order);
}

interface CacheEntry {
  reels: ParsedReel[];
  fetchedAt: number;
}

const CACHE_TTL_MS = 5_000;
const reelsCache = new Map<string, CacheEntry>();

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/reels', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

    const envSheetUrl = process.env.REELS_SHEET_URL ?? '';
    const effectiveSheetUrl = envSheetUrl.trim();
    const order: 'sheet' | 'newest' = req.query.order === 'newest' ? 'newest' : 'sheet';
    const forceRefresh = req.query.refresh === '1';

    if (!effectiveSheetUrl) {
      res.json({
        configured: false,
        reels: [],
        order,
      });
      return;
    }

    const parsedSheet = parseGoogleSheetUrl(effectiveSheetUrl);
    if (!parsedSheet) {
      res.status(500).json({
        configured: false,
        error: 'Configured REELS_SHEET_URL is not a valid Google Sheets link.',
        reels: [],
      });
      return;
    }

    const cacheKey = `${parsedSheet.sheetId}:${parsedSheet.gid ?? '0'}:${order}`;
    const cached = reelsCache.get(cacheKey);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
      res.json({
        configured: true,
        reels: cached.reels,
        order,
        cached: true,
        syncedAt: new Date(cached.fetchedAt).toISOString(),
      });
      return;
    }

    try {
      const reels = await fetchSheetReels(parsedSheet.sheetId, parsedSheet.gid, order);
      const now = Date.now();
      reelsCache.set(cacheKey, { reels, fetchedAt: now });

      res.json({
        configured: true,
        reels,
        order,
        cached: false,
        syncedAt: new Date(now).toISOString(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load Reels right now.';
      res.status(502).json({
        configured: true,
        error: message,
        reels: [],
      });
    }
  });

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
