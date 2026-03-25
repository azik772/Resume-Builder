import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const [activeNav, ] = useState("home");

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (!user) navigate("/signup");
  }, [navigate]);

  const guarded = (path: string) => {
    if (!localStorage.getItem("currentUser")) navigate("/signup");
    else navigate(path);
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/signup");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:     #09090f;
          --bg2:    #0f0f18;
          --border: rgba(255,255,255,0.07);
          --accent: #6f4cff;
          --accent2:#14b8a6;
          --text:   #e8e6f0;
          --muted:  rgba(232,230,240,0.38);
          --muted2: rgba(232,230,240,0.16);
        }

        html, body { height: 100%; background: var(--bg); margin: 0; padding: 0; }

        .hm-root {
          display: flex;
          height: 100vh;
          overflow: hidden;
          font-family: 'Onest', sans-serif;
          background: var(--bg);
          color: var(--text);
        }
        @media (max-width: 860px) {
          .hm-root { display: block; height: auto; overflow: visible; }
        }

        /* ══ MAIN ══ */
        .hm-main {
          flex: 1; overflow-y: auto;
          padding: 44px 52px; position: relative;
          display: flex; flex-direction: column; align-items: center;
        }
        .hm-main-inner { width: 100%; max-width: 900px; }
        @media (max-width: 1200px) { .hm-main { padding: 36px 32px; } }
        @media (max-width: 860px)  { .hm-main { padding: 24px 18px 90px; } }

        .hm-glow {
          position: fixed; pointer-events: none; border-radius: 50%;
          filter: blur(130px); z-index: 0;
          animation: glowF 16s ease-in-out infinite;
        }
        .hm-glow-1 { width:600px; height:600px; background:radial-gradient(circle,rgba(111,76,255,0.09),transparent 65%); top:-150px; right:0; }
        .hm-glow-2 { width:450px; height:450px; background:radial-gradient(circle,rgba(20,184,166,0.07),transparent 65%); bottom:-100px; left:300px; animation-delay:-8s; }
        @keyframes glowF { 0%,100%{transform:translate(0,0);} 50%{transform:translate(24px,-32px);} }

        .hm-main-inner > * { position: relative; z-index: 1; }

        /* Header */
        .hm-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 36px;
          animation: fadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
        }
        .hm-greeting-sub {
          font-size: 11.5px; font-weight: 700; letter-spacing: 2.5px;
          text-transform: uppercase; color: var(--muted); margin-bottom: 7px;
        }
        .hm-greeting {
          font-size: clamp(26px, 2.8vw, 38px); font-weight: 900;
          color: var(--text); letter-spacing: -0.05em; line-height: 1.08;
        }
        .hm-greeting .hl {
          background: linear-gradient(100deg, #a78bfa, #38bdf8);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hm-new-btn {
          display: flex; align-items: center; gap: 9px;
          padding: 13px 24px; border-radius: 14px; border: none;
          background: linear-gradient(135deg, var(--accent) 0%, #a855f7 100%);
          color: #fff; font-family: 'Onest', sans-serif;
          font-size: 14px; font-weight: 700; letter-spacing: -0.01em;
          cursor: pointer; text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
          box-shadow: 0 8px 28px rgba(111,76,255,0.45);
          position: relative; overflow: hidden;
        }
        .hm-new-btn::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,0.15),transparent 60%); }
        .hm-new-btn:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(111,76,255,0.6); filter: brightness(1.08); }

        /* ══ INTRO ══ */
        .hm-intro {
          margin-bottom: 32px;
          padding: 36px 40px;
          border-radius: 24px;
          background: var(--bg2);
          border: 1px solid var(--border);
          position: relative; overflow: hidden;
          animation: fadeUp 0.5s 0.08s cubic-bezier(0.22,1,0.36,1) both;
        }
        .hm-intro::before {
          content:''; position:absolute; inset:0; pointer-events:none;
          background: linear-gradient(135deg, rgba(111,76,255,0.08) 0%, transparent 55%);
        }
        .hm-intro::after {
          content:'📄'; position:absolute; right:36px; top:50%;
          transform:translateY(-50%); font-size:96px; opacity:0.06;
          pointer-events:none; line-height:1;
        }
        @media (max-width: 600px) { .hm-intro { padding: 28px 24px; } .hm-intro::after { display:none; } }

        .hm-intro-badge {
          display:inline-flex; align-items:center; gap:6px;
          font-size:11px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase;
          color:#a78bfa; background:rgba(111,76,255,0.12); border:1px solid rgba(111,76,255,0.2);
          border-radius:50px; padding:4px 13px; margin-bottom:18px; position:relative;
        }
        .hm-intro-title {
          font-size: clamp(22px, 2.4vw, 30px); font-weight:900;
          color:var(--text); letter-spacing:-0.04em; line-height:1.2;
          margin-bottom:14px; position:relative;
        }
        .hm-intro-title .hl {
          background: linear-gradient(100deg, #a78bfa, #38bdf8);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }
        .hm-intro-desc {
          font-size:15px; color:var(--muted); line-height:1.75;
          max-width:520px; margin-bottom:28px; position:relative;
        }
        .hm-intro-chips { display:flex; flex-wrap:wrap; gap:10px; position:relative; }
        .hm-intro-chip {
          display:flex; align-items:center; gap:8px;
          padding:8px 16px; border-radius:50px;
          background:rgba(255,255,255,0.04); border:1px solid var(--border);
          font-size:13px; font-weight:600; color:var(--muted);
          transition: border-color 0.2s, color 0.2s;
        }
        .hm-intro-chip:hover { border-color: rgba(111,76,255,0.3); color: var(--text); }

        /* Box */
        .hm-sec-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
        .hm-sec-title { font-size:17px; font-weight:800; color:var(--text); letter-spacing:-0.03em; }
        .hm-box {
          background: var(--bg2); border: 1px solid var(--border);
          border-radius: 22px; padding: 28px;
          animation: fadeUp 0.5s 0.16s cubic-bezier(0.22,1,0.36,1) both;
        }

        /* Quick actions */
        .hm-act-item {
          display:flex; align-items:center; gap:14px;
          padding:16px 0; border-bottom:1px solid var(--border);
          text-decoration:none; cursor:pointer;
          transition:opacity 0.16s; background:none;
          border-left:none; border-right:none; border-top:none; width:100%; text-align:left;
        }
        .hm-act-item:last-child  { border-bottom:none; padding-bottom:0; }
        .hm-act-item:first-child { padding-top:0; }
        .hm-act-item:hover { opacity:0.7; }
        .hm-act-ico { width:44px; height:44px; border-radius:13px; display:flex; align-items:center; justify-content:center; font-size:19px; flex-shrink:0; }
        .hm-act-title { font-size:14px; font-weight:700; color:var(--text); margin-bottom:2px; }
        .hm-act-desc  { font-size:12px; color:var(--muted); }
        .hm-act-arr   { margin-left:auto; font-size:18px; color:var(--muted2); flex-shrink:0; }

        /* User card */
        .hm-sidebar-bottom { margin-top: 32px; }
        .hm-user-card {
          display: flex; align-items: center; gap: 11px;
          padding: 12px 13px; border-radius: 13px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border); margin-bottom: 10px;
        }
        .hm-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 800; color: #fff; flex-shrink: 0;
        }
        .hm-user-info { min-width: 0; }
        .hm-user-name  { font-size: 13px; font-weight: 700; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .hm-user-email { font-size: 11px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .hm-logout {
          width: 100%; padding: 10px; border-radius: 10px;
          border: 1px solid rgba(255,80,80,0.15);
          background: rgba(255,80,80,0.06); color: rgba(255,120,120,0.7);
          font-family: 'Onest', sans-serif; font-size: 13px; font-weight: 600;
          cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 7px;
          transition: background 0.16s, color 0.16s;
        }
        .hm-logout:hover { background: rgba(255,80,80,0.14); color: #ff9090; }

        /* Mobile bottom nav */
        .hm-mob-nav {
          display: none;
          position: fixed; bottom: 0; left: 0; right: 0;
          background: rgba(15,15,24,0.96);
          border-top: 1px solid var(--border);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          padding: 10px 0 calc(10px + env(safe-area-inset-bottom));
          z-index: 100; justify-content: space-around;
        }
        @media (max-width: 860px) { .hm-mob-nav { display: flex; } }
        .hm-mob-btn {
          display:flex; flex-direction:column; align-items:center; gap:4px;
          background:none; border:none; cursor:pointer; padding:6px 16px;
          font-family:'Onest',sans-serif; font-size:10px; font-weight:600;
          color:var(--muted); transition:color 0.16s;
        }
        .hm-mob-btn.active { color:#a78bfa; }
        .hm-mob-btn-ico { font-size:20px; }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(18px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>

      <div className="hm-root">
        <main className="hm-main">
          <div className="hm-glow hm-glow-1" />
          <div className="hm-glow hm-glow-2" />

          <div className="hm-main-inner">
       
            <div className="hm-header">
              <div>
                <p className="hm-greeting-sub">Xush kelibsiz</p>
                <h1 className="hm-greeting">
                  Salom,{" "}
                  <span className="hl">
                    {currentUser?.name?.split(" ")[0] || "Do'stim"}
                  </span>{" "}
                  👋
                </h1>
              </div>
              <button className="hm-new-btn" onClick={() => guarded("/create")}>
                + Yangi rezyume
              </button>
            </div>

            <div className="hm-intro">
              <div className="hm-intro-badge">✨ Boshlash vaqti keldi</div>
              <div className="hm-intro-title">
                O'z rezyumengizni yarating va{" "}
                <span className="hl">kelajak sari qadam bosing</span>
              </div>
              <p className="hm-intro-desc">
                Professional rezyume tuzish hech qachon bu qadar oson bo'lmagan.
                Bir necha daqiqada zamonaviy, chiroyli va ish beruvchilar
                e'tiborini tortadigan rezyume yarating.
              </p>
              <div className="hm-intro-chips">
                {[
                  { ico: "⚡", t: "Tez va oson" },
                  { ico: "🎨", t: "Professional dizayn" },
                  { ico: "📥", t: "PDF eksport" },
                  { ico: "🌐", t: "Ko'p tilli" },
                ].map((c, i) => (
                  <div className="hm-intro-chip" key={i}>
                    <span>{c.ico}</span>
                    {c.t}
                  </div>
                ))}
              </div>
            </div>

            <div className="hm-box">
              <div className="hm-sec-head">
                <span className="hm-sec-title">Tez harakatlar</span>
              </div>
              {[
                {
                  ico: "⬇",
                  bg: "rgba(20,184,166,0.15)",
                  t: "PDF eksport",
                  d: "Yuqori sifatda yuklab ol",
                },
              ].map((a, i) => (
                <button
                  className="hm-act-item"
                  key={i}
                  onClick={() => guarded("/create")}
                >
                  <div className="hm-act-ico" style={{ background: a.bg }}>
                    {a.ico}
                  </div>
                  <div>
                    <div className="hm-act-title">{a.t}</div>
                    <div className="hm-act-desc">{a.d}</div>
                  </div>
                  <span className="hm-act-arr">›</span>
                </button>
              ))}
            </div>

            <div className="hm-sidebar-bottom">
              <div className="hm-user-card">
                <div className="hm-avatar">
                  {(
                    currentUser?.name?.[0] ||
                    currentUser?.email?.[0] ||
                    "U"
                  ).toUpperCase()}
                </div>
                <div className="hm-user-info">
                  <div className="hm-user-name">
                    {currentUser?.name || "Foydalanuvchi"}
                  </div>
                  <div className="hm-user-email">
                    {currentUser?.email || ""}
                  </div>
                </div>
              </div>
              <button className="hm-logout" onClick={logout}>
                ⇤ Chiqish
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="hm-mob-nav">
        {[
          { id: "home", ico: "⌂", label: "Asosiy" },
          { id: "resumes", ico: "◈", label: "Rezyumlar" },
          { id: "new", ico: "+", label: "Yangi" },
          { id: "settings", ico: "⚙", label: "Sozlamalar" },
        ].map((item) => (
          <button
            key={item.id}
            className={`hm-mob-btn${activeNav === item.id ? " active" : ""}`}
            onClick={() => {
              if (item.id === "new") guarded("/create");
              else if (item.id === "resumes") guarded("/resumes");
              else if (item.id === "settings") guarded("/settings");
            }}
          >
            <span className="hm-mob-btn-ico">{item.ico}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </>
  );
};

export default Home;
