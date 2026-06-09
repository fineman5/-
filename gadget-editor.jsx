import { useState, useRef } from "react";

const defaultData = {
  siteName1: "ガジェ",
  siteName2: "ログ",
  tagline: "ガジェットと生活改善のブログマガジン",
  navItems: ["スマホ", "PC", "カメラ", "格安SIM", "レビュー"],
  categoryTitle: "スマホ",
  categoryIcon: "📱",
  categoryDesc: "iPhone・Android・中国スマホまで、実機レビューと選び方ガイドをまとめています。",
  featured: {
    emoji: "📱",
    label: "おすすめ記事",
    title: "【初心者向け】おすすめスマホと通信回線プランの選び方まとめ",
    excerpt: "スマホ選びで迷っている人向けに、iPhoneとAndroidの違いから格安SIMのデメリット解消まで、実体験をもとに徹底解説。2023年最新版。",
    date: "2023/1/24",
    url: "#",
  },
  articles: [
    { emoji: "🔌", tags: ["スマホ", "PC周辺機器"], tagColors: ["blue", "blue"], title: "マグネットType-Cで全てのスマホを急速無線充電に対応させた話", date: "2023/4/1", url: "#" },
    { emoji: "⚡", tags: ["スマホ", "レビュー"], tagColors: ["blue", "orange"], title: "【CIO NovaPort DUO 65Wレビュー】最軽量クラスの充電器を3ヶ月使った", date: "2023/3/30", url: "#" },
    { emoji: "📸", tags: ["カメラ", "スマホ"], tagColors: ["blue", "blue"], title: "【スマホカメラとフルサイズ一眼の違い】画質ではなく『加工』の差だった", date: "2023/3/12", url: "#" },
    { emoji: "🤖", tags: ["スマホ", "レビュー"], tagColors: ["blue", "orange"], title: "【Pixel 7 Proを一ヶ月使った感想】亭主関白なスマホ", date: "2022/12/15", url: "#" },
    { emoji: "🛒", tags: ["スマホ", "ライフハック"], tagColors: ["blue", "blue"], title: "家電量販店の販売員と交渉してスマホを安く購入する方法【応用可】", date: "2021/12/2", url: "#" },
    { emoji: "📡", tags: ["スマホ", "格安SIM"], tagColors: ["blue", "blue"], title: "【格安SIMの欠点全てに反論】11のデメリットを解消して脱キャリア【完全版】", date: "2021/8/13", url: "#" },
  ],
  accentColor: "#4f9dff",
  accent2Color: "#ff6b35",
};

