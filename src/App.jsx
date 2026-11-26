import { useEffect, useMemo, useState } from "react";
import {
  Award,
  ArrowDown,
  ArrowUpRight,
  ExternalLink,
  X,
  Rotate3D,
} from "lucide-react";
import AchievementScene from "./components/AchievementScene";
import "./App.css";

const achievements = [
  {
    id: 1,
    title: "Juara 2 Cerdas Cermat Alkitab",
    category: "Kompetisi",
    event: "RISE TO CHAMP",
    year: 2026,
    type: "certificate",
    organizer: "GP Ekklesia Jakarta Selatan",
    description: `21 November 2026, GP Marturia mengikuti kompetisi CCA yang diselenggarakan oleh GP Ekklesia Jakarta Selatan dalam event RISE TO CHAMP. GP Marturia mengirim 2 perwakilan tim, yaitu tim BIB (Bani Israel Bingung) dan tim WML (We Made Legend).
Tim BIB berisi anggota yaitu:
1. Evan Rehuel Stefano Reppi
2. Stefanus Ronauli Sirait
3. Daniel Samuel Tupalessy

TIM WML berisi anggota yaitu:
1. Julius Evan Abigail Pattiasina
2. Jacqueline Constantina Saragih
3. Ariel Yosua Hasibuan

Lomba CCA ini diikuti oleh 7 tim yaitu:
1. GPIB Bukit Moria A
2. GPIB Bukit Moria B
3. GKI Serpong
4. GPIB Marturia A (BIB)
5. GPIB Marturia B (WML)
6. GPIB Horeb
7. GPIB Sejahtera

Setelah babak penyisihan diambil 4 tim dengan poin terbesar untuk masuk ke babak final dan sayangnya tim BIB tidak lolos ke babak final, namun tim WML berhasil lolos ke babak final dan berhasil meraih juara 2. 

Prestasi ini mencerminkan dedikasi dan kerja keras tim GP dalam mempelajari dan memahami Alkitab secara mendalam. Dan juga tidak lupa untuk mengucapkan terima kasih kepada para rekan-rekan yang telah membantu dalam proses pembelajaran dan terus menemani tim GP Marturia dalam kompetisi ini.`,
    documentation: [
      { label: "Foto & video dokumentasi", url: "https://drive.google.com/drive/folders/1W7_9zvQMvLFrx0uZIuUsQ1XGH1iZL6IO?usp=sharing" },
    ],
  },
  {
    id: 2,
    title: "Juara 1 Mobile Legends",
    category: "Kompetisi",
    event: "Central Bazaar",
    year: 2024,
    type: "trophy",
    organizer: "GPIB Mupel Jakarta Pusat",
    description: `7 - 8 September 2024, GP Marturia mengikuti kompetisi Mobile Legends yang diselenggarakan oleh GPIB Mupel Jakarta Pusat dalam event Central Bazaar yang bertempat di GPIB Immanuel Jakarta Pusat. GP Marturia mengirim 1 tim perwakilan yaitu tim MartZ yang terdiri dari 5 anggota yaitu:
    1. Fareld B.M. Atihuta
    2. Ariel Yosua Hasibuan
    3. Gabriel G.M. Awewra
    4. Marvel Polla
    5. Miracle Umboh
    
    Terimakasih kepada para anggota tim GP Marturia yang telah berpartisipasi dalam kompetisi ini dan berhasil meraih juara 1. Prestasi ini mencerminkan dedikasi dan kerja keras tim GP dalam mengasah kemampuan bermain Mobile Legends serta strategi tim yang solid. Semoga prestasi ini menjadi motivasi bagi seluruh anggota GP Marturia untuk terus berprestasi di berbagai bidang.`,
      documentation: [
      { label: "Foto & video dokumentasi", url: "https://www.instagram.com/p/C_qXfFcP3uW/?gwpx=MXozbnBvOXJnNGEw" },
    ],
  },
  {
    id: 3,
    title: "Juara 1 Mobile Legends",
    category: "Kompetisi",
    event: "Central Bazaar",
    year: 2023,
    type: "trophy",
    organizer: "GPIB Mupel Jakarta Pusat",
    description: `2 - 3 September 2023, GP Marturia pertama kali mengikuti kompetisi Mobile Legends yang diselenggarakan oleh GPIB Mupel Jakarta Pusat dalam event Central Bazaar yang bertempat di GPIB Immanuel Jakarta Pusat. GP Marturia mengirim 1 tim perwakilan yaitu tim MartZ yang terdiri dari 5 anggota yaitu:
    1. Fareld B.M. Atihuta
    2. Ariel Yosua Hasibuan
    3. Gabriel G.M. Awewra
    4. Nimos Jonas
    5. Miracle Umboh
    
    Terimakasih kepada para anggota tim GP Marturia yang telah berpartisipasi dalam kompetisi ini dan berhasil meraih juara 1. Prestasi ini mencerminkan dedikasi dan kerja keras tim GP dalam mengasah kemampuan bermain Mobile Legends serta strategi tim yang solid. Semoga prestasi ini menjadi motivasi bagi seluruh anggota GP Marturia untuk terus berprestasi di berbagai bidang.`,
      documentation: [
      { label: "Foto & video dokumentasi", url: "https://www.instagram.com/p/CxPgxjypKvG/?cnvx=cGZya2M1OTJkb2xi" },
    ],
  },
  {
    id: 4,
    title: "Outstanding Recognition",
    category: "Penghargaan",
    year: 2025,
    type: "medal",
    organizer: "Nama penyelenggara",
    description: "Penghargaan atas kontribusi dan dedikasi GP.",
  },
  {
    id: 5,
    title: "Organizational Achievement",
    category: "Organisasi",
    year: 2025,
    type: "plaque",
    organizer: "Nama penyelenggara",
    description: "Pencapaian organisasi yang layak dikenang.",
  },
];

