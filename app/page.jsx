import Link from "next/link";

const templates = [
  { industry: "Corporate", skin: "Editorial", path: "/corporate/a", color: "#2D6A4F", skinName: "editorial" },
  { industry: "Corporate", skin: "Modern Clean", path: "/corporate/b", color: "#0066FF", skinName: "modern-clean" },
  { industry: "Lifestyle", skin: "Bold Fashion", path: "/lifestyle/a", color: "#151515", skinName: "bold-fashion" },
  { industry: "Lifestyle", skin: "Minimal Beauty", path: "/lifestyle/b", color: "#0EB1BB", skinName: "minimal-beauty" },
  { industry: "Services", skin: "Modern Clean", path: "/services/a", color: "#0066FF", skinName: "modern-clean" },
  { industry: "Services", skin: "Serif Elegant", path: "/services/b", color: "#C9A96E", skinName: "serif-elegant" },
  { industry: "Consumer Goods", skin: "Minimal Beauty", path: "/consumer-goods/a", color: "#0EB1BB", skinName: "minimal-beauty" },
  { industry: "Consumer Goods", skin: "Editorial", path: "/consumer-goods/b", color: "#2D6A4F", skinName: "editorial" },
  { industry: "Retail", skin: "Bold Fashion", path: "/retail/a", color: "#151515", skinName: "bold-fashion" },
  { industry: "Retail", skin: "Serif Elegant", path: "/retail/b", color: "#C9A96E", skinName: "serif-elegant" },
  { industry: "Agriculture", skin: "Editorial", path: "/agriculture/a", color: "#2D6A4F", skinName: "editorial" },
  { industry: "Agriculture", skin: "Modern Clean", path: "/agriculture/b", color: "#0066FF", skinName: "modern-clean" },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", padding: "4rem 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem,5vw,3.5rem)", fontFamily: "system-ui", fontWeight: 700, marginBottom: "0.5rem" }}>
          Mumbo Template Gallery
        </h1>
        <p style={{ color: "#888", fontSize: "1rem", marginBottom: "3rem", fontFamily: "system-ui" }}>
          12 templates · 6 industries · 5 skin systems
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {templates.map((t, i) => (
            <Link key={i} href={t.path} style={{ textDecoration: "none" }}>
              <div style={{
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: "12px",
                padding: "1.75rem",
                cursor: "pointer",
                transition: "border-color 0.2s",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: t.color, flexShrink: 0 }} />
                  <span style={{ color: "#888", fontSize: "0.75rem", fontFamily: "system-ui", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {t.skinName}
                  </span>
                </div>
                <div style={{ color: "#ffffff", fontSize: "1.125rem", fontWeight: 600, fontFamily: "system-ui", marginBottom: "0.25rem" }}>
                  {t.industry}
                </div>
                <div style={{ color: t.color, fontSize: "0.875rem", fontFamily: "system-ui" }}>
                  Skin {t.path.endsWith("/a") ? "A" : "B"} — {t.skin}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
