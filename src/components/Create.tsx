import { useState, useEffect } from "react";
import { db } from "../firebase.config";
import { doc, setDoc, getDoc } from "firebase/firestore";
import jsPDF from "jspdf";

interface General {
  fullName: string;
  email: string;
  mobile: string;
  linkedin: string;
  github: string;
  portfolio: string;
  address: string;
  jobTitle: string;
  summary: string;
}
interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}
interface Project {
  id: string;
  name: string;
  deployLink: string;
  repoLink: string;
  description: string;
}
interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  description: string;
}
interface Skill {
  id: string;
  skill: string;
  skillList: string;
}
interface Language {
  id: string;
  language: string;
  level: string;
}
type SectionKey =
  | "general"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "languages";

const uid = () => Math.random().toString(36).slice(2);

const Create = () => {
  const [activeSection, setActiveSection] = useState<SectionKey>("general");
  const [lang, setLang] = useState<"EN" | "RU">("EN");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<"saved" | "error" | null>(null);
  const [loading, setLoading] = useState(true);
  const [pdfLoading, setPdfLoading] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const userId: string =
    currentUser?.uid || currentUser?.id || currentUser?.email || "user";
  const resumeId = "resume_1";

  const [general, setGeneral] = useState<General>({
    fullName: "",
    email: "",
    mobile: "",
    linkedin: "",
    github: "",
    portfolio: "",
    address: "",
    jobTitle: "",
    summary: "",
  });
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [activeExp, setActiveExp] = useState<Experience | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProj, setActiveProj] = useState<Project | null>(null);
  const [educations, setEducations] = useState<Education[]>([]);
  const [activeEdu, setActiveEdu] = useState<Education | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [activeLang, setActiveLang] = useState<Language | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const ref = doc(db, "users", userId, "resume", resumeId);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const d = snap.data();
          if (d.general) setGeneral(d.general);
          if (d.experiences) setExperiences(d.experiences);
          if (d.projects) setProjects(d.projects);
          if (d.educations) setEducations(d.educations);
          if (d.skills) setSkills(d.skills);
          if (d.languages) setLanguages(d.languages);
        }
      } catch (e) {
        console.error("Load error:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [userId]);

  const handleSave = async () => {
    setSaving(true);
    setSaveMsg(null);
    try {
      const ref = doc(db, "users", userId, "resume", resumeId);
      await setDoc(
        ref,
        {
          general,
          experiences,
          projects,
          educations,
          skills,
          languages,
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );
      setSaveMsg("saved");
    } catch (e: any) {
      console.error("Save error:", e?.code, e?.message);
      setSaveMsg("error");
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMsg(null), 3000);
    }
  };
  const handlePdfExport = () => {
    setPdfLoading(true);
    try {
      const pdf = new jsPDF({
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      });

      const pageW = 210;
      const pageH = 297;
      const sideW = 65;
      const mainX = sideW + 10;
      const mainW = pageW - mainX - 10;
      const marginBottom = 15;

      const purple: [number, number, number] = [111, 76, 255];
      const darkPurple: [number, number, number] = [75, 46, 180];
      const white: [number, number, number] = [255, 255, 255];
      const dark: [number, number, number] = [26, 26, 46];
      const gray: [number, number, number] = [120, 120, 135];
      const black: [number, number, number] = [40, 40, 50];
      const lightPurple: [number, number, number] = [130, 100, 255];

      const hasValue = (v?: string | null) =>
        !!v &&
        v.trim() !== "" &&
        v.toLowerCase() !== "no" &&
        v.toLowerCase() !== "none";

      pdf.setFillColor(...purple);
      pdf.rect(0, 0, sideW, pageH, "F");

      pdf.setFillColor(...darkPurple);
      pdf.rect(0, 0, pageW, 52, "F");

      pdf.setFontSize(22);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...white);
      pdf.text(general.fullName || "Full Name", mainX, 18);

      if (hasValue(general.jobTitle)) {
        pdf.setFontSize(11);
        pdf.setFont("helvetica", "bolditalic");
        pdf.setTextColor(210, 195, 255);
        pdf.text(general.jobTitle!, mainX, 28);
      }

      const contactParts = [
        hasValue(general.email) && general.email,
        hasValue(general.mobile) && general.mobile,
        hasValue(general.address) && general.address,
      ].filter(Boolean) as string[];

      if (contactParts.length > 0) {
        pdf.setFontSize(8);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(210, 200, 255);
        pdf.text(contactParts.join("   |   "), mainX, 38);
      }

      const onlineLinks: { label: string; url: string }[] = [];
      if (hasValue(general.linkedin))
        onlineLinks.push({
          label: `LinkedIn: ${general.linkedin}`,
          url: general.linkedin!,
        });
      if (hasValue(general.github))
        onlineLinks.push({
          label: `GitHub: ${general.github}`,
          url: general.github!,
        });
      if (hasValue(general.portfolio))
        onlineLinks.push({
          label: `Portfolio: ${general.portfolio}`,
          url: general.portfolio!,
        });

      if (onlineLinks.length > 0) {
        pdf.setFontSize(7.5);
        pdf.setTextColor(185, 170, 255);
        let lx = mainX;
        onlineLinks.forEach((link, i) => {
          pdf.textWithLink(link.label, lx, 46, { url: link.url });
          lx += pdf.getTextWidth(link.label) + 7;

          if (i < onlineLinks.length - 1) {
            pdf.setTextColor(150, 130, 220);
            pdf.text("|", lx - 4, 46);
            pdf.setTextColor(185, 170, 255);
          }
        });
      }

      let sy = 62;

      const writeSideLabel = (label: string) => {
        if (sy > pageH - 20) return;
        pdf.setFontSize(8);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(215, 200, 255);
        pdf.text(label.toUpperCase(), 5, sy);
        sy += 3;
        pdf.setDrawColor(180, 160, 255);
        pdf.setLineWidth(0.3);
        pdf.line(5, sy, sideW - 5, sy);
        sy += 6;
      };

      if (skills.length > 0) {
        writeSideLabel("Skills");
        skills.forEach((s) => {
          if (!hasValue(s.skill) || sy > pageH - 15) return;
          const tw = Math.min(pdf.getTextWidth(s.skill) + 8, sideW - 10);
          pdf.setFillColor(...lightPurple);
          pdf.roundedRect(5, sy - 4.5, tw, 7, 1.5, 1.5, "F");
          pdf.setFontSize(7.5);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(...white);
          pdf.text(s.skill!, 8, sy);
          sy += 10;
        });
        sy += 3;
      }

      if (languages.length > 0) {
        writeSideLabel("Languages");
        languages.forEach((l) => {
          if (sy > pageH - 15) return;
          pdf.setFontSize(9);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(...white);
          pdf.text(l.language || "", 5, sy);
          sy += 4.5;
          pdf.setFontSize(7.5);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(200, 185, 255);
          pdf.text(l.level || "", 5, sy);
          sy += 8;
        });
      }

      let y = 60;

      const checkPage = (needed = 10) => {
        if (y + needed > pageH - marginBottom) {
          pdf.addPage();
          pdf.setFillColor(...purple);
          pdf.rect(0, 0, sideW, pageH, "F");
          y = 15;
        }
      };

      const writeSection = (title: string) => {
        checkPage(16);
        y += 6;
        pdf.setFontSize(9.5);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...purple);
        pdf.text(title.toUpperCase(), mainX, y);
        y += 3;
        pdf.setDrawColor(...purple);
        pdf.setLineWidth(0.4);
        pdf.line(mainX, y, pageW - 10, y);
        y += 7;
      };

      const writeText = (
        text: string,
        size = 9,
        color: [number, number, number] = black,
        bold = false,
      ) => {
        pdf.setFontSize(size);
        pdf.setFont("helvetica", bold ? "bold" : "normal");
        pdf.setTextColor(...color);
        const lines = pdf.splitTextToSize(text, mainW);
        lines.forEach((line: string) => {
          checkPage(size * 0.4 + 3);
          pdf.text(line, mainX, y);
          y += size * 0.4 + 2;
        });
      };

      if (hasValue(general.summary)) {
        writeSection("Summary");
        writeText(general.summary!, 9, black);
        y += 2;
      }

      if (experiences.length > 0) {
        writeSection("Experience");
        experiences.forEach((e, i) => {
          checkPage(20);

          pdf.setFontSize(10);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(...dark);
          pdf.text(e.company || "", mainX, y);

          const dateStr = [e.startDate, e.endDate].filter(hasValue).join(" — ");
          pdf.setFontSize(8);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(...gray);
          pdf.text(dateStr, pageW - 10, y, { align: "right" });
          y += 6;

          if (hasValue(e.role)) {
            pdf.setFontSize(8.5);
            pdf.setFont("helvetica", "bolditalic");
            pdf.setTextColor(...purple);
            const roleText = e.role!;
            pdf.text(roleText, mainX, y);

            if (hasValue(e.location)) {
              pdf.setFont("helvetica", "normal");
              pdf.setTextColor(...gray);
              pdf.text(
                ` · ${e.location}`,
                mainX + pdf.getTextWidth(roleText),
                y,
              );
            }
            y += 5.5;
          }

          if (hasValue(e.description)) writeText(e.description!, 8.5, black);

          if (i < experiences.length - 1) {
            y += 2;
            pdf.setDrawColor(225, 218, 255);
            pdf.setLineWidth(0.2);
            pdf.line(mainX, y, pageW - 10, y);
            y += 5;
          } else {
            y += 4;
          }
        });
      }

      if (projects.length > 0) {
        writeSection("Projects");
        projects.forEach((p, i) => {
          checkPage(18);

          writeText(p.name || "", 10, dark, true);

          if (hasValue(p.deployLink)) {
            checkPage(6);
            pdf.setFontSize(8.5);
            pdf.setFont("helvetica", "normal");
            pdf.setTextColor(...purple);

            pdf.text("Deploy: ", mainX, y);
            const labelW = pdf.getTextWidth("Deploy: ");
            pdf.textWithLink(p.deployLink!, mainX + labelW, y, {
              url: p.deployLink!,
            });
            y += 5.5;
          }

          if (hasValue(p.repoLink)) {
            checkPage(6);
            pdf.setFontSize(8.5);
            pdf.setFont("helvetica", "normal");
            pdf.setTextColor(...gray);
            pdf.text("Repo:   ", mainX, y);
            const labelW = pdf.getTextWidth("Repo:   ");
            pdf.textWithLink(p.repoLink!, mainX + labelW, y, {
              url: p.repoLink!,
            });
            y += 5.5;
          }

          if (hasValue(p.description)) writeText(p.description!, 8.5, black);

          if (i < projects.length - 1) {
            y += 2;
            pdf.setDrawColor(225, 218, 255);
            pdf.setLineWidth(0.2);
            pdf.line(mainX, y, pageW - 10, y);
            y += 5;
          } else {
            y += 4;
          }
        });
      }

      if (educations.length > 0) {
        writeSection("Education");
        educations.forEach((e, i) => {
          checkPage(18);

          pdf.setFontSize(10);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(...dark);
          pdf.text(e.institution || "", mainX, y);

          const dateStr = [e.startDate, e.endDate].filter(hasValue).join(" — ");
          pdf.setFontSize(8);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(...gray);
          pdf.text(dateStr, pageW - 10, y, { align: "right" });
          y += 6;

          const degreeText = [e.degree, e.fieldOfStudy]
            .filter(hasValue)
            .join(" · ");
          if (degreeText) {
            pdf.setFontSize(8.5);
            pdf.setFont("helvetica", "bolditalic");
            pdf.setTextColor(...purple);
            pdf.text(degreeText, mainX, y);
            y += 5.5;
          }

          if (hasValue(e.description)) writeText(e.description!, 8.5, black);
          y += i < educations.length - 1 ? 5 : 3;
        });
      }

      pdf.save(`${general.fullName || "resume"}.pdf`);
    } catch (err: any) {
      console.error("PDF error:", err);
      alert("PDF xatolik: " + err?.message);
    } finally {
      setPdfLoading(false);
    }
  };

  const newExp = (): Experience => ({
    id: uid(),
    company: "",
    role: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  const newProj = (): Project => ({
    id: uid(),
    name: "",
    deployLink: "",
    repoLink: "",
    description: "",
  });
  const newEdu = (): Education => ({
    id: uid(),
    institution: "",
    degree: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  const newSkill = (): Skill => ({ id: uid(), skill: "", skillList: "" });
  const newLang = (): Language => ({
    id: uid(),
    language: "",
    level: "Beginner",
  });

  const saveExp = () => {
    if (!activeExp) return;
    setExperiences((p) =>
      p.find((e) => e.id === activeExp.id)
        ? p.map((e) => (e.id === activeExp.id ? activeExp : e))
        : [...p, activeExp],
    );
    setActiveExp(null);
  };
  const saveProj = () => {
    if (!activeProj) return;
    setProjects((p) =>
      p.find((e) => e.id === activeProj.id)
        ? p.map((e) => (e.id === activeProj.id ? activeProj : e))
        : [...p, activeProj],
    );
    setActiveProj(null);
  };
  const saveEdu = () => {
    if (!activeEdu) return;
    setEducations((p) =>
      p.find((e) => e.id === activeEdu.id)
        ? p.map((e) => (e.id === activeEdu.id ? activeEdu : e))
        : [...p, activeEdu],
    );
    setActiveEdu(null);
  };
  const saveSkillItem = () => {
    if (!activeSkill) return;
    setSkills((p) =>
      p.find((e) => e.id === activeSkill.id)
        ? p.map((e) => (e.id === activeSkill.id ? activeSkill : e))
        : [...p, activeSkill],
    );
    setActiveSkill(null);
  };
  const saveLangItem = () => {
    if (!activeLang) return;
    setLanguages((p) =>
      p.find((e) => e.id === activeLang.id)
        ? p.map((e) => (e.id === activeLang.id ? activeLang : e))
        : [...p, activeLang],
    );
    setActiveLang(null);
  };

  const deleteExp = (id: string) => {
    setExperiences((p) => p.filter((e) => e.id !== id));
    if (activeExp?.id === id) setActiveExp(null);
  };
  const deleteProj = (id: string) => {
    setProjects((p) => p.filter((e) => e.id !== id));
    if (activeProj?.id === id) setActiveProj(null);
  };
  const deleteEdu = (id: string) => {
    setEducations((p) => p.filter((e) => e.id !== id));
    if (activeEdu?.id === id) setActiveEdu(null);
  };
  const deleteSkill = (id: string) => {
    setSkills((p) => p.filter((e) => e.id !== id));
    if (activeSkill?.id === id) setActiveSkill(null);
  };
  const deleteLang = (id: string) => {
    setLanguages((p) => p.filter((e) => e.id !== id));
    if (activeLang?.id === id) setActiveLang(null);
  };

  const navItems: {
    key: SectionKey;
    ico: string;
    label: string;
    count?: number;
  }[] = [
    { key: "general", ico: "👤", label: "General" },
    {
      key: "experience",
      ico: "💼",
      label: "Experience",
      count: experiences.length,
    },
    { key: "projects", ico: "🚀", label: "Projects", count: projects.length },
    {
      key: "education",
      ico: "🎓",
      label: "Education",
      count: educations.length,
    },
    { key: "skills", ico: "⚡", label: "Skills", count: skills.length },
    {
      key: "languages",
      ico: "🌐",
      label: "Languages",
      count: languages.length,
    },
  ];

  if (loading)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#09090f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Onest,sans-serif",
          color: "#e8e6f0",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, marginBottom: 14 }}>⏳</div>
          <div style={{ fontSize: 14, color: "rgba(232,230,240,0.4)" }}>
            Ma'lumotlar yuklanmoqda...
          </div>
        </div>
      </div>
    );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg:#09090f; --bg2:#0f0f18; --border:rgba(255,255,255,0.07); --border2:rgba(255,255,255,0.11);
          --accent:#6f4cff; --accent2:#14b8a6; --text:#e8e6f0;
          --muted:rgba(232,230,240,0.4); --muted2:rgba(232,230,240,0.16);
        }
        html,body { background:var(--bg); min-height:100vh; font-family:'Onest',sans-serif; color:var(--text); }
        .cr-root { min-height:100vh; display:flex; flex-direction:column; background:var(--bg); }
        .cr-topbar { height:60px; display:flex; align-items:center; justify-content:space-between; padding:0 28px; border-bottom:1px solid var(--border); background:rgba(9,9,15,0.9); backdrop-filter:blur(16px); position:sticky; top:0; z-index:50; flex-shrink:0; }
        .cr-topbar-left { display:flex; align-items:center; gap:14px; }
        .cr-back { width:36px; height:36px; border-radius:10px; border:1px solid var(--border); background:rgba(255,255,255,0.04); color:var(--muted); font-size:16px; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.16s; text-decoration:none; }
        .cr-back:hover { background:rgba(255,255,255,0.08); color:var(--text); }
        .cr-title { font-size:15px; font-weight:800; letter-spacing:-0.03em; }
        .cr-topbar-right { display:flex; align-items:center; gap:10px; }
        .cr-lang-toggle { display:flex; border:1px solid var(--border); border-radius:10px; overflow:hidden; }
        .cr-lang-btn { padding:6px 14px; font-family:'Onest',sans-serif; font-size:12px; font-weight:700; border:none; cursor:pointer; transition:all 0.16s; letter-spacing:0.04em; }
        .cr-lang-btn.off { background:transparent; color:var(--muted); }
        .cr-lang-btn.on  { background:rgba(111,76,255,0.18); color:#a78bfa; }
        .cr-topbar-btns { display:flex; gap:8px; }
        .cr-pdf-btn { padding:8px 16px; border-radius:10px; border:1px solid rgba(20,184,166,0.3); background:rgba(20,184,166,0.08); color:#14b8a6; font-family:'Onest',sans-serif; font-size:13px; font-weight:700; cursor:pointer; transition:all 0.2s; display:flex; align-items:center; gap:6px; }
        .cr-pdf-btn:hover { background:rgba(20,184,166,0.16); transform:translateY(-1px); }
        .cr-pdf-btn:disabled { opacity:0.6; cursor:not-allowed; transform:none; }
        .cr-save-btn { padding:8px 20px; border-radius:10px; border:none; background:linear-gradient(135deg,var(--accent),#a855f7); color:#fff; font-family:'Onest',sans-serif; font-size:13px; font-weight:700; cursor:pointer; transition:filter 0.2s,transform 0.2s; box-shadow:0 4px 16px rgba(111,76,255,0.35); display:flex; align-items:center; gap:6px; }
        .cr-save-btn:hover { filter:brightness(1.1); transform:translateY(-1px); }
        .cr-save-btn:disabled { opacity:0.6; cursor:not-allowed; transform:none; }
        .cr-save-toast { position:fixed; bottom:24px; left:50%; transform:translateX(-50%); padding:10px 22px; border-radius:50px; font-size:13px; font-weight:700; z-index:999; animation:toastIn 0.3s cubic-bezier(0.22,1,0.36,1) both; }
        .cr-save-toast.saved { background:rgba(52,211,153,0.15); border:1px solid rgba(52,211,153,0.3); color:#34d399; }
        .cr-save-toast.error { background:rgba(255,80,80,0.15); border:1px solid rgba(255,80,80,0.3); color:#ff9090; }
        @keyframes toastIn { from{opacity:0;transform:translate(-50%,12px)} to{opacity:1;transform:translate(-50%,0)} }
        .cr-body { flex:1; display:flex; overflow:hidden; }
        @media(max-width:768px) { .cr-body { flex-direction:column; overflow:visible; } }
        .cr-nav { width:220px; flex-shrink:0; border-right:1px solid var(--border); padding:20px 14px; display:flex; flex-direction:column; gap:4px; overflow-y:auto; height:calc(100vh - 60px); position:sticky; top:60px; }
        @media(max-width:1024px) { .cr-nav { width:180px; } }
        @media(max-width:768px) { .cr-nav { width:100%; height:auto; flex-direction:row; flex-wrap:nowrap; overflow-x:auto; padding:10px 14px; position:sticky; top:60px; background:var(--bg); border-bottom:1px solid var(--border); border-right:none; gap:6px; z-index:40; } }
        .cr-nav-item { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:11px; font-size:13.5px; font-weight:600; color:var(--muted); cursor:pointer; border:none; background:none; width:100%; text-align:left; transition:background 0.16s,color 0.16s; white-space:nowrap; flex-shrink:0; }
        .cr-nav-item:hover { background:rgba(255,255,255,0.05); color:var(--text); }
        .cr-nav-item.active { background:rgba(111,76,255,0.14); color:#a78bfa; }
        .cr-nav-ico { font-size:16px; flex-shrink:0; }
        .cr-nav-badge { margin-left:auto; font-size:10px; font-weight:700; min-width:20px; text-align:center; background:rgba(111,76,255,0.18); color:#a78bfa; border-radius:50px; padding:2px 7px; }
        .cr-content { flex:1; overflow-y:auto; padding:32px 36px; display:flex; gap:28px; align-items:flex-start; }
        @media(max-width:1100px) { .cr-content { padding:24px; } }
        @media(max-width:768px) { .cr-content { padding:20px 16px; flex-direction:column; } }
        .cr-form-col { flex:1; min-width:0; display:flex; flex-direction:column; gap:24px; }
        .cr-panel-col { width:360px; flex-shrink:0; }
        @media(max-width:1100px) { .cr-panel-col { width:320px; } }
        @media(max-width:768px) { .cr-panel-col { width:100%; } }
        .cr-sec-hd { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
        .cr-sec-title { font-size:20px; font-weight:900; letter-spacing:-0.04em; display:flex; align-items:center; gap:10px; }
        .cr-sec-ico { width:38px; height:38px; border-radius:11px; background:rgba(111,76,255,0.14); display:flex; align-items:center; justify-content:center; font-size:17px; }
        .cr-card { background:var(--bg2); border:1px solid var(--border); border-radius:18px; padding:26px; }
        .cr-field { display:flex; flex-direction:column; gap:6px; }
        .cr-label { font-size:11.5px; font-weight:700; color:var(--muted); letter-spacing:0.04em; text-transform:uppercase; }
        .cr-input,.cr-textarea,.cr-select { width:100%; padding:11px 14px; border-radius:10px; border:1px solid var(--border); background:rgba(255,255,255,0.04); color:var(--text); font-family:'Onest',sans-serif; font-size:14px; outline:none; transition:border-color 0.2s,background 0.2s; appearance:none; -webkit-appearance:none; }
        .cr-input::placeholder,.cr-textarea::placeholder { color:var(--muted2); }
        .cr-input:focus,.cr-textarea:focus,.cr-select:focus { border-color:rgba(111,76,255,0.45); background:rgba(111,76,255,0.05); }
        .cr-textarea { min-height:110px; resize:vertical; line-height:1.6; }
        .cr-select { cursor:pointer; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(232,230,240,0.4)' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 14px center; padding-right:36px; }
        .cr-select option { background:#1a1a2e; color:var(--text); }
        .cr-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        @media(max-width:560px) { .cr-row { grid-template-columns:1fr; } }
        .cr-items { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px; }
        .cr-item-chip { display:flex; align-items:center; gap:8px; padding:8px 14px; border-radius:50px; background:rgba(111,76,255,0.1); border:1px solid rgba(111,76,255,0.2); font-size:13px; font-weight:600; color:#a78bfa; cursor:pointer; transition:all 0.16s; }
        .cr-item-chip:hover,.cr-item-chip.active { background:rgba(111,76,255,0.22); border-color:rgba(111,76,255,0.4); }
        .cr-item-del { width:16px; height:16px; border-radius:50%; background:rgba(255,80,80,0.15); color:rgba(255,100,100,0.7); font-size:10px; display:flex; align-items:center; justify-content:center; border:none; cursor:pointer; padding:0; line-height:1; transition:background 0.16s; }
        .cr-item-del:hover { background:rgba(255,80,80,0.35); color:#ff9090; }
        .cr-add-btn { display:flex; align-items:center; gap:8px; padding:9px 16px; border-radius:50px; border:1.5px dashed rgba(111,76,255,0.3); background:rgba(111,76,255,0.05); color:#a78bfa; font-family:'Onest',sans-serif; font-size:13px; font-weight:600; cursor:pointer; transition:all 0.16s; }
        .cr-add-btn:hover { background:rgba(111,76,255,0.12); border-color:rgba(111,76,255,0.5); }
        .cr-field-save { padding:11px 24px; border-radius:11px; border:none; background:linear-gradient(135deg,var(--accent),#a855f7); color:#fff; font-family:'Onest',sans-serif; font-size:14px; font-weight:700; cursor:pointer; transition:filter 0.2s,transform 0.2s; box-shadow:0 4px 16px rgba(111,76,255,0.3); width:100%; margin-top:6px; }
        .cr-field-save:hover { filter:brightness(1.1); transform:translateY(-1px); }
        .cr-cancel-btn { padding:11px 24px; border-radius:11px; border:1px solid var(--border); background:rgba(255,255,255,0.04); color:var(--muted); font-family:'Onest',sans-serif; font-size:14px; font-weight:600; cursor:pointer; transition:all 0.16s; width:100%; margin-top:6px; }
        .cr-cancel-btn:hover { background:rgba(255,255,255,0.08); color:var(--text); }
        .cr-btns-row { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:10px; }
        .cr-empty { padding:32px; text-align:center; color:var(--muted); border:1.5px dashed var(--border); border-radius:14px; }
        .cr-empty-ico { font-size:32px; margin-bottom:10px; }
        .cr-empty-txt { font-size:13px; font-weight:500; }
        .cr-panel { background:var(--bg2); border:1px solid var(--border2); border-radius:20px; padding:26px; animation:slideIn 0.22s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes slideIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .cr-panel-title { font-size:15px; font-weight:800; letter-spacing:-0.03em; margin-bottom:20px; padding-bottom:14px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:9px; }
        .cr-panel-title-dot { width:8px; height:8px; border-radius:50%; background:var(--accent); flex-shrink:0; }
        .cr-glow { position:fixed; pointer-events:none; border-radius:50%; filter:blur(120px); z-index:0; animation:glowF 16s ease-in-out infinite; }
        .cr-glow-1 { width:500px; height:500px; background:radial-gradient(circle,rgba(111,76,255,0.07),transparent 65%); top:-100px; right:0; }
        .cr-glow-2 { width:400px; height:400px; background:radial-gradient(circle,rgba(20,184,166,0.06),transparent 65%); bottom:0; left:200px; animation-delay:-8s; }
        @keyframes glowF { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-24px)} }
        .cr-content > * { position:relative; z-index:1; }
      `}</style>

      {saveMsg && (
        <div className={`cr-save-toast ${saveMsg}`}>
          {saveMsg === "saved"
            ? "✅ Muvaffaqiyatli saqlandi!"
            : "❌ Xatolik yuz berdi"}
        </div>
      )}

      <div className="cr-root">
        <div className="cr-glow cr-glow-1" />
        <div className="cr-glow cr-glow-2" />

        <header className="cr-topbar">
          <div className="cr-topbar-left">
            <a className="cr-back" href="/">
              ←
            </a>
            <span className="cr-title">Resume Builder</span>
          </div>
          <div className="cr-topbar-right">
            <div className="cr-lang-toggle">
              {(["EN", "RU"] as const).map((l) => (
                <button
                  key={l}
                  className={`cr-lang-btn ${lang === l ? "on" : "off"}`}
                  onClick={() => setLang(l)}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="cr-topbar-btns">
              <button
                className="cr-pdf-btn"
                onClick={handlePdfExport}
                disabled={pdfLoading}
              >
                {pdfLoading ? "⏳ ..." : "⬇ PDF"}
              </button>
              <button
                className="cr-save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "⏳ Saqlanmoqda..." : "💾 Saqlash"}
              </button>
            </div>
          </div>
        </header>

        <div className="cr-body">
          <nav className="cr-nav">
            {navItems.map((n) => (
              <button
                key={n.key}
                className={`cr-nav-item${activeSection === n.key ? " active" : ""}`}
                onClick={() => setActiveSection(n.key)}
              >
                <span className="cr-nav-ico">{n.ico}</span>
                {n.label}
                {n.count !== undefined && n.count > 0 && (
                  <span className="cr-nav-badge">{n.count}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="cr-content">
            {activeSection === "general" && (
              <div className="cr-form-col">
                <div className="cr-sec-hd">
                  <div className="cr-sec-title">
                    <div className="cr-sec-ico">👤</div>General Info
                  </div>
                </div>
                <div
                  className="cr-card"
                  style={{ display: "flex", flexDirection: "column", gap: 18 }}
                >
                  <div className="cr-row">
                    <div className="cr-field">
                      <label className="cr-label">Full Name</label>
                      <input
                        className="cr-input"
                        placeholder="Full Name"
                        value={general.fullName}
                        onChange={(e) =>
                          setGeneral((p) => ({
                            ...p,
                            fullName: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="cr-field">
                      <label className="cr-label">Email Address</label>
                      <input
                        className="cr-input"
                        placeholder="email address"
                        value={general.email}
                        onChange={(e) =>
                          setGeneral((p) => ({ ...p, email: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                  <div className="cr-row">
                    <div className="cr-field">
                      <label className="cr-label">Mobile Number</label>
                      <input
                        className="cr-input"
                        placeholder="Mobile number"
                        value={general.mobile}
                        onChange={(e) =>
                          setGeneral((p) => ({ ...p, mobile: e.target.value }))
                        }
                      />
                    </div>
                    <div className="cr-field">
                      <label className="cr-label">LinkedIn</label>
                      <input
                        className="cr-input"
                        placeholder="linkedin.com/in/..."
                        value={general.linkedin}
                        onChange={(e) =>
                          setGeneral((p) => ({
                            ...p,
                            linkedin: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="cr-row">
                    <div className="cr-field">
                      <label className="cr-label">GitHub</label>
                      <input
                        className="cr-input"
                        placeholder="github.com/..."
                        value={general.github}
                        onChange={(e) =>
                          setGeneral((p) => ({ ...p, github: e.target.value }))
                        }
                      />
                    </div>
                    <div className="cr-field">
                      <label className="cr-label">Portfolio</label>
                      <input
                        className="cr-input"
                        placeholder="portfolio link"
                        value={general.portfolio}
                        onChange={(e) =>
                          setGeneral((p) => ({
                            ...p,
                            portfolio: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="cr-row">
                    <div className="cr-field">
                      <label className="cr-label">Address</label>
                      <input
                        className="cr-input"
                        placeholder="Address"
                        value={general.address}
                        onChange={(e) =>
                          setGeneral((p) => ({ ...p, address: e.target.value }))
                        }
                      />
                    </div>
                    <div className="cr-field">
                      <label className="cr-label">Job Title</label>
                      <input
                        className="cr-input"
                        placeholder="Job Title"
                        value={general.jobTitle}
                        onChange={(e) =>
                          setGeneral((p) => ({
                            ...p,
                            jobTitle: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="cr-field">
                    <label className="cr-label">Summary</label>
                    <textarea
                      className="cr-textarea"
                      placeholder="Write a short summary..."
                      value={general.summary}
                      onChange={(e) =>
                        setGeneral((p) => ({ ...p, summary: e.target.value }))
                      }
                    />
                  </div>
                  <button
                    className="cr-field-save"
                    onClick={() => setActiveSection("experience")}
                  >
                    Save & Continue →
                  </button>
                </div>
              </div>
            )}

            {activeSection === "experience" && (
              <>
                <div className="cr-form-col">
                  <div className="cr-sec-hd">
                    <div className="cr-sec-title">
                      <div className="cr-sec-ico">💼</div>Experience
                    </div>
                    <button
                      className="cr-add-btn"
                      onClick={() => setActiveExp(newExp())}
                    >
                      + Add New Item
                    </button>
                  </div>
                  {experiences.length === 0 && !activeExp ? (
                    <div className="cr-empty">
                      <div className="cr-empty-ico">💼</div>
                      <div className="cr-empty-txt">
                        No experience added yet.
                      </div>
                    </div>
                  ) : (
                    <div className="cr-items">
                      {experiences.map((e) => (
                        <div
                          key={e.id}
                          className={`cr-item-chip${activeExp?.id === e.id ? " active" : ""}`}
                          onClick={() => setActiveExp({ ...e })}
                        >
                          {e.company || "Company"} — {e.role || "Role"}
                          <button
                            className="cr-item-del"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              deleteExp(e.id);
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {activeExp && (
                  <div className="cr-panel-col">
                    <div className="cr-panel">
                      <div className="cr-panel-title">
                        <span className="cr-panel-title-dot" />
                        {activeExp.company || "New Experience"}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                        }}
                      >
                        <div className="cr-row">
                          <div className="cr-field">
                            <label className="cr-label">Company</label>
                            <input
                              className="cr-input"
                              placeholder="Google"
                              value={activeExp.company}
                              onChange={(e) =>
                                setActiveExp(
                                  (p) => p && { ...p, company: e.target.value },
                                )
                              }
                            />
                          </div>
                          <div className="cr-field">
                            <label className="cr-label">Role</label>
                            <input
                              className="cr-input"
                              placeholder="Frontend Dev"
                              value={activeExp.role}
                              onChange={(e) =>
                                setActiveExp(
                                  (p) => p && { ...p, role: e.target.value },
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="cr-field">
                          <label className="cr-label">Location</label>
                          <input
                            className="cr-input"
                            placeholder="Tashkent"
                            value={activeExp.location}
                            onChange={(e) =>
                              setActiveExp(
                                (p) => p && { ...p, location: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-row">
                          <div className="cr-field">
                            <label className="cr-label">Start Date</label>
                            <input
                              className="cr-input"
                              type="month"
                              value={activeExp.startDate}
                              onChange={(e) =>
                                setActiveExp(
                                  (p) =>
                                    p && { ...p, startDate: e.target.value },
                                )
                              }
                            />
                          </div>
                          <div className="cr-field">
                            <label className="cr-label">End Date</label>
                            <input
                              className="cr-input"
                              type="month"
                              value={activeExp.endDate}
                              onChange={(e) =>
                                setActiveExp(
                                  (p) => p && { ...p, endDate: e.target.value },
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="cr-field">
                          <label className="cr-label">Description</label>
                          <textarea
                            className="cr-textarea"
                            placeholder="Your responsibilities..."
                            value={activeExp.description}
                            onChange={(e) =>
                              setActiveExp(
                                (p) =>
                                  p && { ...p, description: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-btns-row">
                          <button
                            className="cr-cancel-btn"
                            onClick={() => setActiveExp(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="cr-field-save"
                            style={{ margin: 0 }}
                            onClick={saveExp}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeSection === "projects" && (
              <>
                <div className="cr-form-col">
                  <div className="cr-sec-hd">
                    <div className="cr-sec-title">
                      <div className="cr-sec-ico">🚀</div>Projects
                    </div>
                    <button
                      className="cr-add-btn"
                      onClick={() => setActiveProj(newProj())}
                    >
                      + Add New Item
                    </button>
                  </div>
                  {projects.length === 0 && !activeProj ? (
                    <div className="cr-empty">
                      <div className="cr-empty-ico">🚀</div>
                      <div className="cr-empty-txt">No projects added yet.</div>
                    </div>
                  ) : (
                    <div className="cr-items">
                      {projects.map((p) => (
                        <div
                          key={p.id}
                          className={`cr-item-chip${activeProj?.id === p.id ? " active" : ""}`}
                          onClick={() => setActiveProj({ ...p })}
                        >
                          {p.name || "Project"}
                          <button
                            className="cr-item-del"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              deleteProj(p.id);
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {activeProj && (
                  <div className="cr-panel-col">
                    <div className="cr-panel">
                      <div className="cr-panel-title">
                        <span className="cr-panel-title-dot" />
                        {activeProj.name || "New Project"}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                        }}
                      >
                        <div className="cr-field">
                          <label className="cr-label">Project Name</label>
                          <input
                            className="cr-input"
                            placeholder="My App"
                            value={activeProj.name}
                            onChange={(e) =>
                              setActiveProj(
                                (p) => p && { ...p, name: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-row">
                          <div className="cr-field">
                            <label className="cr-label">Deploy Link</label>
                            <input
                              className="cr-input"
                              placeholder="https://..."
                              value={activeProj.deployLink}
                              onChange={(e) =>
                                setActiveProj(
                                  (p) =>
                                    p && { ...p, deployLink: e.target.value },
                                )
                              }
                            />
                          </div>
                          <div className="cr-field">
                            <label className="cr-label">Repo Link</label>
                            <input
                              className="cr-input"
                              placeholder="github.com/..."
                              value={activeProj.repoLink}
                              onChange={(e) =>
                                setActiveProj(
                                  (p) =>
                                    p && { ...p, repoLink: e.target.value },
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="cr-field">
                          <label className="cr-label">Description</label>
                          <textarea
                            className="cr-textarea"
                            placeholder="Describe your project..."
                            value={activeProj.description}
                            onChange={(e) =>
                              setActiveProj(
                                (p) =>
                                  p && { ...p, description: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-btns-row">
                          <button
                            className="cr-cancel-btn"
                            onClick={() => setActiveProj(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="cr-field-save"
                            style={{ margin: 0 }}
                            onClick={saveProj}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeSection === "education" && (
              <>
                <div className="cr-form-col">
                  <div className="cr-sec-hd">
                    <div className="cr-sec-title">
                      <div className="cr-sec-ico">🎓</div>Education
                    </div>
                    <button
                      className="cr-add-btn"
                      onClick={() => setActiveEdu(newEdu())}
                    >
                      + Add New Item
                    </button>
                  </div>
                  {educations.length === 0 && !activeEdu ? (
                    <div className="cr-empty">
                      <div className="cr-empty-ico">🎓</div>
                      <div className="cr-empty-txt">
                        No education added yet.
                      </div>
                    </div>
                  ) : (
                    <div className="cr-items">
                      {educations.map((e) => (
                        <div
                          key={e.id}
                          className={`cr-item-chip${activeEdu?.id === e.id ? " active" : ""}`}
                          onClick={() => setActiveEdu({ ...e })}
                        >
                          {e.institution || "Institution"}
                          <button
                            className="cr-item-del"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              deleteEdu(e.id);
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {activeEdu && (
                  <div className="cr-panel-col">
                    <div className="cr-panel">
                      <div className="cr-panel-title">
                        <span className="cr-panel-title-dot" />
                        {activeEdu.institution || "New Education"}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                        }}
                      >
                        <div className="cr-field">
                          <label className="cr-label">Institution</label>
                          <input
                            className="cr-input"
                            placeholder="MIT"
                            value={activeEdu.institution}
                            onChange={(e) =>
                              setActiveEdu(
                                (p) =>
                                  p && { ...p, institution: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-row">
                          <div className="cr-field">
                            <label className="cr-label">Degree</label>
                            <input
                              className="cr-input"
                              placeholder="Bachelor's"
                              value={activeEdu.degree}
                              onChange={(e) =>
                                setActiveEdu(
                                  (p) => p && { ...p, degree: e.target.value },
                                )
                              }
                            />
                          </div>
                          <div className="cr-field">
                            <label className="cr-label">Field of Study</label>
                            <input
                              className="cr-input"
                              placeholder="Computer Science"
                              value={activeEdu.fieldOfStudy}
                              onChange={(e) =>
                                setActiveEdu(
                                  (p) =>
                                    p && { ...p, fieldOfStudy: e.target.value },
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="cr-row">
                          <div className="cr-field">
                            <label className="cr-label">Start Date</label>
                            <input
                              className="cr-input"
                              type="month"
                              value={activeEdu.startDate}
                              onChange={(e) =>
                                setActiveEdu(
                                  (p) =>
                                    p && { ...p, startDate: e.target.value },
                                )
                              }
                            />
                          </div>
                          <div className="cr-field">
                            <label className="cr-label">End Date</label>
                            <input
                              className="cr-input"
                              type="month"
                              value={activeEdu.endDate}
                              onChange={(e) =>
                                setActiveEdu(
                                  (p) => p && { ...p, endDate: e.target.value },
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="cr-field">
                          <label className="cr-label">Description</label>
                          <textarea
                            className="cr-textarea"
                            placeholder="Achievements..."
                            value={activeEdu.description}
                            onChange={(e) =>
                              setActiveEdu(
                                (p) =>
                                  p && { ...p, description: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-btns-row">
                          <button
                            className="cr-cancel-btn"
                            onClick={() => setActiveEdu(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="cr-field-save"
                            style={{ margin: 0 }}
                            onClick={saveEdu}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeSection === "skills" && (
              <>
                <div className="cr-form-col">
                  <div className="cr-sec-hd">
                    <div className="cr-sec-title">
                      <div className="cr-sec-ico">⚡</div>Skills
                    </div>
                    <button
                      className="cr-add-btn"
                      onClick={() => setActiveSkill(newSkill())}
                    >
                      + Add New Item
                    </button>
                  </div>
                  {skills.length === 0 && !activeSkill ? (
                    <div className="cr-empty">
                      <div className="cr-empty-ico">⚡</div>
                      <div className="cr-empty-txt">No skills added yet.</div>
                    </div>
                  ) : (
                    <div className="cr-items">
                      {skills.map((s) => (
                        <div
                          key={s.id}
                          className={`cr-item-chip${activeSkill?.id === s.id ? " active" : ""}`}
                          onClick={() => setActiveSkill({ ...s })}
                        >
                          {s.skill || "Skill"}
                          <button
                            className="cr-item-del"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              deleteSkill(s.id);
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {activeSkill && (
                  <div className="cr-panel-col">
                    <div className="cr-panel">
                      <div className="cr-panel-title">
                        <span className="cr-panel-title-dot" />
                        {activeSkill.skill || "New Skill"}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                        }}
                      >
                        <div className="cr-field">
                          <label className="cr-label">Skill</label>
                          <input
                            className="cr-input"
                            placeholder="e.g. React.js"
                            value={activeSkill.skill}
                            onChange={(e) =>
                              setActiveSkill(
                                (p) => p && { ...p, skill: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-field">
                          <label className="cr-label">Skill List</label>
                          <input
                            className="cr-input"
                            placeholder="e.g. Frontend, JavaScript"
                            value={activeSkill.skillList}
                            onChange={(e) =>
                              setActiveSkill(
                                (p) => p && { ...p, skillList: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-btns-row">
                          <button
                            className="cr-cancel-btn"
                            onClick={() => setActiveSkill(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="cr-field-save"
                            style={{ margin: 0 }}
                            onClick={saveSkillItem}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeSection === "languages" && (
              <>
                <div className="cr-form-col">
                  <div className="cr-sec-hd">
                    <div className="cr-sec-title">
                      <div className="cr-sec-ico">🌐</div>Languages
                    </div>
                    <button
                      className="cr-add-btn"
                      onClick={() => setActiveLang(newLang())}
                    >
                      + Add New Item
                    </button>
                  </div>
                  {languages.length === 0 && !activeLang ? (
                    <div className="cr-empty">
                      <div className="cr-empty-ico">🌐</div>
                      <div className="cr-empty-txt">
                        No languages added yet.
                      </div>
                    </div>
                  ) : (
                    <div className="cr-items">
                      {languages.map((l) => (
                        <div
                          key={l.id}
                          className={`cr-item-chip${activeLang?.id === l.id ? " active" : ""}`}
                          onClick={() => setActiveLang({ ...l })}
                        >
                          {l.language || "Language"} — {l.level}
                          <button
                            className="cr-item-del"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              deleteLang(l.id);
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {activeLang && (
                  <div className="cr-panel-col">
                    <div className="cr-panel">
                      <div className="cr-panel-title">
                        <span className="cr-panel-title-dot" />
                        {activeLang.language || "New Language"}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                        }}
                      >
                        <div className="cr-field">
                          <label className="cr-label">Language</label>
                          <input
                            className="cr-input"
                            placeholder="e.g. English"
                            value={activeLang.language}
                            onChange={(e) =>
                              setActiveLang(
                                (p) => p && { ...p, language: e.target.value },
                              )
                            }
                          />
                        </div>
                        <div className="cr-field">
                          <label className="cr-label">Level</label>
                          <select
                            className="cr-select"
                            value={activeLang.level}
                            onChange={(e) =>
                              setActiveLang(
                                (p) => p && { ...p, level: e.target.value },
                              )
                            }
                          >
                            {[
                              "Beginner",
                              "Elementary",
                              "Intermediate",
                              "Upper-Intermediate",
                              "Advanced",
                              "Native",
                            ].map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="cr-btns-row">
                          <button
                            className="cr-cancel-btn"
                            onClick={() => setActiveLang(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="cr-field-save"
                            style={{ margin: 0 }}
                            onClick={saveLangItem}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Create;