const categories = [
  "Semua",
  ...new Set(achievements.map((item) => item.category)),
];

function App() {
  const [category, setCategory] = useState("Semua");
  const [selected, setSelected] = useState(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  useEffect(() => {
    const slideshow = window.setInterval(() => {
      setFeaturedIndex((current) => (current + 1) % achievements.length);
    }, 5200);

    return () => window.clearInterval(slideshow);
  }, []);

  const featured = achievements[featuredIndex];

  const filtered = useMemo(
    () =>
      category === "Semua"
        ? achievements
        : achievements.filter((item) => item.category === category),
    [category],
  );

  return (
    <>
      {/* FULL-WIDTH NAVBAR */}
      <header className="navbar-shell">
        <nav className="navbar">
          <a className="brand" href="#">
            <span className="brand-icon">
              <Award size={23} />
            </span>

            <span>
              GP MARTURIA JAKARTA
              <small>ACHIEVEMENTS</small>
            </span>
          </a>

          <div className="nav-links">
            <a href="#gallery">Gallery</a>
            <a href="#journey">Our Journey</a>
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="page">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              OUR JOURNEY · OUR LEGACY
            </p>

            <h1>
              Every Achievement
              <br />
              <span>Tells a Story.</span>
            </h1>

            <p className="hero-description">
              Celebrating the milestones, dedication, and achievements
              that shape the journey of GP.
            </p>

            <a className="explore-link" href="#gallery">
              <ArrowDown size={17} />
              Explore achievements
            </a>
          </div>

          <div className="hero-object">
            <div className="featured-slide" key={featured.id}>
              <AchievementScene type={featured.type} />

            <div className="object-caption">
              <span>FEATURED COLLECTION</span>
              <strong>{featured.title}</strong>
              <small>
                <Rotate3D size={14} />
                Drag to rotate · Scroll to zoom
              </small>
            </div>
            </div>

            <div className="featured-indicators" aria-label="Featured achievements">
              {achievements.map((achievement, index) => (
                <span
                  className={index === featuredIndex ? "active" : ""}
                  key={achievement.id}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="stat">
            <span>Total achievements</span>
            <strong>
              {String(achievements.length).padStart(2, "0")}
            </strong>
          </div>

          <div className="stat">
            <span>Categories</span>
            <strong>
              {String(
                new Set(achievements.map((a) => a.category)).size,
              ).padStart(2, "0")}
            </strong>
          </div>

          <div className="stat">
            <span>Years represented</span>
            <strong>
              {String(
                new Set(achievements.map((a) => a.year)).size,
              ).padStart(2, "0")}
            </strong>
          </div>
        </section>

        <section id="gallery" className="gallery-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2>The Achievement Gallery</h2>
              <p>
                Every milestone deserves its own place in history.
              </p>
            </div>

            <span className="collection-count">
              {filtered.length} ITEMS
            </span>
          </div>

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? "filter active" : "filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="achievement-grid">
            {filtered.map((item) => (
              <article className="achievement-card" key={item.id}>
                <div className="card-object">
                  <AchievementScene type={item.type} />
                  <span className="year-tag">{item.year}</span>
                </div>

                <div className="card-content">
                  <p className="card-category">
                    {item.event
                      ? `${item.category} · ${item.event}`
                      : item.category}
                  </p>
                  <h3>{item.title}</h3>

                  <button
                    className="detail-link"
                    onClick={() => setSelected(item)}
                  >
                    Explore achievement
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="journey">
          <p className="eyebrow">OUR HISTORY</p>
          <h2>Milestones That Matter</h2>

          {[...new Set(achievements.map((a) => a.year))]
            .sort((a, b) => b - a)
            .map((year) => (
              <div className="timeline-item" key={year}>
                <strong>{year}</strong>

                <div>
                  {achievements
                    .filter((a) => a.year === year)
                    .map((a) => (
                      <p key={a.id}>
                        {a.title} <span>— {a.category}</span>
                      </p>
                    ))}
                </div>
              </div>
            ))}
        </section>

        <footer className="footer">
          <span>GP · ACHIEVEMENTS</span>
          <span>A record of dedication and excellence.</span>
        </footer>

      </main>

      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <section
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              aria-label="Close detail"
              onClick={() => setSelected(null)}
            >
              <X size={20} />
            </button>

            <div className="detail-visual">
              <div className="modal-object">
                <AchievementScene type={selected.type} />
              </div>

              <p className="detail-meta">
                {selected.event
                  ? `${selected.category} · ${selected.event} · ${selected.year}`
                  : `${selected.category} · ${selected.year}`}
              </p>
            </div>

            <div className="detail-content">
              <h2 id="achievement-title">{selected.title}</h2>

              <div className="detail-information">
                <span>Penyelenggara</span>
                <p>{selected.organizer}</p>
              </div>

              <div className="detail-information">
                <span>Deskripsi</span>
                <p className="modal-description">
                  {selected.description}
                </p>
              </div>

              <div className="detail-information documentation-section">
                <span>Link Dokumentasi</span>
                {selected.documentation?.length ? (
                  <div className="documentation-links">
                    {selected.documentation.map((document) => (
                      <a
                        key={document.url}
                        href={document.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {document.label}
                        <ExternalLink size={14} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="empty-documentation">
                    Link dokumentasi belum ditambahkan.
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default App;
