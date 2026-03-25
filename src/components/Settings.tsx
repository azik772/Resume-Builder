import { useState } from "react";

const Settings = () => {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    currentPassword: "",
    newPassword: "",
  });

  const handleSave = () => {
    // Keyinchalik real API bilan almashtirasiz
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <style>{`
        .settings-page { max-width: 560px; margin: 0 auto; }

        .settings-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.6rem, 4vw, 2.2rem);
          font-weight: 700;
          color: var(--text);
          margin-bottom: 2.5rem;
        }
        .settings-title span { color: var(--gold); }

        .settings-section {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 1.75rem;
          margin-bottom: 1.25rem;
        }

        .section-label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 1.25rem;
        }

        .field {
          margin-bottom: 1rem;
        }
        .field label {
          display: block;
          font-size: 0.83rem;
          color: var(--muted);
          margin-bottom: 0.4rem;
        }
        .field input {
          width: 100%;
          padding: 0.65rem 1rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          font-size: 0.92rem;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s;
        }
        .field input:focus { border-color: rgba(201,168,76,0.5); }
        .field input::placeholder { color: rgba(240,237,232,0.2); }

        .save-btn {
          width: 100%;
          padding: 0.75rem;
          background: var(--gold);
          color: #0a0a0f;
          font-weight: 600;
          font-size: 0.95rem;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          margin-top: 0.5rem;
        }
        .save-btn:hover { background: var(--gold-light); transform: translateY(-1px); }

        .success-msg {
          text-align: center;
          color: #6fcf97;
          font-size: 0.85rem;
          margin-top: 0.75rem;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .success-msg.show { opacity: 1; }

        .danger-zone {
          border-color: rgba(255,107,107,0.25);
        }
        .danger-zone .section-label { color: #ff6b6b; }
        .danger-btn {
          width: 100%;
          padding: 0.7rem;
          background: transparent;
          color: #ff6b6b;
          font-weight: 500;
          font-size: 0.9rem;
          border: 1px solid rgba(255,107,107,0.35);
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .danger-btn:hover {
          background: rgba(255,107,107,0.08);
          border-color: rgba(255,107,107,0.6);
        }
      `}</style>

      <div className="settings-page">
        <h1 className="settings-title">
          <span>Sozlamalar</span>
        </h1>

        {/* Profil */}
        <div className="settings-section">
          <div className="section-label">Profil ma'lumotlari</div>
          <div className="field">
            <label>To'liq ism</label>
            <input
              type="text"
              placeholder="Ism Familiya"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        {/* Parol */}
        <div className="settings-section">
          <div className="section-label">Parolni o'zgartirish</div>
          <div className="field">
            <label>Joriy parol</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.currentPassword}
              onChange={(e) =>
                setForm({ ...form, currentPassword: e.target.value })
              }
            />
          </div>
          <div className="field">
            <label>Yangi parol</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.newPassword}
              onChange={(e) =>
                setForm({ ...form, newPassword: e.target.value })
              }
            />
          </div>
        </div>

        <button className="save-btn" onClick={handleSave}>
          Saqlash
        </button>
        <div className={`success-msg ${saved ? "show" : ""}`}>
          ✓ Muvaffaqiyatli saqlandi
        </div>

        {/* Xavfli zona */}
        <div
          className="settings-section danger-zone"
          style={{ marginTop: "2rem" }}
        >
          <div className="section-label">Xavfli zona</div>
          <button
            className="danger-btn"
            onClick={() =>
              confirm("Hisobni o'chirishni xohlaysizmi?") &&
              alert("O'chirish...")
            }
          >
            Hisobni o'chirish
          </button>
        </div>
      </div>
    </>
  );
};

export default Settings;
