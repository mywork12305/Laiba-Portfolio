import { useState, useEffect, useRef } from "react";

const sections = ["Home", "Calligraphy", "Painting", "Poetry", "Novels", "About"];

const works = {
  calligraphy: [
    { title: "Labbaik Allahumma", desc: "Talbiyah written with the Kaaba drawing — a piece made with love for Hajj", arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ", date: "June 2023" },
    { title: "Rabbana Afrigh", desc: "Quranic dua — 'Our Lord, pour patience upon us'", arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا", date: "Feb 2023" },
    { title: "La Tahzan", desc: "Do not grieve — for Allah is with us (Surah Tawbah: 40)", arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", date: "Oct 2025" },
    { title: "Alam Ya'lam", desc: "Does he not know that Allah sees?", arabic: "أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَىٰ", date: "Jul 2023" },
    { title: "Subhana Rabbiyal A'la", desc: "Glory be to my Lord, the Most High — words written in sajdah", arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى", date: "Jul 2022" },
    { title: "Salawat", desc: "Darood Ibrahim — sending blessings upon the Prophet ﷺ", arabic: "صَلَّى اللَّهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ", date: "2023" },
  ],
  painting: [
    { title: "Kaaba in Ink", desc: "A detailed drawing of the Kaaba, minarets rising toward the sky", tag: "Pen & Ink" },
    { title: "Kaaba in Gold", desc: "Painted with black and gold — capturing the Kiswa's majesty", tag: "Watercolor" },
    { title: "Green Dome", desc: "Masjid-e-Nabawi's iconic green dome, drawn with devotion", tag: "Color Pencil" },
    { title: "Allah ❤ Muhammad", desc: "Two teardrops — one carrying Allah, one Muhammad ﷺ — a red heart between them", tag: "Poster Color" },
  ],
  poetry: [
    { title: "Jab Dard Seh Na Pao", lines: ["Jab dard seh na pao ge, to Khuda yaad ayega", "Ashak jab bahao ge, to Khuda yaad ayega", "Hal-e-dil pouchega jab bhi koi tumse", "Zakham jab chupao ge, to Khuda yaad ayega", "Tanhai mein tanha jab reh jao ge", "To Khuda yaad ayega..."], date: "25 Dec 2023" },
    { title: "Sajde Mein", lines: ["Sajde mein jhuke sar ke saath", "Subhana Rabbiyal A'la", "In kalamat ke beech jo siskiyaan gunjti hain", "Woh malik-e-arsh, shehenshahoń ka shehensha", "Badle piyar se sunta hai..."], date: "Jul 2022" },
    { title: "Palkon ki Hadon Ko", lines: ["Palkon ki hadon ko todkar daman par aa gira", "Ek aansou mere sabar ki toheen kar gaya..."], date: "May 2023" },
  ],
  novels: [
    { title: "Meri Zindagi, Mera Rab", desc: "A personal diary turned into a story — letters to Allah, written on the pages of school notebooks, about pain, patience, and peace.", pages: "Ongoing" },
    { title: "Tahajjud Ka Pehla Sajda", desc: "The night she first stood for Tahajjud — darkness outside, hazaar sawaal inside, and one broken heart looking for answers from its Creator.", pages: "Short story" },
    { title: "Al-Musawwar", desc: "Exploring the name of Allah — Al-Musawwar, the Fashioner — through the creation of human life, verse by verse.", pages: "Reflective piece" },
  ],
};

export default function LaibaPorfolio() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState({});
  const refs = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) setVisible(v => ({ ...v, [e.target.dataset.key]: true }));
      });
    }, { threshold: 0.12 });
    Object.values(refs.current).forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, [active]);

  const scrollTo = (id) => {
    setActive(id);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0d0a07",
      color: "#f0e6d3",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #8b6914; }
        .fade-up { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-up.show { opacity: 1; transform: translateY(0); }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(139,105,20,0.3); }
        .nav-link { cursor: pointer; transition: color 0.2s; }
        .nav-link:hover { color: #d4a017; }
        .gold-line { height: 1px; background: linear-gradient(90deg, transparent, #8b6914, transparent); }
        .arabic-text { font-family: 'Amiri', serif; direction: rtl; }
        .section-title { font-family: 'Playfair Display', serif; }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(13,10,7,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(139,105,20,0.3)" : "none",
        transition: "all 0.4s ease",
        padding: "16px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#d4a017", letterSpacing: "0.05em" }}>
          Laiba
        </div>
        <div style={{ display: "flex", gap: "28px", fontSize: "0.82rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {sections.map(s => (
            <span key={s} className="nav-link" onClick={() => scrollTo(s)}
              style={{ color: active === s ? "#d4a017" : "#a89070", fontFamily: "Georgia, serif" }}>
              {s}
            </span>
          ))}
        </div>
      </nav>

      <section id="home" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        textAlign: "center", padding: "80px 20px",
        background: "radial-gradient(ellipse at 50% 60%, rgba(139,105,20,0.12) 0%, transparent 70%)",
        position: "relative",
      }}>
        <div style={{ position: "absolute", top: "15%", right: "8%", fontSize: "5rem", opacity: 0.06, fontFamily: "'Amiri', serif", direction: "rtl", lineHeight: 1.2 }}>
          بِسْمِ اللَّهِ
        </div>
        <div style={{ position: "absolute", bottom: "15%", left: "6%", fontSize: "4rem", opacity: 0.06, fontFamily: "'Amiri', serif", direction: "rtl" }}>
          الرَّحْمَنِ
        </div>
        <p style={{ fontSize: "0.75rem", letterSpacing: "0.35em", color: "#8b6914", textTransform: "uppercase", marginBottom: "24px" }}>
          بسم الله الرحمن الرحيم
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(3rem, 8vw, 7rem)",
          fontWeight: 700, lineHeight: 1.05,
          background: "linear-gradient(135deg, #f0e6d3 30%, #d4a017 70%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: "16px",
        }}>Laiba</h1>
        <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(1rem, 2.5vw, 1.4rem)", color: "#a89070", marginBottom: "40px", maxWidth: "500px" }}>
          Calligrapher · Painter · Poet · Novelist
        </p>
        <div className="gold-line" style={{ width: "120px", marginBottom: "40px" }} />
        <p style={{ maxWidth: "520px", color: "#8a7560", lineHeight: 1.85, fontSize: "0.95rem" }}>
          A soul that writes to her Rabb, paints what her heart feels, and finds words where silence falls short.
          Every stroke, every line — a conversation with Allah.
        </p>
        <div style={{ marginTop: "60px", display: "flex", gap: "16px" }}>
          {["Calligraphy", "Painting", "Poetry"].map(s => (
            <button key={s} onClick={() => scrollTo(s)} style={{
              background: "transparent", border: "1px solid rgba(212,160,23,0.4)",
              color: "#d4a017", padding: "10px 24px", cursor: "pointer",
              fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase",
              fontFamily: "Georgia, serif", transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.target.style.background = "rgba(212,160,23,0.1)"; e.target.style.borderColor = "#d4a017"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(212,160,23,0.4)"; }}>
              {s}
            </button>
          ))}
        </div>
      </section>

      <section id="calligraphy" style={{ padding: "100px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        <SectionHeader num="01" title="Calligraphy" sub="Ink on paper — words of Allah, written with love" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px", marginTop: "60px" }}>
          {works.calligraphy.map((w, i) => (
            <div key={i} className={`card-hover fade-up ${visible[`cal-${i}`] ? "show" : ""}`}
              ref={el => refs.current[`cal-${i}`] = el} data-key={`cal-${i}`}
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
                border: "1px solid rgba(139,105,20,0.25)", borderRadius: "2px",
                padding: "36px 28px", transition: "all 0.3s",
              }}>
              <div className="arabic-text" style={{ fontSize: "2.2rem", color: "#d4a017", marginBottom: "20px", lineHeight: 1.6 }}>
                {w.arabic}
              </div>
              <div className="gold-line" style={{ marginBottom: "20px" }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", marginBottom: "10px", color: "#f0e6d3" }}>{w.title}</h3>
              <p style={{ fontSize: "0.85rem", color: "#7a6550", lineHeight: 1.7 }}>{w.desc}</p>
              <p style={{ fontSize: "0.72rem", color: "#5a4a38", marginTop: "16px", letterSpacing: "0.08em" }}>{w.date}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      <section id="painting" style={{ padding: "100px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        <SectionHeader num="02" title="Painting" sub="Colours that carry what words cannot" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px", marginTop: "60px" }}>
          {works.painting.map((w, i) => (
            <div key={i} className={`card-hover fade-up ${visible[`paint-${i}`] ? "show" : ""}`}
              ref={el => refs.current[`paint-${i}`] = el} data-key={`paint-${i}`}
              style={{
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(139,105,20,0.2)",
                borderRadius: "2px", padding: "32px 24px", position: "relative", overflow: "hidden",
              }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #8b6914, #d4a017, #8b6914)" }} />
              <span style={{ fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8b6914", border: "1px solid rgba(139,105,20,0.3)", padding: "3px 10px", display: "inline-block", marginBottom: "20px" }}>{w.tag}</span>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "12px", color: "#f0e6d3" }}>{w.title}</h3>
              <p style={{ fontSize: "0.85rem", color: "#7a6550", lineHeight: 1.7 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      <section id="poetry" style={{ padding: "100px 40px", maxWidth: "900px", margin: "0 auto" }}>
        <SectionHeader num="03" title="Poetry" sub="Shabdon mein dil ki baat" />
        <div style={{ display: "flex", flexDirection: "column", gap: "48px", marginTop: "60px" }}>
          {works.poetry.map((p, i) => (
            <div key={i} className={`fade-up ${visible[`poem-${i}`] ? "show" : ""}`}
              ref={el => refs.current[`poem-${i}`] = el} data-key={`poem-${i}`}
              style={{ borderLeft: "2px solid rgba(212,160,23,0.3)", paddingLeft: "36px", position: "relative" }}>
              <div style={{ position: "absolute", left: "-5px", top: "6px", width: "8px", height: "8px", borderRadius: "50%", background: "#8b6914" }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "1.3rem", color: "#d4a017", marginBottom: "20px" }}>{p.title}</h3>
              {p.lines.map((l, j) => (
                <p key={j} style={{ fontSize: "0.95rem", color: "#c8b090", lineHeight: 2.2, fontFamily: "Georgia, serif" }}>{l}</p>
              ))}
              <p style={{ fontSize: "0.7rem", color: "#5a4a38", marginTop: "20px", letterSpacing: "0.08em" }}>{p.date}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      <section id="novels" style={{ padding: "100px 40px", maxWidth: "1100px", margin: "0 auto" }}>
        <SectionHeader num="04" title="Novels & Stories" sub="Zindagi ko lafzon mein likh diya" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "28px", marginTop: "60px" }}>
          {works.novels.map((n, i) => (
            <div key={i} className={`card-hover fade-up ${visible[`nov-${i}`] ? "show" : ""}`}
              ref={el => refs.current[`nov-${i}`] = el} data-key={`nov-${i}`}
              style={{ background: "linear-gradient(145deg, rgba(212,160,23,0.05), rgba(255,255,255,0.02))", border: "1px solid rgba(139,105,20,0.2)", borderRadius: "2px", padding: "36px 28px" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "16px", opacity: 0.4 }}>✦</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", marginBottom: "14px", color: "#f0e6d3" }}>{n.title}</h3>
              <p style={{ fontSize: "0.87rem", color: "#7a6550", lineHeight: 1.8 }}>{n.desc}</p>
              <p style={{ fontSize: "0.72rem", color: "#8b6914", marginTop: "20px", letterSpacing: "0.1em", textTransform: "uppercase" }}>{n.pages}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      <section id="about" style={{ padding: "100px 40px", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <SectionHeader num="05" title="About Laiba" sub="" />
        <div style={{ marginTop: "56px" }}>
          <div style={{ marginBottom: "40px" }}>
            <div className="arabic-text" style={{ fontSize: "3rem", color: "rgba(212,160,23,0.3)", marginBottom: "16px" }}>
              وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ
            </div>
            <p style={{ fontSize: "0.8rem", color: "#5a4a38", fontStyle: "italic" }}>
              "And your Lord will give you, and you will be satisfied." — Surah Ad-Duha
            </p>
          </div>
          <div className="gold-line" style={{ marginBottom: "40px" }} />
          <p style={{ fontSize: "1rem", color: "#a89070", lineHeight: 2, fontFamily: "Georgia, serif" }}>
            Laiba is a young artist, calligrapher, and writer whose every creation is rooted in her relationship with Allah.
            She writes letters to her Rabb in notebook margins, paints the Kaaba from memory, scribbles poetry at 2am,
            and turns her life's chapters into stories worth remembering.
          </p>
          <p style={{ fontSize: "0.95rem", color: "#7a6550", lineHeight: 2, fontFamily: "Georgia, serif", marginTop: "24px" }}>
            Her art is not for galleries. It is a conversation — intimate, honest, and entirely her own.
          </p>
          <div style={{ marginTop: "50px", display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
            {["Calligraphy", "Arabic Ayaat", "Painting", "Poetry", "Novels"].map(skill => (
              <span key={skill} style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#8b6914", borderBottom: "1px solid rgba(139,105,20,0.3)", paddingBottom: "4px" }}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid rgba(139,105,20,0.2)", padding: "40px", textAlign: "center", color: "#3a2e22", fontSize: "0.78rem", letterSpacing: "0.08em" }}>
        <p>© Laiba — All works made with love, for the sake of Allah</p>
        <div className="arabic-text" style={{ marginTop: "12px", fontSize: "1.2rem", color: "rgba(139,105,20,0.3)" }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({ num, title, sub }) {
  return (
    <div>
      <p style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "#5a4a38", textTransform: "uppercase", marginBottom: "12px" }}>{num}</p>
      <h2 className="section-title" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "#f0e6d3", lineHeight: 1.1, marginBottom: "16px" }}>{title}</h2>
      {sub && <p style={{ fontSize: "0.9rem", color: "#5a4a38", fontStyle: "italic", fontFamily: "Georgia, serif" }}>{sub}</p>}
      <div className="gold-line" style={{ marginTop: "24px", maxWidth: "80px" }} />
    </div>
  );
}

function Divider() {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 40px" }}>
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(139,105,20,0.3), transparent)" }} />
    </div>
  );
}
