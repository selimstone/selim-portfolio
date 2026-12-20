
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

const interests = [
  {
    number: "01",
    title: "Development",
    description:
      "Fikirleri işlevsel, kullanıcı odaklı ve modern dijital deneyimlere dönüştürmek.",
    tags: ["Next.js", "TypeScript", "React"],
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    description:
      "Yapay zekânın sunduğu imkânları keşfetmek ve gerçek problemlere çözümler üretmek.",
    tags: ["AI", "Automation", "Python"],
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Yeni teknolojiler öğrenmek, farklı alanları keşfetmek ve sürekli gelişmek.",
    tags: ["Learning", "Research", "Building"],
  },
];

export default function AboutPage() {
  return (
    <main className="projects-redesign">
      <SiteHeader />

      <section className="about-v3">
        <div className="about-intro-v3">
          <span className="about-eyebrow-v3">
            A LITTLE ABOUT ME
          </span>

          <h1>
            Building with
            <br />
            <span>curiosity.</span>
          </h1>

          <p className="about-lead-v3">
            Merhaba, ben Selim.
          </p>

          <p className="about-description-v3">
            Teknoloji, yazılım ve yapay zekâ alanlarına ilgi duyan,
            sürekli öğrenmeyi ve öğrendiklerini gerçek projelere
            dönüştürmeyi seven biriyim.
          </p>

          <p className="about-description-v3">
            Benim için her proje yeni bir şey keşfetmenin,
            farklı fikirleri denemenin ve kendimi geliştirmenin
            bir yolu. Sadece çalışan ürünler değil, aynı zamanda
            değer katan deneyimler üretmeyi hedefliyorum.
          </p>

          <Link href="/projects" className="about-project-link-v3">
            EXPLORE MY PROJECTS <span>↗</span>
          </Link>
        </div>

        <div className="about-side-v3">
          <div className="about-monogram-v3">
            S<span>.</span>
          </div>

          <div className="about-side-caption-v3">
            <span>BASED IN</span>
            <strong>Türkiye</strong>
          </div>

          <div className="about-side-caption-v3">
            <span>FOCUSING ON</span>
            <strong>Code & Creativity</strong>
          </div>
        </div>
      </section>

      <section className="about-interests-v3">
        <div className="about-section-heading-v3">
          <div>
            <span className="about-eyebrow-v3">WHAT I DO</span>
            <h2>Areas of interest<span>.</span></h2>
          </div>

          <p>
            Merak ettiğim, üzerinde çalıştığım
            ve kendimi geliştirdiğim alanlar.
          </p>
        </div>

        <div className="about-interest-grid-v3">
          {interests.map((item) => (
            <article className="about-interest-card-v3" key={item.number}>
              <span className="about-card-number-v3">
                {item.number}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="about-tags-v3">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer-v3">
        <Link href="/" className="footer-logo-v3">
          SELIM<span>.</span>
        </Link>

        <span>© 2026 ALL RIGHTS RESERVED</span>

        <div>
          <a
            href="https://github.com/selimstone"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
        </div>
      </footer>
    </main>
  );
}
