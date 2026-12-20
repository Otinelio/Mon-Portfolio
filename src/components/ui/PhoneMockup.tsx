import type { ReactNode } from "react";

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  heightCss?: string;
}

export function PhoneMockup({
  src,
  alt,
  className = "",
  children,
  heightCss,
}: PhoneMockupProps) {
  return (
    <div
      className={`relative select-none shrink-0 ${className}`}
      style={{
        height: heightCss || "min(540px, 68vh)",
        aspectRatio: "9 / 19.5",
      }}
    >
      {/* ── Châssis titanium ── */}
      <div
        className="relative h-full w-full"
        style={{
          borderRadius: "13.5% / 6.2%",
          background:
            "linear-gradient(145deg, #3a3a3c 0%, #2c2c2e 30%, #1c1c1e 60%, #242426 100%)",
          boxShadow: `
            0 40px 80px -12px rgba(0,0,0,0.85),
            0 16px 32px -8px rgba(0,0,0,0.6),
            0 0 0 1px rgba(255,255,255,0.18),
            inset 0 0 0 1px rgba(255,255,255,0.08),
            inset 0 1px 0 rgba(255,255,255,0.3),
            inset 0 -1px 0 rgba(0,0,0,0.6)
          `,
          padding: "1.8%",
        }}
      >
        {/* Silent switch */}
        <div className="absolute" style={{ left: "-1.5%", top: "12%", width: "1.5%", height: "3.5%", background: "linear-gradient(90deg,#2a2a2c,#3a3a3c,#2a2a2c)", borderRadius: "2px 0 0 2px", boxShadow: "inset 1px 0 0 rgba(255,255,255,0.15)" }} />
        {/* Volume + */}
        <div className="absolute" style={{ left: "-1.5%", top: "19%", width: "1.5%", height: "5.5%", background: "linear-gradient(90deg,#2a2a2c,#3a3a3c,#2a2a2c)", borderRadius: "2px 0 0 2px", boxShadow: "inset 1px 0 0 rgba(255,255,255,0.15)" }} />
        {/* Volume - */}
        <div className="absolute" style={{ left: "-1.5%", top: "26.5%", width: "1.5%", height: "5.5%", background: "linear-gradient(90deg,#2a2a2c,#3a3a3c,#2a2a2c)", borderRadius: "2px 0 0 2px", boxShadow: "inset 1px 0 0 rgba(255,255,255,0.15)" }} />
        {/* Power */}
        <div className="absolute" style={{ right: "-1.5%", top: "21%", width: "1.5%", height: "9%", background: "linear-gradient(270deg,#2a2a2c,#3a3a3c,#2a2a2c)", borderRadius: "0 2px 2px 0", boxShadow: "inset -1px 0 0 rgba(255,255,255,0.15)" }} />

        {/* ── Écran ── */}
        <div
          className="relative h-full w-full overflow-hidden bg-black"
          style={{
            borderRadius: "11.5% / 5.5%",
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.9)",
          }}
        >
          {/* Barre de statut */}
          <div
            className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between"
            style={{ height: "7%", paddingLeft: "7%", paddingRight: "6%" }}
          >
            <span style={{ fontSize: "clamp(6px,1.5cqi,10px)", fontWeight: 600, color: "#fff", fontFamily: "system-ui,-apple-system,sans-serif", letterSpacing: "-0.01em" }}>
              9:41
            </span>
            <div className="flex items-center gap-[3px]" style={{ opacity: 0.9 }}>
              {/* Signal */}
              <svg width="11" height="9" viewBox="0 0 11 9" fill="white" style={{ width: "clamp(7px,1.8cqi,11px)" }}>
                <rect x="0" y="5" width="2" height="4" rx="0.4" />
                <rect x="3" y="3" width="2" height="6" rx="0.4" />
                <rect x="6" y="1.5" width="2" height="7.5" rx="0.4" />
                <rect x="9" y="0" width="2" height="9" rx="0.4" />
              </svg>
              {/* Wifi */}
              <svg width="12" height="9" viewBox="0 0 12 9" fill="none" style={{ width: "clamp(8px,2cqi,12px)" }}>
                <path d="M6 6.8a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z" fill="white"/>
                <path d="M3.1 4.6a4 4 0 015.8 0" stroke="white" strokeWidth="1.1" strokeLinecap="round"/>
                <path d="M.8 2.4A7.2 7.2 0 0111.2 2.4" stroke="white" strokeWidth="1.1" strokeLinecap="round"/>
              </svg>
              {/* Batterie */}
              <svg width="20" height="10" viewBox="0 0 20 10" style={{ width: "clamp(13px,2.8cqi,20px)" }}>
                <rect x="0.5" y="0.5" width="16" height="9" rx="2" stroke="white" strokeOpacity="0.4" fill="none"/>
                <rect x="1.5" y="1.5" width="12" height="7" rx="1.2" fill="white"/>
                <path d="M17.5 3.2v3.6a1.4 1.4 0 000-3.6z" fill="white" fillOpacity="0.4"/>
              </svg>
            </div>
          </div>

          {/* Dynamic Island — petite pilule compacte */}
          <div
            className="absolute left-1/2 z-40"
            style={{
              top: "1.8%",
              transform: "translateX(-50%)",
              width: "10%",
              height: "2.8%",
              backgroundColor: "#000",
              borderRadius: "50px",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "20%",
            }}
          >
            {/* Caméra */}
            <div style={{ width: "36%", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#1a1f3a,#060810 60%,#000)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)" }} />
            {/* Capteur */}
            <div style={{ width: "20%", aspectRatio: "1", borderRadius: "50%", backgroundColor: "#0f1020" }} />
          </div>

          {/* Screenshot */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top"
            style={{ zIndex: 1 }}
          />

          {/* Reflet glass */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ zIndex: 25, background: "linear-gradient(135deg,rgba(255,255,255,0.11) 0%,rgba(255,255,255,0.03) 25%,transparent 50%)" }}
          />

          {/* Home indicator */}
          <div
            className="absolute bottom-[2%] left-1/2 z-30"
            style={{ transform: "translateX(-50%)", width: "32%", height: "0.5%", minHeight: "3px", backgroundColor: "rgba(255,255,255,0.5)", borderRadius: "4px" }}
          />

          {children}
        </div>

        {/* Reflet bord châssis */}
        <div className="pointer-events-none absolute inset-0" style={{ borderRadius: "inherit", background: "linear-gradient(135deg,rgba(255,255,255,0.1) 0%,transparent 40%)" }} />
      </div>

      {/* Ombre au sol */}
      <div
        className="absolute left-1/2 -bottom-4"
        style={{ transform: "translateX(-50%)", width: "70%", height: "14px", background: "radial-gradient(ellipse,rgba(0,0,0,0.5) 0%,transparent 70%)", filter: "blur(8px)" }}
      />
    </div>
  );
}
