import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.config";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

interface User {
  name: string;
  email: string;
  password: string;
}

const SignUp = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<User>({ name: "", email: "", password: "" });
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [focused, setFocused] = useState<"name" | "email" | "password" | "confirm" | null>(null);

  const errorMap: Record<string, string> = {
    "auth/email-already-in-use": "Bu email allaqachon ishlatilgan",
    "auth/weak-password":        "Parol juda zaif (kamida 6 belgi)",
    "auth/invalid-email":        "Email noto'g'ri formatda",
    "auth/network-request-failed": "Internet aloqasi yo'q",
  };

  const getStr = (pw: string) => {
    if (!pw) return 0;
    if (pw.length < 6) return 1;
    if (pw.length < 10) return 2;
    return 3;
  };
  const strLabel = ["", "Zaif", "O'rtacha", "Kuchli"];
  const strColor = ["", "#f87171", "#fbbf24", "#34d399"];

  const registerUser = async () => {
    setError("");

    if (!form.name || !form.email || !form.password || !confirm) {
      setError("Barcha maydonlarni to'ldiring");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Email manzil noto'g'ri formatda");
      return;
    }
    if (form.password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
      return;
    }
    if (form.password !== confirm) {
      setError("Parollar mos kelmayapti");
      return;
    }

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(cred.user, { displayName: form.name });

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          uid:   cred.user.uid,
          name:  form.name,
          email: form.email,
        })
      );

      setSuccess(true);
      await new Promise((r) => setTimeout(r, 1200));
      navigate("/");
    } catch (e: any) {
      setError(errorMap[e.code] ?? "Xatolik yuz berdi, qayta urinib ko'ring");
    } finally {
      setLoading(false);
    }
  };

  const str = getStr(form.password);
  const passMatch = confirm.length > 0 && confirm === form.password;
  const passBad   = confirm.length > 0 && confirm !== form.password;
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .su-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #080810;
          position: relative;
          overflow: hidden;
          font-family: 'Onest', sans-serif;
          padding: 48px 24px;
        }

        .su-bg {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse 80% 65% at 88% 5%,   rgba(20,184,166,0.18) 0%, transparent 55%),
            radial-gradient(ellipse 65% 55% at 5%  95%,   rgba(111,76,255,0.15) 0%, transparent 55%),
            radial-gradient(ellipse 45% 40% at 12%  8%,   rgba(56,189,248,0.09) 0%, transparent 50%),
            radial-gradient(ellipse 40% 40% at 90% 88%,   rgba(251,191,36,0.07) 0%, transparent 50%);
        }

        .su-orb {
          position: absolute; border-radius: 50%;
          filter: blur(100px); pointer-events: none;
          animation: suFloat 14s ease-in-out infinite;
        }
        .su-orb-1 {
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(20,184,166,0.13) 0%, transparent 65%);
          top: -260px; right: -220px;
        }
        .su-orb-2 {
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(111,76,255,0.11) 0%, transparent 65%);
          bottom: -240px; left: -200px; animation-delay: -7s;
        }
        .su-orb-3 {
          width: 380px; height: 380px;
          background: radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 65%);
          top: 20%; left: 15%; animation-delay: -3s; animation-duration: 18s;
        }
        @keyframes suFloat {
          0%,100%{transform:translate(0,0) scale(1);}
          33%    {transform:translate(-35px,40px) scale(1.07);}
          66%    {transform:translate(25px,-30px) scale(0.94);}
        }

        .su-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%);
        }

        /* ── CARD ── */
        .su-card {
          position: relative; z-index: 2;
          width: 100%; max-width: 600px;
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 36px;
          padding: 64px 72px 60px;
          backdrop-filter: blur(48px) saturate(1.9);
          -webkit-backdrop-filter: blur(48px) saturate(1.9);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.055) inset,
            0 80px 160px rgba(0,0,0,0.65),
            0 0 100px rgba(20,184,166,0.07);
          animation: suCardIn 0.65s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes suCardIn {
          from{opacity:0;transform:translateY(36px) scale(0.96);}
          to  {opacity:1;transform:translateY(0) scale(1);}
        }
        .su-card::before {
          content: '';
          position: absolute; inset: 0; border-radius: 36px;
          background: linear-gradient(145deg, rgba(20,184,166,0.05) 0%, transparent 45%, rgba(111,76,255,0.03) 100%);
          pointer-events: none;
        }

        /* ── TOPBAR ── */
        .su-topbar {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 52px;
          animation: suFadeUp 0.5s 0.04s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-brand { display: flex; align-items: center; gap: 12px; }
        .su-brand-icon {
          width: 44px; height: 44px; border-radius: 14px;
          background: linear-gradient(135deg, #14b8a6, #6f4cff);
          display: flex; align-items: center; justify-content: center; font-size: 20px;
          box-shadow: 0 6px 24px rgba(20,184,166,0.55), 0 0 0 1px rgba(255,255,255,0.18) inset;
        }
        .su-brand-name { font-size: 18px; font-weight: 800; color: #fff; letter-spacing: -0.03em; }
        .su-pill {
          font-size: 11.5px; font-weight: 500;
          color: rgba(255,255,255,0.32);
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50px; padding: 6px 16px;
        }

        /* ── HEADING ── */
        .su-head {
          margin-bottom: 40px;
          animation: suFadeUp 0.5s 0.1s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-title {
          font-size: clamp(34px, 4.5vw, 50px);
          font-weight: 900; color: #f8fffe;
          letter-spacing: -0.055em; line-height: 1.06;
          margin-bottom: 13px;
        }
        .su-title .grad {
          background: linear-gradient(100deg, #2dd4bf 10%, #818cf8 90%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .su-sub { font-size: 16px; color: rgba(248,255,254,0.36); line-height: 1.7; font-weight: 400; }

        /* ── MESSAGES ── */
        .su-msg {
          display: flex; align-items: flex-start; gap: 13px;
          border-radius: 16px; padding: 16px 20px;
          margin-bottom: 30px;
        }
        .su-msg.err {
          background: rgba(255,70,70,0.07);
          border: 1px solid rgba(255,70,70,0.18);
          border-left: 3px solid rgba(255,70,70,0.5);
          animation: suShake 0.38s ease;
        }
        .su-msg.ok {
          background: rgba(52,211,153,0.07);
          border: 1px solid rgba(52,211,153,0.2);
          border-left: 3px solid rgba(52,211,153,0.5);
        }
        .su-msg-ico {
          width: 24px; height: 24px; flex-shrink: 0; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800;
        }
        .err .su-msg-ico { background: rgba(255,70,70,0.14); color: #ff8080; }
        .ok  .su-msg-ico { background: rgba(52,211,153,0.14); color: #6ee7b7; }
        .su-msg-txt { font-size: 14.5px; line-height: 1.55; }
        .err .su-msg-txt { color: #ffaaaa; }
        .ok  .su-msg-txt { color: #6ee7b7; }
        @keyframes suShake {
          0%,100%{transform:translateX(0)} 22%{transform:translateX(-9px)} 62%{transform:translateX(9px)}
        }

        /* ── FIELDS ── */
        .su-fields {
          display: flex; flex-direction: column; gap: 20px;
          margin-bottom: 36px;
          animation: suFadeUp 0.5s 0.18s cubic-bezier(0.22,1,0.36,1) both;
        }
        // .su-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        // @media (max-width: 540px) { .su-row { grid-template-columns: 1fr; } }

        .su-flabel {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 10px;
        }
        .su-flabel-txt {
          font-size: 11.5px; font-weight: 700;
          color: rgba(255,255,255,0.38);
          letter-spacing: 2px; text-transform: uppercase;
        }

        .su-fwrap {
          display: flex; align-items: center;
          background: rgba(255,255,255,0.045);
          border: 1.5px solid rgba(255,255,255,0.09);
          border-radius: 18px; overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .su-fwrap.on {
          border-color: rgba(45,212,191,0.55);
          background: rgba(20,184,166,0.07);
          box-shadow: 0 0 0 5px rgba(20,184,166,0.1);
        }
        .su-fwrap.bad { border-color: rgba(248,113,113,0.55); box-shadow: 0 0 0 5px rgba(248,113,113,0.08); }
        .su-fwrap.good{ border-color: rgba(52,211,153,0.55);  box-shadow: 0 0 0 5px rgba(52,211,153,0.08); }

        .su-fico {
          width: 56px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 19px; color: rgba(255,255,255,0.22); transition: color 0.2s;
        }
        .su-fwrap.on .su-fico { color: #2dd4bf; }

        .su-finput {
          flex: 1; border: none; outline: none; background: transparent;
          padding: 19px 16px 19px 0;
          font-family: 'Onest', sans-serif;
          font-size: 16px; color: #f8fffe; min-width: 0;
        }
        .su-finput::placeholder { color: rgba(255,255,255,0.17); }

        .su-feye {
          width: 56px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: none; border: none; cursor: pointer;
          font-size: 19px; color: rgba(255,255,255,0.22); transition: color 0.2s;
        }
        .su-feye:hover { color: #2dd4bf; }

        /* Strength */
        .su-strength {
          display: flex; align-items: center; gap: 10px; margin-top: 9px;
        }
        .su-str-bars { display: flex; gap: 5px; flex: 1; }
        .su-str-bar {
          flex: 1; height: 4px; border-radius: 3px;
          background: rgba(255,255,255,0.08); transition: background 0.28s;
        }
        .su-str-lbl { font-size: 12px; font-weight: 700; }

        /* Match hint */
        .su-hint { margin-top: 8px; font-size: 12.5px; font-weight: 600; display: flex; align-items: center; gap: 6px; }

        /* ── BUTTON ── */
        .su-btn {
          width: 100%; padding: 20px;
          border: none; border-radius: 18px;
          background: linear-gradient(135deg, #14b8a6 0%, #6f4cff 55%, #a855f7 100%);
          color: #fff;
          font-family: 'Onest', sans-serif;
          font-size: 16px; font-weight: 700; letter-spacing: -0.01em;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
          box-shadow: 0 10px 40px rgba(20,184,166,0.42);
          margin-bottom: 28px;
          position: relative; overflow: hidden;
          animation: suFadeUp 0.5s 0.28s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-btn::before {
          content: '';
          position: absolute; inset: 0; border-radius: 18px;
          background: linear-gradient(135deg, rgba(255,255,255,0.17), transparent 60%);
        }
        .su-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 20px 60px rgba(20,184,166,0.55);
          filter: brightness(1.08);
        }
        .su-btn.su-ok { background: linear-gradient(135deg, #059669, #10b981); box-shadow: 0 10px 40px rgba(16,185,129,0.45); }
        .su-btn:active:not(:disabled) { transform: translateY(0); }
        .su-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .su-spin {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,0.25); border-top-color: #fff;
          border-radius: 50%; animation: suSp 0.65s linear infinite;
        }
        @keyframes suSp { to{transform:rotate(360deg);} }

        /* Terms */
        .su-terms {
          text-align: center; font-size: 12.5px; color: rgba(255,255,255,0.22);
          margin-bottom: 24px; line-height: 1.65;
          animation: suFadeUp 0.5s 0.32s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-terms a { color: #2dd4bf; text-decoration: none; }
        .su-terms a:hover { text-decoration: underline; }

        /* Divider */
        .su-div {
          display: flex; align-items: center; gap: 16px; margin-bottom: 22px;
          animation: suFadeUp 0.5s 0.35s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-dl { flex: 1; height: 1px; background: rgba(255,255,255,0.08); }
        .su-dt { font-size: 12.5px; color: rgba(255,255,255,0.2); white-space: nowrap; letter-spacing: 0.5px; }

        /* Social */
        .su-socials {
          display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
          margin-bottom: 38px;
          animation: suFadeUp 0.5s 0.38s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-soc-btn {
          padding: 15px 12px;
          border: 1.5px solid rgba(255,255,255,0.09);
          border-radius: 16px; background: rgba(255,255,255,0.04);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          font-family: 'Onest', sans-serif;
          font-size: 14.5px; font-weight: 500; color: rgba(255,255,255,0.6);
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .su-soc-btn:hover {
          border-color: rgba(255,255,255,0.22);
          background: rgba(255,255,255,0.07);
          transform: translateY(-2px);
          color: rgba(255,255,255,0.85);
        }
        .g-c {
          width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0;
          background: conic-gradient(#ea4335 90deg,#fbbc04 90deg 180deg,#34a853 180deg 270deg,#4285f4 270deg);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 800; color: #fff;
        }

        .su-foot {
          text-align: center; font-size: 15px; color: rgba(255,255,255,0.28);
          animation: suFadeUp 0.5s 0.41s cubic-bezier(0.22,1,0.36,1) both;
        }
        .su-foot a { color: #2dd4bf; text-decoration: none; font-weight: 700; transition: color 0.2s; }
        .su-foot a:hover { color: #5eead4; }

        @keyframes suFadeUp {
          from{opacity:0;transform:translateY(18px);}
          to  {opacity:1;transform:translateY(0);}
        }

        @media (max-width: 640px) {
          .su-card { padding: 44px 26px 40px; border-radius: 28px; }
          .su-title { font-size: 30px; }
          .su-topbar { margin-bottom: 38px; }
          .su-head { margin-bottom: 28px; }
          .su-fields { gap: 14px; margin-bottom: 28px; }
          .su-finput { padding: 16px 12px 16px 0; font-size: 15px; }
          .su-btn { padding: 17px; font-size: 15px; }
          .su-socials { grid-template-columns: 1fr; gap: 10px; }
        }
      `}</style>

      <div className="su-root">
        <div className="su-bg" />
        <div className="su-orb su-orb-1" />
        <div className="su-orb su-orb-2" />
        <div className="su-orb su-orb-3" />
        <div className="su-grid" />

        <div className="su-card">
          <div className="su-topbar">
            <div className="su-brand">
              <div className="su-brand-icon">📄</div>
              <span className="su-brand-name">Resumify</span>
            </div>
            <span className="su-pill">Yangi hisob</span>
          </div>

          <div className="su-head">
            <h1 className="su-title">
              Hisob yarating,
              <br />
              <span className="grad">boshlang</span>
            </h1>
            <p className="su-sub">
              Ma'lumotlaringizni kiriting va bepul foydalanishni boshlang
            </p>
          </div>

          {error && !success && (
            <div className="su-msg err">
              <div className="su-msg-ico">!</div>
              <p className="su-msg-txt">{error}</p>
            </div>
          )}
          {success && (
            <div className="su-msg ok">
              <div className="su-msg-ico">✓</div>
              <p className="su-msg-txt">
                Muvaffaqiyatli ro'yxatdan o'tdingiz! Yo'naltirilmoqda...
              </p>
            </div>
          )}

          <div className="su-fields">
            {/* Name + Email row */}
            <div className="su-row">
              <div>
                <div className="su-flabel">
                  <span className="su-flabel-txt">Ism</span>
                </div>
                <div className={`su-fwrap${focused === "name" ? " on" : ""}`}>
                  <span className="su-fico">👤</span>
                  <input
                    className="su-finput"
                    type="text"
                    placeholder="Ismingiz"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    onKeyDown={(e) => e.key === "Enter" && registerUser()}
                  />
                </div>
              </div>

              <div>
                <div className="su-flabel">
                  <span className="su-flabel-txt">Email</span>
                </div>
                <div className={`su-fwrap${focused === "email" ? " on" : ""}`}>
                  <span className="su-fico">✉</span>
                  <input
                    className="su-finput"
                    type="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    onKeyDown={(e) => e.key === "Enter" && registerUser()}
                  />
                </div> 
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="su-flabel">
                <span className="su-flabel-txt">Parol</span>
              </div>
              <div className={`su-fwrap${focused === "password" ? " on" : ""}`}>
                <span className="su-fico">🔒</span>
                <input
                  className="su-finput"
                  type={showPass ? "text" : "password"}
                  placeholder="Kamida 6 ta belgi"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  onKeyDown={(e) => e.key === "Enter" && registerUser()}
                />
                <button
                  className="su-feye"
                  onClick={() => setShowPass(!showPass)}
                  type="button"
                  tabIndex={-1}
                >
                  {showPass ? "👁" : "🙈"}
                </button>
              </div>
              {form.password && (
                <div className="su-strength">
                  <div className="su-str-bars">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="su-str-bar"
                        style={{
                          background:
                            n <= str ? strColor[str] : "rgba(255,255,255,0.08)",
                        }}
                      />
                    ))}
                  </div>
                  <span className="su-str-lbl" style={{ color: strColor[str] }}>
                    {strLabel[str]}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div>
              <div className="su-flabel">
                <span className="su-flabel-txt">Parolni tasdiqlang</span>
              </div>
              <div
                className={`su-fwrap${focused === "confirm" ? " on" : ""}${passBad ? " bad" : ""}${passMatch ? " good" : ""}`}
              >
                <span className="su-fico">🔒</span>
                <input
                  className="su-finput"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Parolni qaytaring"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  onFocus={() => setFocused("confirm")}
                  onBlur={() => setFocused(null)}
                  onKeyDown={(e) => e.key === "Enter" && registerUser()}
                />
                <button
                  className="su-feye"
                  onClick={() => setShowConfirm(!showConfirm)}
                  type="button"
                  tabIndex={-1}
                >
                  {showConfirm ? "👁" : "🙈"}
                </button>
              </div>
              {passBad && (
                <p className="su-hint" style={{ color: "#f87171" }}>
                  ✕ Parollar mos kelmayapti
                </p>
              )}
              {passMatch && (
                <p className="su-hint" style={{ color: "#34d399" }}>
                  ✓ Parollar mos keldi
                </p>
              )}
            </div>
          </div>

          <p className="su-terms">
            Ro'yxatdan o'tib <a href="#">Foydalanish shartlari</a> va{" "}
            <a href="#">Maxfiylik siyosati</a>ga rozilik bildirasiz
          </p>

          <button
            className={`su-btn${success ? " su-ok" : ""}`}
            onClick={registerUser}
            disabled={loading || success}
          >
            {loading ? (
              <>
                <div className="su-spin" /> Saqlanmoqda...
              </>
            ) : success ? (
              <>✓ Muvaffaqiyatli!</>
            ) : (
              "Hisob yaratish →"
            )}
          </button>

          <div className="su-div">
            <span className="su-dl" />
            <span className="su-dt">yoki davom eting</span>
            <span className="su-dl" />
          </div>

          

          <p className="su-foot">
            Hisobingiz bormi? <Link to="/signin">Kirish</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUp;
