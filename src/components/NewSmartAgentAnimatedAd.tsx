/**
 * Cinema-grade live animated HTML/CSS/SVG recreation of the New Smart Agent cover.
 * Uses a true transparent RGBA logo PNG (zero white box), expanding AI signal rings,
 * twin energy comets on the growth arrow, and a synchronized 9-second looping
 * motion-graphics text reveal sequence.
 */
export function NewSmartAgentAnimatedAd({ className = '' }: { className?: string }) {
  return (
    <div
      className={`nsa-ad-container relative w-full aspect-[40/21] overflow-hidden select-none bg-[#F1F8F7] ${className}`}
      role="img"
      aria-label="New Smart Agent: AI-Powered Business Automation. Smart Customer Support. Automate conversations. Capture leads. Grow faster."
    >
      {/* Luminous Mint-White Studio Backdrop matching original cover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_58%,#D5F5F0_0%,#EEF9F7_48%,#F5F8F8_100%)]"
      />
      <div
        aria-hidden="true"
        className="nsa-ribbon-drift absolute -bottom-[24%] -left-[10%] w-[66%] h-[98%] rounded-full bg-[radial-gradient(circle,rgba(82,230,214,0.38)_0%,rgba(15,155,142,0.1)_46%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="nsa-ribbon-drift absolute -top-[18%] right-[6%] w-[54%] h-[80%] rounded-full bg-[radial-gradient(circle,rgba(190,245,238,0.52)_0%,rgba(241,248,247,0)_68%)] blur-2xl [animation-delay:-3.5s]"
      />

      {/* Sweeping Studio Light Beam */}
      <div
        aria-hidden="true"
        className="nsa-studio-beam pointer-events-none absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />

      {/* Sweeping Diagonal Aqua Wave Ribbons & Growth Arrow SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 630"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id="nsaWave1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93EAE0" stopOpacity="0.66" />
            <stop offset="55%" stopColor="#C8F5EF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#E6F9F7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nsaWave2" x1="0%" y1="90%" x2="90%" y2="10%">
            <stop offset="0%" stopColor="#32D6C5" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#9BEBE1" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nsaArrowBody" x1="20%" y1="90%" x2="80%" y2="12%">
            <stop offset="0%" stopColor="#3DD6C5" stopOpacity="0.06" />
            <stop offset="48%" stopColor="#5BE2D4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0F9B8E" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id="nsaArrowGlow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7CFDF0" stopOpacity="0" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#0FD8C5" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Bottom-left translucent curved ribbon sweep */}
        <path
          d="M -40 585 C 140 515, 210 610, 390 480 C 485 412, 540 280, 620 120 L 660 120 C 565 320, 485 470, 360 555 C 215 655, 65 625, -40 650 Z"
          fill="url(#nsaWave1)"
          className="nsa-ribbon-drift"
        />
        <path
          d="M -30 495 C 95 450, 175 560, 340 465 C 445 405, 500 285, 585 110"
          stroke="url(#nsaWave2)"
          strokeWidth="26"
          strokeLinecap="round"
        />

        {/* Curved Upward Growth Arrow pointing toward the nsa logo */}
        <path
          d="M 85 562 C 250 532, 412 400, 566 96"
          stroke="url(#nsaArrowBody)"
          strokeWidth="30"
          strokeLinecap="round"
        />
        {/* Arrowhead */}
        <path
          d="M 536 112 L 578 72 L 586 128 Z"
          fill="#4FD5C6"
          fillOpacity="0.5"
        />
        {/* Twin glowing commercial energy comets racing up the arrow */}
        <path
          d="M 85 562 C 250 532, 412 400, 566 96"
          stroke="url(#nsaArrowGlow)"
          strokeWidth="8"
          strokeLinecap="round"
          className="nsa-arrow-flow"
        />
        <path
          d="M 85 562 C 250 532, 412 400, 566 96"
          stroke="url(#nsaArrowGlow)"
          strokeWidth="4.5"
          strokeLinecap="round"
          className="nsa-arrow-flow [animation-delay:-1.55s]"
        />

        {/* Soft bottom-right sweeping wave accent */}
        <path
          d="M 510 645 C 690 520, 920 560, 1230 470 L 1230 650 Z"
          fill="#D4F2EE"
          fillOpacity="0.34"
        />
      </svg>

      {/* Ambient Twinkling Sparkles & Star Accents */}
      <span
        aria-hidden="true"
        className="nsa-sparkle absolute left-[9%] top-[28%] w-[0.95cqw] h-[0.95cqw] rounded-full bg-[#3FE1D0]"
      />
      <span
        aria-hidden="true"
        className="nsa-sparkle absolute left-[38.5%] top-[22%] w-[0.8cqw] h-[0.8cqw] rounded-full bg-[#0F9B8E] [animation-delay:-0.9s]"
      />
      <span
        aria-hidden="true"
        className="nsa-sparkle absolute left-[7.5%] bottom-[21%] w-[0.7cqw] h-[0.7cqw] rounded-full bg-[#25C7B6] [animation-delay:-1.8s]"
      />
      <span
        aria-hidden="true"
        className="nsa-sparkle absolute left-[38%] bottom-[24%] w-[0.75cqw] h-[0.75cqw] rounded-full bg-[#5AE8D9] [animation-delay:-0.5s]"
      />
      <span
        aria-hidden="true"
        className="nsa-sparkle absolute right-[10%] top-[18%] w-[0.65cqw] h-[0.65cqw] rounded-full bg-[#19C4B4] [animation-delay:-2.1s]"
      />

      {/* LEFT SIDE: Sculpted Animated 3D Emerald/Cyan AI Core Orb with Radar Waves */}
      <div
        aria-hidden="true"
        className="absolute left-[10.5%] top-[23%] w-[26cqw] h-[26cqw] flex items-center justify-center"
      >
        {/* Expanding AI signal radar rings */}
        <div className="nsa-radar-ring absolute inset-0 rounded-full border-[0.22cqw] border-[#16D5C3]/55" />
        <div className="nsa-radar-ring absolute inset-0 rounded-full border-[0.18cqw] border-[#0F9B8E]/40 [animation-delay:-1.9s]" />

        {/* Outer soft teal ambient halo */}
        <div className="nsa-orb-pulse absolute -inset-[20%] rounded-full bg-[radial-gradient(circle,rgba(19,224,204,0.44)_0%,rgba(15,155,142,0.14)_48%,transparent_72%)] blur-lg" />

        {/* Outer orbiting particle ring 1 */}
        <div className="nsa-orb-spin-cw absolute -inset-[10%] rounded-full border border-[#0F9B8E]/22">
          <span className="absolute -top-[0.4cqw] left-1/2 -translate-x-1/2 w-[0.8cqw] h-[0.8cqw] rounded-full bg-[#24F2DF] shadow-[0_0_12px_#24F2DF]" />
          <span className="absolute -bottom-[0.3cqw] left-1/2 -translate-x-1/2 w-[0.6cqw] h-[0.6cqw] rounded-full bg-[#0F9B8E] shadow-[0_0_8px_#0F9B8E]" />
        </div>

        {/* Inner counter-orbiting particle ring */}
        <div className="nsa-orb-spin-ccw absolute -inset-[3%] rounded-full border border-[#5DF9EB]/22">
          <span className="absolute top-1/2 -right-[0.32cqw] -translate-y-1/2 w-[0.65cqw] h-[0.65cqw] rounded-full bg-white shadow-[0_0_10px_#9FFFF6]" />
        </div>

        {/* Main 3D Dark-Teal Glass Sphere */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[radial-gradient(circle_at_46%_46%,#1FE0CE_0%,#0B8E82_34%,#044443_68%,#022424_100%)] shadow-[0_2.5cqw_5cqw_-1.4cqw_rgba(3,55,54,0.58),inset_0_0.6cqw_2cqw_rgba(125,255,244,0.5),inset_0_-1.2cqw_2.8cqw_rgba(1,28,28,0.88)]">
          {/* Spinning Luminous Orbital Glass Arc 1 */}
          <svg
            viewBox="0 0 200 200"
            className="nsa-orb-spin-cw absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="orbArc1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B8FFF9" stopOpacity="0.98" />
                <stop offset="55%" stopColor="#12C7B5" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#022C2C" stopOpacity="0" />
              </linearGradient>
            </defs>
            <ellipse
              cx="100"
              cy="100"
              rx="82"
              ry="46"
              transform="rotate(-32 100 100)"
              fill="none"
              stroke="url(#orbArc1)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="70"
              ry="34"
              transform="rotate(42 100 100)"
              fill="none"
              stroke="#5BFBF0"
              strokeOpacity="0.48"
              strokeWidth="4"
            />
          </svg>

          {/* Counter-Rotating Luminous Glass Arc 2 */}
          <svg
            viewBox="0 0 200 200"
            className="nsa-orb-spin-ccw absolute inset-0 w-full h-full"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="66"
              ry="28"
              transform="rotate(-18 100 100)"
              fill="none"
              stroke="#C4FFFA"
              strokeOpacity="0.68"
              strokeWidth="4.8"
              strokeDasharray="110 85"
              strokeLinecap="round"
            />
          </svg>

          {/* Radiant Pulsing Cyan/Emerald AI Core Nucleus */}
          <div className="nsa-orb-pulse absolute inset-[24%] rounded-full bg-[radial-gradient(circle_at_45%_42%,#FFFFFF_0%,#66FFF0_26%,#0DD6C2_58%,transparent_80%)] blur-[2px]" />

          {/* Crisp Glossy Specular Sphere Reflection */}
          <div className="absolute top-[7%] left-[18%] w-[46%] h-[24%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.58)_0%,transparent_72%)] -rotate-12" />
        </div>
      </div>

      {/* Floating UI Element 1: Top-Left White Frosted Chat Bubble */}
      <div
        aria-hidden="true"
        className="nsa-float-a absolute left-[10.8%] top-[16.2%] w-[12.2cqw] h-[6cqw] rounded-[999px] bg-white/92 backdrop-blur-md shadow-[0_1cqw_2.4cqw_-0.8cqw_rgba(12,72,68,0.22),inset_0_1px_0_#FFFFFF] px-[1.6cqw] flex flex-col justify-center gap-[0.65cqw]"
      >
        <span className="nsa-line-shimmer h-[0.65cqw] w-[82%] rounded-full bg-gradient-to-r from-[#45DFD0] to-[#C2F4EE]" />
        <span className="nsa-line-shimmer h-[0.65cqw] w-[58%] rounded-full bg-[#B9EEE8] [animation-delay:-0.9s]" />
        <span className="absolute -bottom-[0.55cqw] right-[2.2cqw] w-[1.3cqw] h-[1.3cqw] rotate-45 bg-white/92" />
      </div>

      {/* Floating UI Element 2: Top-Right Teal Typing Dots Circle */}
      <div
        aria-hidden="true"
        className="nsa-float-b absolute left-[31.2%] top-[14.2%] w-[4.3cqw] h-[4.3cqw] rounded-full bg-gradient-to-br from-[#23D6C5] to-[#0A9589] shadow-[0_1cqw_2.2cqw_-0.6cqw_rgba(15,155,142,0.5),inset_0_1px_0_rgba(255,255,255,0.45)] flex items-center justify-center gap-[0.42cqw]"
      >
        <span className="nsa-typing-dot w-[0.56cqw] h-[0.56cqw] rounded-full bg-white" />
        <span className="nsa-typing-dot w-[0.56cqw] h-[0.56cqw] rounded-full bg-white [animation-delay:0.2s]" />
        <span className="nsa-typing-dot w-[0.56cqw] h-[0.56cqw] rounded-full bg-white [animation-delay:0.4s]" />
      </div>

      {/* Floating UI Element 3: Right Larger Frosted Reply Bubble */}
      <div
        aria-hidden="true"
        className="nsa-float-c absolute left-[31.8%] top-[30.5%] w-[12.6cqw] h-[7.6cqw] rounded-[2cqw] bg-white/92 backdrop-blur-md shadow-[0_1.2cqw_2.8cqw_-0.8cqw_rgba(12,72,68,0.2),inset_0_1px_0_#FFFFFF] px-[1.6cqw] flex flex-col justify-center gap-[0.65cqw]"
      >
        <span className="nsa-line-shimmer h-[0.62cqw] w-[86%] rounded-full bg-gradient-to-r from-[#45DFD0] to-[#C2F4EE] [animation-delay:-0.5s]" />
        <span className="nsa-line-shimmer h-[0.62cqw] w-[70%] rounded-full bg-[#B9EEE8] [animation-delay:-1.3s]" />
        <span className="nsa-line-shimmer h-[0.62cqw] w-[46%] rounded-full bg-[#D8F6F3] [animation-delay:-1.9s]" />
        <span className="absolute top-[52%] -left-[0.55cqw] w-[1.3cqw] h-[1.3cqw] rotate-45 bg-white/92" />
      </div>

      {/* Floating UI Element 4: Bottom-Left Teal Share / Network Circle */}
      <div
        aria-hidden="true"
        className="nsa-float-c absolute left-[7.6%] top-[61.5%] w-[4.3cqw] h-[4.3cqw] rounded-full bg-gradient-to-br from-[#23D6C5] to-[#0A9589] shadow-[0_1cqw_2.2cqw_-0.6cqw_rgba(15,155,142,0.48),inset_0_1px_0_rgba(255,255,255,0.45)] flex items-center justify-center [animation-delay:-1.6s]"
      >
        <svg viewBox="0 0 24 24" className="w-[46%] h-[46%] text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="6" cy="12" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="18" cy="19" r="2.5" fill="currentColor" stroke="none" />
          <line x1="8.2" y1="10.8" x2="15.8" y2="6.2" />
          <line x1="8.2" y1="13.2" x2="15.8" y2="17.8" />
        </svg>
      </div>

      {/* Floating UI Element 5: Bottom-Center Mini Frosted Bubble */}
      <div
        aria-hidden="true"
        className="nsa-float-a absolute left-[14.2%] bottom-[13.5%] w-[9.6cqw] h-[5.1cqw] rounded-[999px] bg-white/90 backdrop-blur-md shadow-[0_1cqw_2.2cqw_-0.8cqw_rgba(12,72,68,0.2),inset_0_1px_0_#FFFFFF] px-[1.4cqw] flex flex-col justify-center gap-[0.55cqw] [animation-delay:-2.3s]"
      >
        <span className="nsa-line-shimmer h-[0.55cqw] w-[78%] rounded-full bg-gradient-to-r from-[#45DFD0] to-[#C2F4EE]" />
        <span className="nsa-line-shimmer h-[0.55cqw] w-[50%] rounded-full bg-[#B9EEE8] [animation-delay:-1.1s]" />
      </div>

      {/* Floating UI Element 6: Bottom-Right Teal Live Growth Chart Circle */}
      <div
        aria-hidden="true"
        className="nsa-float-b absolute left-[35%] top-[64.5%] w-[4.3cqw] h-[4.3cqw] rounded-full bg-gradient-to-br from-[#23D6C5] to-[#0A9589] shadow-[0_1cqw_2.2cqw_-0.6cqw_rgba(15,155,142,0.48),inset_0_1px_0_rgba(255,255,255,0.45)] flex items-end justify-center gap-[0.34cqw] pb-[1.2cqw] [animation-delay:-2.8s]"
      >
        <span className="nsa-bar-pulse w-[0.38cqw] h-[0.95cqw] rounded-full bg-white" />
        <span className="nsa-bar-pulse w-[0.38cqw] h-[1.45cqw] rounded-full bg-white [animation-delay:-0.5s]" />
        <span className="nsa-bar-pulse w-[0.38cqw] h-[1.95cqw] rounded-full bg-white [animation-delay:-1s]" />
      </div>

      {/* TOP-CENTER (aligned with text column): TRUE transparent PNG `nsa` logo — ZERO white box */}
      <div className="absolute top-[8%] left-[72%] -translate-x-1/2 pointer-events-none">
        <img
          src="/assets/aistudio/nsa-logo-transparent.png"
          alt="New Smart Agent logo"
          className="nsa-logo-seq w-[10.8cqw] h-auto block drop-shadow-[0_0.5cqw_1.2cqw_rgba(10,52,52,0.12)]"
        />
      </div>

      {/* RIGHT / CENTER: Synchronized 9s Commercial Text Reveal & Recreate Sequence */}
      <div className="absolute left-[47%] right-[3%] top-[29%] flex flex-col items-center text-center">
        <p className="nsa-kicker-seq font-display font-extrabold uppercase text-[#0F9B8E] text-[1.95cqw] leading-none mb-[1.6cqw] whitespace-nowrap">
          New Smart Agent
        </p>

        <h3 className="font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-[4.25cqw]">
          {/* Masked Line 1 reveal */}
          <span className="block overflow-hidden py-[0.06em]">
            <span className="nsa-headline-1-seq block text-[#0A3434]">AI-Powered</span>
          </span>
          {/* Masked Line 2 reveal with animated teal metallic light sweep */}
          <span className="block overflow-hidden py-[0.06em] -mt-[0.08em]">
            <span className="nsa-headline-sheen block">Business Automation</span>
          </span>
        </h3>

        {/* Signature Teal Pill Banner: Spring Pop-In + Continuous Gloss Sweep */}
        <div className="nsa-pill-seq nsa-pill-shimmer relative overflow-hidden mt-[2.4cqw] px-[2.4cqw] py-[1.05cqw] rounded-full bg-gradient-to-r from-[#0EA899] via-[#13B8A7] to-[#0B8E82] shadow-[0_1cqw_2.6cqw_-0.8cqw_rgba(15,155,142,0.58),inset_0_1px_0_rgba(255,255,255,0.34)]">
          <span className="relative z-10 font-display font-bold uppercase tracking-[0.09em] text-white text-[1.85cqw] leading-none whitespace-nowrap">
            Smart Customer Support
          </span>
        </div>

        {/* Bottom Tagline: Phrase-by-Phrase Commercial Reveal + Animated Underline */}
        <p className="mt-[2.6cqw] font-medium text-[#184242] leading-[1.38] tracking-[-0.01em] text-[2.15cqw] max-w-[36ch]">
          <span className="nsa-phrase-1-seq">Automate conversations.</span>{' '}
          <span className="nsa-phrase-2-seq">Capture leads.</span>
          <br />
          <span className="nsa-phrase-3-seq relative font-bold text-[#0A3434]">
            Grow faster.
            <span
              aria-hidden="true"
              className="nsa-underline-seq block h-[0.26cqw] rounded-full bg-gradient-to-r from-[#0EA899] to-[#28E0CE] mt-[0.18cqw]"
            />
          </span>
        </p>
      </div>
    </div>
  );
}