// ── ユーティリティ ──
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ── プレビュー ──
function Preview({ data }) {
  const accent = data.accentColor;
  const accent2 = data.accent2Color;
  const styles = {
    root: { fontFamily: "'Noto Sans JP', 'Hiragino Sans', sans-serif", background: "#111318", color: "#e8eaf0", minHeight: "100%", fontSize: 14, lineHeight: 1.7 },
    header: { background: "#1a1d24", borderBottom: "1px solid #2e3340", position: "sticky", top: 0, zIndex: 50 },
    headerInner: { maxWidth: 900, margin: "0 auto", padding: "0 16px", height: 50, display: "flex", alignItems: "center", justifyContent: "space-between" },
    logo: { fontSize: 18, fontWeight: 900, letterSpacing: -0.5 },
    nav: { display: "flex", gap: 18 },
    navItem: { color: "#8890a4", fontSize: 12, fontWeight: 500, cursor: "pointer" },
    hero: { background: "linear-gradient(135deg,#0d1117 0%,#161c28 50%,#0f1420 100%)", borderBottom: "1px solid #2e3340", padding: "36px 20px 28px", position: "relative", overflow: "hidden" },
    heroInner: { maxWidth: 900, margin: "0 auto" },
    categoryTitle: { fontSize: 26, fontWeight: 900, display: "flex", alignItems: "center", gap: 12, marginBottom: 6 },
    categoryIcon: { width: 36, height: 36, background: accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
    categoryDesc: { color: "#8890a4", fontSize: 13 },
    container: { maxWidth: 900, margin: "0 auto", padding: "28px 16px", display: "grid", gridTemplateColumns: "1fr 260px", gap: 28 },
    sectionLabel: { fontSize: 10, fontWeight: 700, letterSpacing: 2, color: accent, textTransform: "uppercase", paddingBottom: 10, borderBottom: "1px solid #2e3340", marginBottom: 16 },
    featuredCard: { background: "#1a1d24", border: "1px solid #2e3340", borderRadius: 10, overflow: "hidden", marginBottom: 24, display: "grid", gridTemplateColumns: "1fr 1fr" },
    featuredImg: { background: "linear-gradient(135deg,#1a2744,#0d1a33)", minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 },
    featuredBody: { padding: 20, display: "flex", flexDirection: "column", justifyContent: "center" },
    featuredLabel: { fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: accent, textTransform: "uppercase", marginBottom: 8 },
    featuredTitle: { fontSize: 15, fontWeight: 700, lineHeight: 1.5, marginBottom: 8, color: "#e8eaf0" },
    featuredExcerpt: { fontSize: 12, color: "#8890a4", lineHeight: 1.8, marginBottom: 10 },
    articleCard: { background: "#1a1d24", border: "1px solid #2e3340", borderRadius: 7, padding: "14px 16px", display: "grid", gridTemplateColumns: "auto 1fr", gap: 12, alignItems: "start", marginBottom: 8 },
    thumb: { width: 60, height: 60, borderRadius: 6, background: "linear-gradient(135deg,#1a2744,#0f1e35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 },
    tagBlue: { fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 3, background: "#1e2638", color: accent, letterSpacing: 0.5 },
    tagOrange: { fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 3, background: "#2a1a10", color: accent2, letterSpacing: 0.5 },
    articleTitle: { fontSize: 13, fontWeight: 700, color: "#e8eaf0", lineHeight: 1.5, marginBottom: 3 },
    date: { fontSize: 10, color: "#8890a4" },
    widgetWrap: { background: "#1a1d24", border: "1px solid #2e3340", borderRadius: 10, overflow: "hidden", marginBottom: 18 },
    widgetTitle: { background: "#22262f", padding: "12px 16px", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: accent, textTransform: "uppercase", borderBottom: "1px solid #2e3340" },
    widgetItem: { padding: "9px 16px", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #2e3340" },
    widgetCount: { fontSize: 10, color: "#8890a4", background: "#22262f", padding: "2px 6px", borderRadius: 10 },
    footer: { background: "#1a1d24", borderTop: "1px solid #2e3340", padding: "24px 16px", textAlign: "center", color: "#8890a4", fontSize: 12, marginTop: 32 },
  };

  return (
    <div style={styles.root}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            {data.siteName1}<span style={{ color: accent }}>{data.siteName2}</span>
          </div>
          <div style={styles.nav}>
            {data.navItems.map((n, i) => <span key={i} style={styles.navItem}>{n}</span>)}
          </div>
        </div>
      </div>

      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={{ fontSize: 11, color: "#8890a4", marginBottom: 12 }}>ホーム › ガジェット › {data.categoryTitle}</div>
          <div style={styles.categoryTitle}>
            <div style={styles.categoryIcon}>{data.categoryIcon}</div>
            {data.categoryTitle}
          </div>
          <div style={styles.categoryDesc}>{data.categoryDesc}</div>
        </div>
      </div>

      {/* Main */}
      <div style={styles.container}>
        <main>
          {/* Featured */}
          <div style={styles.sectionLabel}>FEATURED</div>
          <div style={styles.featuredCard}>
            <div style={styles.featuredImg}>{data.featured.emoji}</div>
            <div style={styles.featuredBody}>
              <div style={styles.featuredLabel}>{data.featured.label}</div>
              <div style={styles.featuredTitle}>{data.featured.title}</div>
              <div style={styles.featuredExcerpt}>{data.featured.excerpt}</div>
              <div style={styles.date}>{data.featured.date}</div>
            </div>
          </div>

          {/* Articles */}
          <div style={styles.sectionLabel}>最新記事</div>
          {data.articles.map((a, i) => (
            <div key={i} style={styles.articleCard}>
              <div style={styles.thumb}>{a.emoji}</div>
              <div>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 5 }}>
                  {a.tags.map((t, j) => (
                    <span key={j} style={a.tagColors[j] === "orange" ? styles.tagOrange : styles.tagBlue}>{t}</span>
                  ))}
                </div>
                <div style={styles.articleTitle}>{a.title}</div>
                <div style={styles.date}>{a.date}</div>
              </div>
            </div>
          ))}
        </main>

        {/* Sidebar */}
        <aside>
          <div style={styles.widgetWrap}>
            <div style={styles.widgetTitle}>カテゴリ</div>
            {[["📱 スマホ", 42], ["💻 パソコン", 31], ["📡 格安SIM", 18], ["📸 カメラ", 15], ["🎮 ゲーミング", 9]].map(([label, count], i) => (
              <div key={i} style={{ ...styles.widgetItem, borderBottom: i === 4 ? "none" : "1px solid #2e3340" }}>
                <span>{label}</span><span style={styles.widgetCount}>{count}</span>
              </div>
            ))}
          </div>
          <div style={styles.widgetWrap}>
            <div style={styles.widgetTitle}>人気記事</div>
            {["格安SIMの11のデメリットに全て反論する", "iPhoneからAndroidに乗り換えて困ること", "技適マーク無しスマホが捕まらない理由"].map((t, i) => (
              <div key={i} style={{ ...styles.widgetItem, fontSize: 12, flexDirection: "column", alignItems: "flex-start", gap: 3, borderBottom: i === 2 ? "none" : "1px solid #2e3340" }}>
                <span>{t}</span>
                <span style={styles.widgetCount}>📖 人気記事</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={{ fontSize: 16, fontWeight: 900, color: "#e8eaf0", marginBottom: 6 }}>
          {data.siteName1}<span style={{ color: accent }}>{data.siteName2}</span>
        </div>
        <div>{data.tagline}</div>
        <div style={{ marginTop: 10 }}>Copyright © {data.siteName1}{data.siteName2} 2024 All Rights Reserved</div>
      </div>
    </div>
  );
}

// ── フィールドコンポーネント ──
function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#8890a4", textTransform: "uppercase", letterSpacing: 1, marginBottom: 5 }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%", background: "#22262f", border: "1px solid #2e3340",
  borderRadius: 6, color: "#e8eaf0", fontSize: 13, padding: "7px 10px",
  outline: "none", boxSizing: "border-box",
};

// ── エクスポート ──
function exportHTML(data) {
  const accent = data.accentColor;
  const accent2 = data.accent2Color;
  const articlesHTML = data.articles.map(a => `
      <a class="article-card" href="${a.url}">
        <div class="article-thumb">${a.emoji}</div>
        <div class="article-meta">
          <div class="article-tags">${a.tags.map((t, j) => `<span class="tag${a.tagColors[j] === "orange" ? " orange" : ""}">${t}</span>`).join("")}</div>
          <div class="article-title">${a.title}</div>
          <div class="article-date">${a.date}</div>
        </div>
      </a>`).join("\n");

  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${data.categoryTitle} | ${data.siteName1}${data.siteName2}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{--bg:#111318;--surface:#1a1d24;--surface2:#22262f;--border:#2e3340;--accent:${accent};--accent2:${accent2};--text:#e8eaf0;--muted:#8890a4;--tag-bg:#1e2638}
  body{font-family:'Noto Sans JP',sans-serif;background:var(--bg);color:var(--text);line-height:1.7;font-size:15px}
  header{background:var(--surface);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:100}
  .header-inner{max-width:1100px;margin:0 auto;padding:0 20px;height:56px;display:flex;align-items:center;justify-content:space-between}
  .logo{font-size:20px;font-weight:900;color:var(--text);text-decoration:none}
  .logo span{color:var(--accent)}
  nav{display:flex;gap:24px}
  nav a{color:var(--muted);text-decoration:none;font-size:13px;font-weight:500;transition:color .2s}
  nav a:hover{color:var(--text)}
  .category-hero{background:linear-gradient(135deg,#0d1117 0%,#161c28 50%,#0f1420 100%);border-bottom:1px solid var(--border);padding:48px 20px 40px;position:relative;overflow:hidden}
  .category-hero::before{content:'${data.categoryTitle.toUpperCase()}';position:absolute;right:-20px;top:-10px;font-size:100px;font-weight:900;color:rgba(79,157,255,.04);letter-spacing:-4px;pointer-events:none;white-space:nowrap}
  .category-hero-inner{max-width:1100px;margin:0 auto}
  .breadcrumb{font-size:12px;color:var(--muted);margin-bottom:16px}
  .breadcrumb a{color:var(--muted);text-decoration:none}
  .category-title{font-size:32px;font-weight:900;display:flex;align-items:center;gap:14px;margin-bottom:8px}
  .category-icon{width:40px;height:40px;background:var(--accent);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:20px}
  .category-desc{color:var(--muted);font-size:14px;max-width:600px}
  .container{max-width:1100px;margin:0 auto;padding:40px 20px;display:grid;grid-template-columns:1fr 300px;gap:40px}
  @media(max-width:768px){.container{grid-template-columns:1fr}}
  .featured-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:32px;display:grid;grid-template-columns:1fr 1fr;transition:border-color .2s;text-decoration:none}
  .featured-card:hover{border-color:var(--accent)}
  .featured-img{background:linear-gradient(135deg,#1a2744,#0d1a33);min-height:220px;display:flex;align-items:center;justify-content:center;font-size:80px}
  .featured-body{padding:28px;display:flex;flex-direction:column;justify-content:center}
  .featured-label{font-size:11px;font-weight:700;letter-spacing:1.5px;color:var(--accent);text-transform:uppercase;margin-bottom:10px}
  .featured-title{font-size:18px;font-weight:700;line-height:1.5;margin-bottom:10px;color:var(--text);display:block}
  .featured-excerpt{font-size:13px;color:var(--muted);line-height:1.8;margin-bottom:16px}
  .section-label{font-size:11px;font-weight:700;letter-spacing:2px;color:var(--accent);text-transform:uppercase;padding-bottom:12px;border-bottom:1px solid var(--border);margin-bottom:20px}
  .article-list{display:flex;flex-direction:column;gap:10px}
  .article-card{background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:18px 20px;display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:start;text-decoration:none;transition:background .2s,border-color .2s}
  .article-card:hover{background:var(--surface2);border-color:#3a4055}
  .article-thumb{width:72px;height:72px;border-radius:6px;background:linear-gradient(135deg,#1a2744,#0f1e35);display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0}
  .article-tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}
  .tag{font-size:10px;font-weight:700;padding:2px 8px;border-radius:3px;background:var(--tag-bg);color:var(--accent);letter-spacing:.5px}
  .tag.orange{color:var(--accent2);background:#2a1a10}
  .article-title{font-size:14px;font-weight:700;color:var(--text);line-height:1.5;margin-bottom:4px}
  .article-date{font-size:11px;color:var(--muted)}
  .sidebar-widget{background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:24px}
  .widget-title{background:var(--surface2);padding:14px 18px;font-size:11px;font-weight:700;letter-spacing:1.5px;color:var(--accent);text-transform:uppercase;border-bottom:1px solid var(--border)}
  .widget-item{padding:10px 18px;font-size:13px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);text-decoration:none;color:var(--text);transition:background .15s}
  .widget-item:last-child{border-bottom:none}
  .widget-item:hover{background:var(--surface2)}
  .widget-count{font-size:11px;color:var(--muted);background:var(--surface2);padding:2px 7px;border-radius:10px}
  footer{background:var(--surface);border-top:1px solid var(--border);padding:32px 20px;text-align:center;color:var(--muted);font-size:12px;margin-top:40px}
  .footer-logo{font-size:18px;font-weight:900;color:var(--text);margin-bottom:8px}
  .footer-logo span{color:var(--accent)}
</style>
</head>
<body>
<header>
  <div class="header-inner">
    <a class="logo" href="#">${data.siteName1}<span>${data.siteName2}</span></a>
    <nav>${data.navItems.map(n => `<a href="#">${n}</a>`).join("\n      ")}</nav>
  </div>
</header>
<div class="category-hero">
  <div class="category-hero-inner">
    <div class="breadcrumb"><a href="#">ホーム</a> › <a href="#">ガジェット</a> › ${data.categoryTitle}</div>
    <div class="category-title"><div class="category-icon">${data.categoryIcon}</div>${data.categoryTitle}</div>
    <div class="category-desc">${data.categoryDesc}</div>
  </div>
</div>
<div class="container">
  <main>
    <div class="section-label">FEATURED</div>
    <a class="featured-card" href="${data.featured.url}">
      <div class="featured-img">${data.featured.emoji}</div>
      <div class="featured-body">
        <div class="featured-label">${data.featured.label}</div>
        <span class="featured-title">${data.featured.title}</span>
        <div class="featured-excerpt">${data.featured.excerpt}</div>
        <div class="article-date">${data.featured.date}</div>
      </div>
    </a>
    <div class="section-label">最新記事</div>
    <div class="article-list">${articlesHTML}</div>
  </main>
  <aside>
    <div class="sidebar-widget">
      <div class="widget-title">カテゴリ</div>
      <a class="widget-item" href="#"><span>📱 スマホ</span><span class="widget-count">42</span></a>
      <a class="widget-item" href="#"><span>💻 パソコン</span><span class="widget-count">31</span></a>
      <a class="widget-item" href="#"><span>📡 格安SIM</span><span class="widget-count">18</span></a>
      <a class="widget-item" href="#"><span>📸 カメラ</span><span class="widget-count">15</span></a>
      <a class="widget-item" href="#"><span>🎮 ゲーミング</span><span class="widget-count">9</span></a>
    </div>
  </aside>
</div>
<footer>
  <div class="footer-logo">${data.siteName1}<span>${data.siteName2}</span></div>
  <p>${data.tagline}</p>
  <p style="margin-top:12px">Copyright &copy; ${data.siteName1}${data.siteName2} 2024 All Rights Reserved</p>
</footer>
</body>
</html>`;
}

// ── メインアプリ ──
export default function App() {
  const [data, setData] = useState(defaultData);
  const [tab, setTab] = useState("basic"); // basic | featured | articles
  const [editingArticle, setEditingArticle] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const exportRef = useRef();

  const set = (key, value) => setData(d => ({ ...d, [key]: value }));

  const updateArticle = (i, key, value) => {
    const arr = [...data.articles];
    arr[i] = { ...arr[i], [key]: value };
    set("articles", arr);
  };

  const addArticle = () => {
    set("articles", [...data.articles, { emoji: "📄", tags: ["スマホ"], tagColors: ["blue"], title: "新しい記事タイトル", date: "2024/1/1", url: "#" }]);
    setEditingArticle(data.articles.length);
  };

  const removeArticle = (i) => {
    set("articles", data.articles.filter((_, idx) => idx !== i));
    setEditingArticle(null);
  };

  const panelBg = "#1a1d24";
  const border = "#2e3340";
  const accent = data.accentColor;

  const tabStyle = (active) => ({
    padding: "8px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer",
    background: active ? accent : "transparent",
    color: active ? "#000" : "#8890a4",
    border: "none", borderRadius: 6, transition: "all .2s",
  });

  const handleExport = () => {
    const html = exportHTML(data);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "index.html"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#111318", fontFamily: "'Noto Sans JP', sans-serif", overflow: "hidden" }}>

      {/* ── 左パネル ── */}
      <div style={{ width: 320, flexShrink: 0, background: panelBg, borderRight: `1px solid ${border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* パネルヘッダー */}
        <div style={{ padding: "16px 18px", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: "#e8eaf0" }}>
            ✏️ <span style={{ color: accent }}>エディター</span>
          </div>
          <button onClick={handleExport} style={{ background: accent, color: "#000", border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
            ⬇ HTMLを保存
          </button>
        </div>

        {/* タブ */}
        <div style={{ padding: "10px 12px", borderBottom: `1px solid ${border}`, display: "flex", gap: 6 }}>
          {[["basic", "基本設定"], ["featured", "注目記事"], ["articles", "記事一覧"]].map(([id, label]) => (
            <button key={id} style={tabStyle(tab === id)} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>

        {/* パネル本体 */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 18px" }}>

          {/* ── 基本設定 ── */}
          {tab === "basic" && <>
            <Field label="サイト名">
              <div style={{ display: "flex", gap: 6 }}>
                <input style={{ ...inputStyle, flex: 1 }} value={data.siteName1} onChange={e => set("siteName1", e.target.value)} placeholder="ガジェ" />
                <input style={{ ...inputStyle, flex: 1, color: accent }} value={data.siteName2} onChange={e => set("siteName2", e.target.value)} placeholder="ログ" />
              </div>
              <div style={{ fontSize: 10, color: "#8890a4", marginTop: 4 }}>左：通常色 ／ 右：アクセント色</div>
            </Field>
            <Field label="キャッチフレーズ">
              <input style={inputStyle} value={data.tagline} onChange={e => set("tagline", e.target.value)} />
            </Field>
            <Field label="ナビメニュー（カンマ区切り）">
              <input style={inputStyle} value={data.navItems.join(",")} onChange={e => set("navItems", e.target.value.split(",").map(s => s.trim()))} />
            </Field>
            <Field label="カテゴリタイトル">
              <div style={{ display: "flex", gap: 6 }}>
                <input style={{ ...inputStyle, width: 50 }} value={data.categoryIcon} onChange={e => set("categoryIcon", e.target.value)} placeholder="📱" />
                <input style={{ ...inputStyle, flex: 1 }} value={data.categoryTitle} onChange={e => set("categoryTitle", e.target.value)} />
              </div>
            </Field>
            <Field label="カテゴリ説明">
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 64 }} value={data.categoryDesc} onChange={e => set("categoryDesc", e.target.value)} />
            </Field>
            <Field label="アクセントカラー">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input type="color" value={data.accentColor} onChange={e => set("accentColor", e.target.value)} style={{ width: 40, height: 32, border: "none", borderRadius: 6, cursor: "pointer", background: "none" }} />
                <input style={{ ...inputStyle, flex: 1 }} value={data.accentColor} onChange={e => set("accentColor", e.target.value)} />
              </div>
            </Field>
            <Field label="サブカラー（タグ等）">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input type="color" value={data.accent2Color} onChange={e => set("accent2Color", e.target.value)} style={{ width: 40, height: 32, border: "none", borderRadius: 6, cursor: "pointer", background: "none" }} />
                <input style={{ ...inputStyle, flex: 1 }} value={data.accent2Color} onChange={e => set("accent2Color", e.target.value)} />
              </div>
            </Field>
          </>}

          {/* ── 注目記事 ── */}
          {tab === "featured" && <>
            <Field label="絵文字">
              <input style={inputStyle} value={data.featured.emoji} onChange={e => set("featured", { ...data.featured, emoji: e.target.value })} />
            </Field>
            <Field label="ラベル">
              <input style={inputStyle} value={data.featured.label} onChange={e => set("featured", { ...data.featured, label: e.target.value })} />
            </Field>
            <Field label="タイトル">
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 64 }} value={data.featured.title} onChange={e => set("featured", { ...data.featured, title: e.target.value })} />
            </Field>
            <Field label="要約">
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 80 }} value={data.featured.excerpt} onChange={e => set("featured", { ...data.featured, excerpt: e.target.value })} />
            </Field>
            <Field label="日付">
              <input style={inputStyle} value={data.featured.date} onChange={e => set("featured", { ...data.featured, date: e.target.value })} />
            </Field>
            <Field label="リンクURL">
              <input style={inputStyle} value={data.featured.url} onChange={e => set("featured", { ...data.featured, url: e.target.value })} />
            </Field>
          </>}

          {/* ── 記事一覧 ── */}
          {tab === "articles" && <>
            {editingArticle === null ? (
              <>
                {data.articles.map((a, i) => (
                  <div key={i} onClick={() => setEditingArticle(i)} style={{ background: "#22262f", border: `1px solid ${border}`, borderRadius: 7, padding: "10px 12px", marginBottom: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 10, transition: "border-color .2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = accent}
                    onMouseLeave={e => e.currentTarget.style.borderColor = border}
                  >
                    <span style={{ fontSize: 20 }}>{a.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#e8eaf0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.title}</div>
                      <div style={{ fontSize: 10, color: "#8890a4" }}>{a.date}</div>
                    </div>
                    <span style={{ fontSize: 10, color: accent }}>編集 ›</span>
                  </div>
                ))}
                <button onClick={addArticle} style={{ width: "100%", background: "transparent", border: `1px dashed ${border}`, borderRadius: 7, color: "#8890a4", fontSize: 13, padding: "10px", cursor: "pointer", transition: "all .2s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.color = "#8890a4"; }}
                >+ 記事を追加</button>
              </>
            ) : (
              <>
                <button onClick={() => setEditingArticle(null)} style={{ background: "transparent", border: "none", color: accent, fontSize: 12, cursor: "pointer", marginBottom: 14, padding: 0 }}>← 一覧に戻る</button>
                <Field label="絵文字">
                  <input style={inputStyle} value={data.articles[editingArticle]?.emoji} onChange={e => updateArticle(editingArticle, "emoji", e.target.value)} />
                </Field>
                <Field label="タイトル">
                  <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 64 }} value={data.articles[editingArticle]?.title} onChange={e => updateArticle(editingArticle, "title", e.target.value)} />
                </Field>
                <Field label="日付">
                  <input style={inputStyle} value={data.articles[editingArticle]?.date} onChange={e => updateArticle(editingArticle, "date", e.target.value)} />
                </Field>
                <Field label="URL">
                  <input style={inputStyle} value={data.articles[editingArticle]?.url} onChange={e => updateArticle(editingArticle, "url", e.target.value)} />
                </Field>
                <Field label="タグ（カンマ区切り）">
                  <input style={inputStyle} value={data.articles[editingArticle]?.tags.join(",")} onChange={e => {
                    const tags = e.target.value.split(",").map(s => s.trim());
                    const colors = tags.map((_, j) => data.articles[editingArticle]?.tagColors[j] || "blue");
                    updateArticle(editingArticle, "tags", tags);
                    updateArticle(editingArticle, "tagColors", colors);
                  }} />
                </Field>
                <Field label="タグカラー（blue/orange）">
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {data.articles[editingArticle]?.tags.map((t, j) => (
                      <div key={j} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                        <div style={{ fontSize: 10, color: "#8890a4" }}>{t}</div>
                        <select value={data.articles[editingArticle]?.tagColors[j]} onChange={e => {
                          const colors = [...data.articles[editingArticle].tagColors];
                          colors[j] = e.target.value;
                          updateArticle(editingArticle, "tagColors", colors);
                        }} style={{ ...inputStyle, width: 80, padding: "4px 6px" }}>
                          <option value="blue">青</option>
                          <option value="orange">橙</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </Field>
                <button onClick={() => removeArticle(editingArticle)} style={{ width: "100%", background: "transparent", border: "1px solid #ff4444", borderRadius: 7, color: "#ff4444", fontSize: 12, padding: "8px", cursor: "pointer", marginTop: 8 }}>
                  この記事を削除
                </button>
              </>
            )}
          </>}
        </div>
      </div>

      {/* ── 右プレビュー ── */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ minWidth: 700 }}>
          <Preview data={data} />
        </div>
      </div>
    </div>
  );
}
