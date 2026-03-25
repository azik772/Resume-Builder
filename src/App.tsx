import { Link, Route, Routes } from "react-router-dom";
import logo from "../public/resume.jpg";
import Home from "./components/Home";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Create from "./components/Create";
import Resumes from "./components/Resumes";
import Settings from "./components/Settings";
import { useState, useEffect } from "react";

export interface User {
  email: string;
  password: string;
}

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0f;
          --surface: #12121a;
          --border: rgba(255,255,255,0.08);
          --gold: #c9a84c;
          --gold-light: #e8c97e;
          --text: #f0ede8;
          --muted: rgba(240,237,232,0.45);
          --radius: 14px;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
        }

        .app-wrapper {
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,168,76,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 80% 80%, rgba(201,168,76,0.06) 0%, transparent 50%);
        }

        nav {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 clamp(1.25rem, 5vw, 3rem);
          height: 72px;
          transition: background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
          border-bottom: 1px solid transparent;
        }

        nav.scrolled {
          background: rgba(10,10,15,0.85);
          backdrop-filter: blur(18px);
          border-color: var(--border);
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .nav-logo img {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          object-fit: cover;
          border: 1.5px solid var(--gold);
          transition: opacity 0.2s, transform 0.2s;
        }
        .nav-logo:hover img { opacity: 0.85; transform: scale(1.05); }

        .nav-brand {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text);
          letter-spacing: 0.01em;
        }
        .nav-brand span { color: var(--gold); }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-link {
          text-decoration: none;
          color: var(--muted);
          font-size: 0.9rem;
          font-weight: 400;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          border: 1px solid transparent;
          transition: all 0.2s;
          letter-spacing: 0.01em;
        }
        .nav-link:hover {
          color: var(--text);
          border-color: var(--border);
          background: rgba(255,255,255,0.04);
        }

        .nav-link.primary {
          background: var(--gold);
          color: #0a0a0f;
          font-weight: 500;
          border-color: var(--gold);
        }
        .nav-link.primary:hover {
          background: var(--gold-light);
          border-color: var(--gold-light);
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 6px;
          border: none;
          background: none;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--text);
          border-radius: 2px;
          transition: all 0.3s;
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        .mobile-menu {
          position: fixed;
          inset: 72px 0 0;
          background: rgba(10,10,15,0.97);
          backdrop-filter: blur(20px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          z-index: 90;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .mobile-menu.open { transform: translateX(0); }

        .mobile-menu .nav-link {
          font-size: 1.4rem;
          padding: 0.75rem 2.5rem;
          width: 220px;
          text-align: center;
        }

        .page-content {
          padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 5vw, 3rem);
          max-width: 1100px;
          margin: 0 auto;
        }

        @media (max-width: 640px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <div className="app-wrapper">
        <nav className={scrolled ? "scrolled" : ""}>
          <Link to="/" className="nav-logo">
            <img src={logo} alt="logo" />
            <span className="nav-brand">
              Resu<span>me</span> Builder
            </span>
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            <Link to="/resumes" className="nav-link">
              Rezyumalarim
            </Link>
            <Link to="/settings" className="nav-link">
              Sozlamalar
            </Link>
            <Link to="/signin" className="nav-link">
              Sign In
            </Link>
            <Link to="/signup" className="nav-link primary">
              Get Started
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>

        {/* Mobile drawer */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <Link
            to="/resumes"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Rezyumalarim
          </Link>
          <Link
            to="/signin"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="nav-link primary"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
          <Link
            to="/settings"
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Sozlamalar
          </Link>
        </div>

        {/* Routes */}
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/create" element={<Create />} />
            <Route path="/resumes" element={<Resumes />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </>
  );
};

export default App;
// import { Link, Route, Routes } from "react-router-dom";
// import logo from "../public/resume.jpg";
// import Home from "./components/Home";
// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Create from "./components/Create";
// import { useState, useEffect } from "react";
// import Resumes from "./components/Resumes";
// import Settings from "./components/Settings";

// export interface User {
//   email: string;
//   password: string;
// }

// const App = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         :root {
//           --bg: #0a0a0f;
//           --surface: #12121a;
//           --border: rgba(255,255,255,0.08);
//           --gold: #c9a84c;
//           --gold-light: #e8c97e;
//           --text: #f0ede8;
//           --muted: rgba(240,237,232,0.45);
//           --radius: 14px;
//         }

//         body {
//           background: var(--bg);
//           color: var(--text);
//           font-family: 'DM Sans', sans-serif;
//           min-height: 100vh;
//         }

//         .app-wrapper {
//           min-height: 100vh;
//           background: var(--bg);
//           background-image:
//             radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,168,76,0.12) 0%, transparent 60%),
//             radial-gradient(ellipse 40% 40% at 80% 80%, rgba(201,168,76,0.06) 0%, transparent 50%);
//         }

//         /* ── NAV ── */
//         nav {
//           position: sticky;
//           top: 0;
//           z-index: 100;
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 0 clamp(1.25rem, 5vw, 3rem);
//           height: 72px;
//           transition: background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
//           background: ${`var(--scrolled-bg, transparent)`};
//           border-bottom: 1px solid transparent;
//         }

//         nav.scrolled {
//           background: rgba(10,10,15,0.85);
//           backdrop-filter: blur(18px);
//           border-color: var(--border);
//         }

//         .nav-logo {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           text-decoration: none;
//         }

//         .nav-logo img {
//           width: 44px;
//           height: 44px;
//           border-radius: 10px;
//           object-fit: cover;
//           border: 1.5px solid var(--gold);
//           transition: opacity 0.2s, transform 0.2s;
//         }
//         .nav-logo:hover img { opacity: 0.85; transform: scale(1.05); }

//         .nav-brand {
//           font-family: 'Playfair Display', serif;
//           font-size: 1.15rem;
//           font-weight: 700;
//           color: var(--text);
//           letter-spacing: 0.01em;
//         }

//         .nav-brand span { color: var(--gold); }

//         .nav-links {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//         }

//         .nav-link {
//           text-decoration: none;
//           color: var(--muted);
//           font-size: 0.9rem;
//           font-weight: 400;
//           padding: 0.45rem 1rem;
//           border-radius: 50px;
//           border: 1px solid transparent;
//           transition: all 0.2s;
//           letter-spacing: 0.01em;
//         }
//         .nav-link:hover {
//           color: var(--text);
//           border-color: var(--border);
//           background: rgba(255,255,255,0.04);
//         }

//         .nav-link.primary {
//           background: var(--gold);
//           color: #0a0a0f;
//           font-weight: 500;
//           border-color: var(--gold);
//         }
//         .nav-link.primary:hover {
//           background: var(--gold-light);
//           border-color: var(--gold-light);
//         }

//         /* ── HAMBURGER ── */
//         .hamburger {
//           display: none;
//           flex-direction: column;
//           gap: 5px;
//           cursor: pointer;
//           padding: 6px;
//           border: none;
//           background: none;
//         }
//         .hamburger span {
//           display: block;
//           width: 24px;
//           height: 2px;
//           background: var(--text);
//           border-radius: 2px;
//           transition: all 0.3s;
//           transform-origin: center;
//         }
//         .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
//         .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
//         .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

//         /* ── MOBILE DRAWER ── */
//         .mobile-menu {
//           position: fixed;
//           inset: 72px 0 0;
//           background: rgba(10,10,15,0.97);
//           backdrop-filter: blur(20px);
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           gap: 1.25rem;
//           z-index: 90;
//           transform: translateX(100%);
//           transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
//         }
//         .mobile-menu.open { transform: translateX(0); }

//         .mobile-menu .nav-link {
//           font-size: 1.4rem;
//           padding: 0.75rem 2.5rem;
//           width: 220px;
//           text-align: center;
//         }

//         /* ── MAIN CONTENT ── */
//         .page-content {
//           padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 5vw, 3rem);
//           max-width: 1100px;
//           margin: 0 auto;
//         }

//         @media (max-width: 640px) {
//           .nav-links { display: none; }
//           .hamburger { display: flex; }
//         }
//       `}</style>

//       <div className="app-wrapper">
//         <nav className={scrolled ? "scrolled" : ""}>
//           {/* Logo */}
//           <Link to="/" className="nav-logo">
//             <img src={logo} alt="logo" />
//             <span className="nav-brand">
//               Resu<span>me </span> Builder
//             </span>
//           </Link>

//           {/* Desktop links */}
//           <div className="nav-links">
//             <Link to="/signin" className="nav-link hover ">
//               Sign In
//             </Link>
//             <Link to="/signup" className="nav-link primary">
//               Get Started
//             </Link>
//           </div>

//           {/* Hamburger */}
//           <button
//             className={`hamburger ${menuOpen ? "open" : ""}`}
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label="Toggle menu"
//           >
//             <span />
//             <span />
//             <span />
//           </button>
//         </nav>

//         {/* Mobile drawer */}
//         <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
//           <Link
//             to="/signin"
//             className="nav-link"
//             onClick={() => setMenuOpen(false)}
//           >
//             Sign In
//           </Link>
//           <Link
//             to="/signup"
//             className="nav-link primary"
//             onClick={() => setMenuOpen(false)}
//           >
//             Get Started
//           </Link>
//           <Link to={"/settings"}>⚙️</Link>
//         </div>

//         {/* Routes */}
//         <main className="page-content">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/signin" element={<SignIn />} />
//             <Route path="/signup" element={<SignUp />} />
//             <Route path="/create" element={<Create />} />
//             <Route path="/resumes" element={<Resumes />} />
//             <Route path="/settings" element={<Settings />} />
//           </Routes>
//         </main>
//       </div>
//     </>
//   );
// };

// export default App;
// import { Link, Route, Routes } from "react-router-dom";
// import logo from "../public/resume.jpg";
// import Home from "./components/Home";
// import SignIn from "./components/SignIn";
// import SignUp from "./components/SignUp";
// import Create from "./components/Create";
// import { useState } from "react";
// export interface User {
//   email: string;
//   password: string;
// }
// const App = () => {
//     const [menuOpen, setMenuOpen] = useState(false);
//   return (
//     <div>
//       <Link to={"/"}>
//         <img
//           src={logo}
//           className="w-20 rounded-xl hover:opacity-80 transition duration-200"
//           alt="logo"
//         />
//       </Link>
//       <div>
//         <Link to={"/signin"}>Sign In</Link>
//         <Link to={"/signup"}>Sign Up</Link>
//       </div>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/signup" element={<SignUp />} />
//         <Route path="/resume" element={<Create />} />
//       </Routes>
//     </div>
//   );
// };

// export default App;
