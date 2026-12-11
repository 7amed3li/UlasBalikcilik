import Image from "next/image";

// CSS-only splash: no JavaScript, no timers, never blocks input, and it
// fades out on its own even if hydration is slow. Decorative, so it is
// hidden from assistive technology.
export default function SmartSplash() {
  return (
    <div id="smart-splash-container" className="splash-container" aria-hidden="true">
      <style>{`
        .splash-container {
          position: fixed;
          inset: 0;
          z-index: 9999999;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: transparent;
          overflow: hidden;
          font-family: var(--font-inter, sans-serif);
          pointer-events: none;
          animation: splash-hide 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards;
        }
        @keyframes splash-hide {
          to { visibility: hidden; opacity: 0; }
        }
        .splash-stage {
          position: relative;
          width: min(72vw, 280px);
          aspect-ratio: 1024/675;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #FFFFFF;
          border-radius: 20px;
          padding: 16px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35), 0 0 0 3px rgba(144, 198, 223, 0.35);
          animation: splash-settle 400ms cubic-bezier(.22, .9, .32, 1.15) forwards;
        }
        .splash-logo {
          position: relative;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        @keyframes splash-settle {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
        .splash-tagline {
          text-shadow: 0 1px 8px rgba(6,56,78,0.8);
          margin-top: 20px;
          font-weight: 800;
          letter-spacing: 0.28em;
          font-size: clamp(11px, 1.5vw, 13px);
          color: #F4F9FB;
          text-transform: uppercase;
          text-align: center;
          animation: splash-fade-up 300ms 150ms ease-out both;
          z-index: 2;
        }
        @keyframes splash-fade-up {
          from { opacity: 0; transform: translate3d(0, 8px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .splash-loader {
          margin-top: 14px;
          width: 120px;
          height: 3px;
          background: rgba(144, 198, 223, 0.2);
          border-radius: 99px;
          overflow: hidden;
          z-index: 2;
        }
        .splash-loader-bar {
          height: 100%;
          width: 100%;
          background: linear-gradient(90deg, #D6EBF5, #0C96DF);
          border-radius: 99px;
          transform-origin: left center;
          transform: scaleX(0);
          animation: splash-fill 450ms 100ms cubic-bezier(.4, 0, .2, 1) forwards;
        }
        @keyframes splash-fill {
          to { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .splash-container { animation-delay: 0s; animation-duration: 0.01s; }
          .splash-stage, .splash-tagline, .splash-loader-bar { animation: none; }
        }
      `}</style>
      <div className="splash-stage">
        <Image
          className="splash-logo"
          src="/ulas-logo.webp"
          alt=""
          fill
          sizes="280px"
          style={{ objectFit: "contain", padding: "10px" }}
        />
      </div>
      <div className="splash-tagline">Ulaş Balıkçılık · Cihangir &amp; Maslak 1453</div>
      <div className="splash-loader">
        <div className="splash-loader-bar" />
      </div>
    </div>
  );
}
