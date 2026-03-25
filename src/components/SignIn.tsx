import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase.config";
import { signInWithEmailAndPassword } from "firebase/auth";

const SignIn = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const errorMap: Record<string, string> = {
    "auth/user-not-found": "Bu email ro'yxatdan o'tmagan",
    "auth/wrong-password": "Parol noto'g'ri",
    "auth/invalid-email": "Email noto'g'ri formatda",
    "auth/invalid-credential": "Email yoki parol noto'g'ri",
    "auth/too-many-requests": "Ko'p urinish. Biroz kuting",
    "auth/user-disabled": "Hisob bloklangan",
  };

  const checkUser = async () => {
    setError("");

    if (!form.email || !form.password) {
      setError("Email va parolni kiriting");
      return;
    }

    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password,
      );
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          uid: cred.user.uid,
          name: cred.user.displayName,
          email: cred.user.email,
        }),
      );
      navigate("/");
    } catch (e: any) {
      setError(errorMap[e.code] ?? "Xatolik yuz berdi, qayta urinib ko'ring");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .si-root {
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

        .si-bg {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse 90% 70% at 15% -5%,  rgba(111,76,255,0.22) 0%, transparent 55%),
            radial-gradient(ellipse 70% 60% at 90% 105%,  rgba(236,72,153,0.16) 0%, transparent 55%),
            radial-gradient(ellipse 50% 45% at 88% 8%,    rgba(56,189,248,0.10) 0%, transparent 50%),
            radial-gradient(ellipse 45% 45% at 5% 90%,    rgba(251,191,36,0.07) 0%, transparent 50%);
        }

        .si-orb {
          position: absolute; border-radius: 50%;
          filter: blur(100px); pointer-events: none;
          animation: orbFloat 14s ease-in-out infinite;
        }
        .si-orb-1 {
          width: 800px; height: 800px;
          background: radial-gradient(circle, rgba(111,76,255,0.14) 0%, transparent 65%);
          top: -320px; left: -250px;
        }
        .si-orb-2 {
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(236,72,153,0.11) 0%, transparent 65%);
          bottom: -250px; right: -200px; animation-delay: -7s;
        }
        .si-orb-3 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 65%);
          top: 25%; right: 20%; animation-delay: -3.5s; animation-duration: 18s;
        }
        @keyframes orbFloat {
          0%,100%{transform:translate(0,0) scale(1);}
          33%     {transform:translate(35px,-45px) scale(1.07);}
          66%     {transform:translate(-25px,30px) scale(0.94);}
        }

        .si-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%);
        }

        /* ── CARD ── */
        .si-card {
          position: relative; z-index: 2;
          width: 100%; max-width: 580px;
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 36px;
          padding: 64px 72px 60px;
          backdrop-filter: blur(48px) saturate(1.9);
          -webkit-backdrop-filter: blur(48px) saturate(1.9);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.055) inset,
            0 80px 160px rgba(0,0,0,0.65),
            0 0 100px rgba(111,76,255,0.07);
          animation: cardIn 0.65s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes cardIn {
          from{opacity:0;transform:translateY(36px) scale(0.96);}
          to  {opacity:1;transform:translateY(0) scale(1);}
        }

        /* card inner gradient tint */
        .si-card::before {
          content: '';
          position: absolute; inset: 0; border-radius: 36px;
          background: linear-gradient(145deg, rgba(111,76,255,0.055) 0%, transparent 45%, rgba(236,72,153,0.03) 100%);
          pointer-events: none;
        }

        /* ── TOP ROW ── */
        .si-topbar {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 56px;
          animation: fadeUp 0.5s 0.04s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-brand { display: flex; align-items: center; gap: 12px; }
        .si-brand-icon {
          width: 44px; height: 44px; border-radius: 14px;
          background: linear-gradient(135deg, #6f4cff, #ec4899);
          display: flex; align-items: center; justify-content: center; font-size: 20px;
          box-shadow: 0 6px 24px rgba(111,76,255,0.55), 0 0 0 1px rgba(255,255,255,0.18) inset;
        }
        .si-brand-name {
          font-size: 18px; font-weight: 800; color: #fff; letter-spacing: -0.03em;
        }
        .si-pill {
          font-size: 11.5px; font-weight: 500;
          color: rgba(255,255,255,0.32);
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50px; padding: 6px 16px;
        }

        /* ── HEADING ── */
        .si-head {
          margin-bottom: 44px;
          animation: fadeUp 0.5s 0.1s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-title {
          font-size: clamp(36px, 4.8vw, 52px);
          font-weight: 900; color: #f8f6ff;
          letter-spacing: -0.055em; line-height: 1.05;
          margin-bottom: 14px;
        }
        .si-title .grad {
          background: linear-gradient(100deg, #a78bfa 20%, #f472b6 80%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .si-sub {
          font-size: 16px; color: rgba(248,246,255,0.36);
          line-height: 1.7; font-weight: 400;
        }

        /* ── ERROR ── */
        .si-err {
          display: flex; align-items: flex-start; gap: 13px;
          background: rgba(255,70,70,0.07);
          border: 1px solid rgba(255,70,70,0.18);
          border-left: 3px solid rgba(255,70,70,0.5);
          border-radius: 16px; padding: 16px 20px;
          margin-bottom: 32px;
          animation: shake 0.38s ease;
        }
        .si-err-ico {
          width: 24px; height: 24px; flex-shrink: 0; border-radius: 50%;
          background: rgba(255,70,70,0.14);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800; color: #ff8080; margin-top: 1px;
        }
        .si-err-txt { font-size: 14.5px; color: #ffaaaa; line-height: 1.55; }
        @keyframes shake {
          0%,100%{transform:translateX(0)} 22%{transform:translateX(-9px)} 62%{transform:translateX(9px)}
        }

        /* ── FIELDS ── */
        .si-fields {
          display: flex; flex-direction: column; gap: 22px;
          margin-bottom: 36px;
          animation: fadeUp 0.5s 0.18s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-flabel {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 10px;
        }
        .si-flabel-txt {
          font-size: 11.5px; font-weight: 700;
          color: rgba(255,255,255,0.38);
          letter-spacing: 2px; text-transform: uppercase;
        }
        .si-flink {
          font-size: 13px; color: #a78bfa; text-decoration: none; font-weight: 500;
          transition: color 0.2s;
        }
        .si-flink:hover { color: #c4b5fd; }

        .si-fwrap {
          display: flex; align-items: center;
          background: rgba(255,255,255,0.045);
          border: 1.5px solid rgba(255,255,255,0.09);
          border-radius: 18px; overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .si-fwrap.on {
          border-color: rgba(167,139,250,0.55);
          background: rgba(111,76,255,0.075);
          box-shadow: 0 0 0 5px rgba(111,76,255,0.11);
        }
        .si-fico {
          width: 60px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; color: rgba(255,255,255,0.22);
          transition: color 0.2s;
        }
        .si-fwrap.on .si-fico { color: #a78bfa; }
        .si-finput {
          flex: 1; border: none; outline: none; background: transparent;
          padding: 19px 16px 19px 0;
          font-family: 'Onest', sans-serif;
          font-size: 16px; color: #f8f6ff; min-width: 0;
        }
        .si-finput::placeholder { color: rgba(255,255,255,0.17); }
        .si-feye {
          width: 58px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: none; border: none; cursor: pointer;
          font-size: 19px; color: rgba(255,255,255,0.22); transition: color 0.2s;
        }
        .si-feye:hover { color: #a78bfa; }

        /* ── OPTIONS ── */
        .si-opts {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 36px; flex-wrap: wrap; gap: 10px;
          animation: fadeUp 0.5s 0.24s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-check {
          display: flex; align-items: center; gap: 9px;
          font-size: 14.5px; color: rgba(255,255,255,0.35);
          cursor: pointer; user-select: none;
        }
        .si-check input { accent-color: #7850ff; width: 17px; height: 17px; cursor: pointer; }

        /* ── BUTTON ── */
        .si-submit {
          width: 100%; padding: 20px;
          border: none; border-radius: 18px;
          background: linear-gradient(135deg, #6f4cff 0%, #a855f7 55%, #ec4899 100%);
          color: #fff;
          font-family: 'Onest', sans-serif;
          font-size: 16px; font-weight: 700; letter-spacing: -0.01em;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
          box-shadow: 0 10px 40px rgba(111,76,255,0.5);
          margin-bottom: 28px;
          position: relative; overflow: hidden;
          animation: fadeUp 0.5s 0.28s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-submit::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.18), transparent 60%);
          border-radius: 18px;
        }
        .si-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 20px 60px rgba(111,76,255,0.65);
          filter: brightness(1.1);
        }
        .si-submit:active:not(:disabled) { transform: translateY(0); }
        .si-submit:disabled { opacity: 0.5; cursor: not-allowed; }

        .si-spin {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,0.25); border-top-color: #fff;
          border-radius: 50%; animation: sp 0.65s linear infinite;
        }
        @keyframes sp { to{transform:rotate(360deg);} }

        /* ── DIVIDER ── */
        .si-div {
          display: flex; align-items: center; gap: 16px; margin-bottom: 22px;
          animation: fadeUp 0.5s 0.32s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-dl { flex: 1; height: 1px; background: rgba(255,255,255,0.08); }
        .si-dt { font-size: 12.5px; color: rgba(255,255,255,0.2); white-space: nowrap; letter-spacing: 0.5px; }

        /* ── SOCIAL ── */
        .si-socials {
          display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
          margin-bottom: 40px;
          animation: fadeUp 0.5s 0.35s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-soc-btn {
          padding: 15px 12px;
          border: 1.5px solid rgba(255,255,255,0.09);
          border-radius: 16px; background: rgba(255,255,255,0.04);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          font-family: 'Onest', sans-serif;
          font-size: 14.5px; font-weight: 500; color: rgba(255,255,255,0.6);
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .si-soc-btn:hover {
          border-color: rgba(255,255,255,0.22);
          background: rgba(255,255,255,0.07);
          transform: translateY(-2px);
          color: rgba(255,255,255,0.85);
        }
        .g-circle {
          width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0;
          background: conic-gradient(#ea4335 90deg,#fbbc04 90deg 180deg,#34a853 180deg 270deg,#4285f4 270deg);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 800; color: #fff;
        }

        /* ── FOOTER ── */
        .si-foot {
          text-align: center; font-size: 15px; color: rgba(255,255,255,0.28);
          animation: fadeUp 0.5s 0.38s cubic-bezier(0.22,1,0.36,1) both;
        }
        .si-foot a { color: #a78bfa; text-decoration: none; font-weight: 700; transition: color 0.2s; }
        .si-foot a:hover { color: #c4b5fd; }

        @keyframes fadeUp {
          from{opacity:0;transform:translateY(18px);}
          to  {opacity:1;transform:translateY(0);}
        }

        @media (max-width: 640px) {
          .si-card { padding: 44px 28px 40px; border-radius: 28px; }
          .si-title { font-size: 32px; }
          .si-topbar { margin-bottom: 40px; }
          .si-head { margin-bottom: 32px; }
          .si-fields { gap: 16px; margin-bottom: 28px; }
          .si-finput { padding: 16px 12px 16px 0; font-size: 15px; }
          .si-submit { padding: 17px; font-size: 15px; }
          .si-socials { grid-template-columns: 1fr; gap: 10px; }
        }
      `}</style>

      <div className="si-root">
        <div className="si-bg" />
        <div className="si-orb si-orb-1" />
        <div className="si-orb si-orb-2" />
        <div className="si-orb si-orb-3" />
        <div className="si-grid" />

        <div className="si-card">
          <div className="si-topbar">
            <div className="si-brand">
              <div className="si-brand-icon">📄</div>
              <span className="si-brand-name">Resumify</span>
            </div>
            <span className="si-pill">Kirish</span>
          </div>

          <div className="si-head">
            <h1 className="si-title">
              Xush kelibsiz,
              <br />
              <span className="grad">qaytib keldingiz</span>
            </h1>
            <p className="si-sub">
              Hisobingizga kirish uchun ma'lumotlaringizni kiriting
            </p>
          </div>

          {error && (
            <div className="si-err">
              <div className="si-err-ico">!</div>
              <p className="si-err-txt">{error}</p>
            </div>
          )}

          <div className="si-fields">
            <div>
              <div className="si-flabel">
                <span className="si-flabel-txt">Email</span>
              </div>
              <div className={`si-fwrap${focused === "email" ? " on" : ""}`}>
                <span className="si-fico">✉</span>
                <input
                  className="si-finput"
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  onKeyDown={(e) => e.key === "Enter" && checkUser()}
                />
              </div>
            </div>

            <div>
              <div className="si-flabel">
                <span className="si-flabel-txt">Parol</span>
                <a href="#" className="si-flink">
                  Parolni unutdingizmi?
                </a>
              </div>
              <div className={`si-fwrap${focused === "password" ? " on" : ""}`}>
                <span className="si-fico">🔒</span>
                <input
                  className="si-finput"
                  type={showPass ? "text" : "password"}
                  placeholder="Parolingizni kiriting"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  onKeyDown={(e) => e.key === "Enter" && checkUser()}
                />
                <button
                  className="si-feye"
                  onClick={() => setShowPass(!showPass)}
                  type="button"
                  tabIndex={-1}
                >
                  {showPass ? "👁" : "🙈"}
                </button>
              </div>
            </div>
          </div>

          <div className="si-opts">
            <label className="si-check">
              <input type="checkbox" />
              Eslab qolish
            </label>
          </div>

          <button className="si-submit" onClick={checkUser} disabled={loading}>
            {loading ? (
              <>
                <div className="si-spin" /> Kirmoqda...
              </>
            ) : (
              "Kirish →"
            )}
          </button>

          <div className="si-div">
            <span className="si-dl" />
            <span className="si-dt">yoki davom eting</span>
            <span className="si-dl" />
          </div>

          <p className="si-foot">
            Akkaunt yo'qmi? <Link to="/signup">Ro'yxatdan o'tish</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignIn;
