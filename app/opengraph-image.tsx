import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Paul Arthur Meteng — AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The site's dark-theme tokens (app/globals.css).
const INDIGO = "#2b3593";
const NIGHT = "#090d1f";
const OCHRE = "#f2b544";
const CREAM = "#f7f5ef";
const MUTED = "#a0aacb";
const BRAND_FILL = "#545ed2";
const RAISED = "#182042";
const LINE = "#28325c";

// The image renderer reads neither woff2 nor variable fonts, so app/fonts/og
// holds static TTF copies of the site's fonts, one file per weight.
const loadFont = (url: URL) => fetch(url).then((res) => res.arrayBuffer());

function Sparkle({ size: px }: { size: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100">
      <path d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z" fill={OCHRE} />
    </svg>
  );
}

// A visitor's message (right, filled) or the AI assistant's reply (left, outlined).
function Bubble({ text, visitor = false }: { text: string; visitor?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        maxWidth: "460px",
        padding: "18px 24px",
        borderRadius: "28px",
        borderBottomRightRadius: visitor ? "8px" : "28px",
        borderBottomLeftRadius: visitor ? "28px" : "8px",
        background: visitor ? BRAND_FILL : RAISED,
        border: visitor ? "none" : `2px solid ${LINE}`,
        fontFamily: "Atkinson Hyperlegible",
        fontWeight: visitor ? 700 : 400,
        fontSize: "30px",
        lineHeight: 1.3,
        color: CREAM,
      }}
    >
      {text}
    </div>
  );
}

export default async function Image() {
  const [display800, display600, body400, body700, mono500, mono700] = await Promise.all([
    loadFont(new URL("./fonts/og/bricolage-grotesque-800.ttf", import.meta.url)),
    loadFont(new URL("./fonts/og/bricolage-grotesque-600.ttf", import.meta.url)),
    loadFont(new URL("./fonts/og/atkinson-hyperlegible-400.ttf", import.meta.url)),
    loadFont(new URL("./fonts/og/atkinson-hyperlegible-700.ttf", import.meta.url)),
    loadFont(new URL("./fonts/og/jetbrains-mono-500.ttf", import.meta.url)),
    loadFont(new URL("./fonts/og/jetbrains-mono-700.ttf", import.meta.url)),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: `radial-gradient(circle at 78% 45%, #222b76 0%, ${NIGHT} 55%)`,
          color: CREAM,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "590px",
            padding: "64px 0 72px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                height: "52px",
                padding: "0 12px",
                borderRadius: "12px",
                background: INDIGO,
                border: "2px solid rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                fontFamily: "JetBrains Mono",
                fontWeight: 700,
                fontSize: "20px",
              }}
            >
              &lt;PAM/&gt;
            </div>
            <div style={{ fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: "24px", color: MUTED, letterSpacing: "1px" }}>
              paulmeteng.space
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bricolage Grotesque" }}>
            <div style={{ fontWeight: 800, fontSize: "88px", lineHeight: 0.95, letterSpacing: "-2px" }}>Paul Arthur</div>
            <div style={{ fontWeight: 800, fontSize: "88px", lineHeight: 0.95, letterSpacing: "-2px" }}>Meteng</div>
            <div style={{ fontWeight: 600, fontSize: "46px", color: OCHRE, marginTop: "24px" }}>AI Engineer</div>
          </div>
        </div>

        {/* A chat with the site's AI assistant. */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "22px", width: "610px", paddingRight: "64px" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Bubble visitor text="What does Paul build?" />
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "14px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "56px",
                height: "56px",
                borderRadius: "999px",
                background: "rgba(242,181,68,0.16)",
                border: "2px solid rgba(242,181,68,0.6)",
              }}
            >
              <Sparkle size={28} />
            </div>
            <Bubble text="Reliable AI apps with LLMs, RAG and agents, from prototype to production." />
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Bubble visitor text="Nice. Let’s talk!" />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: display800, weight: 800 },
        { name: "Bricolage Grotesque", data: display600, weight: 600 },
        { name: "Atkinson Hyperlegible", data: body400, weight: 400 },
        { name: "Atkinson Hyperlegible", data: body700, weight: 700 },
        { name: "JetBrains Mono", data: mono500, weight: 500 },
        { name: "JetBrains Mono", data: mono700, weight: 700 },
      ],
    },
  );
}
