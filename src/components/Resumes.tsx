import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Resume {
  id: number;
  name: string;
  jobTitle: string;
  updatedAt: string;
}

const Resumes = () => {
  const navigate = useNavigate();

  // localStorage'dan rezyumalarni o'qish (keyinchalik real data bilan almashtirasiz)
  const [resumes] = useState<Resume[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("resumes") || "[]");
    } catch {
      return [];
    }
  });

  return (
    <>
      <style>{`
        .resumes-page { max-width: 900px; margin: 0 auto; }

        .page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .page-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.6rem, 4vw, 2.2rem);
          font-weight: 700;
          color: var(--text);
        }
        .page-title span { color: var(--gold); }

        .btn-create {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.4rem;
          background: var(--gold);
          color: #0a0a0f;
          font-weight: 600;
          font-size: 0.9rem;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          text-decoration: none;
        }
        .btn-create:hover { background: var(--gold-light); transform: translateY(-1px); }

        /* ── Bo'sh holat ── */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 5rem 2rem;
          border: 1px dashed rgba(201,168,76,0.3);
          border-radius: 18px;
          text-align: center;
        }
        .empty-icon {
          font-size: 3rem;
          opacity: 0.5;
        }
        .empty-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          color: var(--text);
          opacity: 0.7;
        }
        .empty-sub {
          font-size: 0.88rem;
          color: var(--muted);
          max-width: 300px;
        }

        /* ── Rezyume kartochkalari ── */
        .resumes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.25rem;
        }

        .resume-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 1.5rem;
          cursor: pointer;
          transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
          position: relative;
          overflow: hidden;
        }
        .resume-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--gold), var(--gold-light));
          opacity: 0;
          transition: opacity 0.2s;
        }
        .resume-card:hover {
          border-color: rgba(201,168,76,0.4);
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.3);
        }
        .resume-card:hover::before { opacity: 1; }

        .card-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 0.35rem;
        }
        .card-title {
          font-size: 0.82rem;
          color: var(--gold);
          margin-bottom: 1rem;
        }
        .card-date {
          font-size: 0.78rem;
          color: var(--muted);
        }
        .card-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 1.1rem;
        }
        .card-btn {
          flex: 1;
          padding: 0.4rem 0;
          font-size: 0.8rem;
          font-weight: 500;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--muted);
          cursor: pointer;
          transition: all 0.2s;
        }
        .card-btn:hover { color: var(--text); border-color: rgba(255,255,255,0.2); }
        .card-btn.edit:hover { color: var(--gold); border-color: rgba(201,168,76,0.4); }
        .card-btn.delete:hover { color: #ff6b6b; border-color: rgba(255,107,107,0.4); }
      `}</style>

      <div className="resumes-page">
        <div className="page-header">
          <h1 className="page-title">
            Mening <span>Rezyumalarim</span>
          </h1>
          <button className="btn-create" onClick={() => navigate("/create")}>
            + Yangi yaratish
          </button>
        </div>

        {resumes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📄</div>
            <p className="empty-title">Hali rezyume yo'q</p>
            <p className="empty-sub">
              Birinchi professional rezyumengizni yarating — bu atigi bir necha
              daqiqa oladi.
            </p>
            <button className="btn-create" onClick={() => navigate("/create")}>
              Birinchisini yaratish
            </button>
          </div>
        ) : (
          <div className="resumes-grid">
            {resumes.map((r) => (
              <div
                className="resume-card"
                key={r.id}
                onClick={() => navigate(`/create?id=${r.id}`)}
              >
                <div className="card-name">{r.name}</div>
                <div className="card-title">
                  {r.jobTitle || "Lavozim ko'rsatilmagan"}
                </div>
                <div className="card-date">Tahrirlangan: {r.updatedAt}</div>
                <div className="card-actions">
                  <button
                    className="card-btn edit"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/create?id=${r.id}`);
                    }}
                  >
                    Tahrirlash
                  </button>
                  <button
                    className="card-btn delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      alert("O'chirish funksiyasi");
                    }}
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Resumes;
