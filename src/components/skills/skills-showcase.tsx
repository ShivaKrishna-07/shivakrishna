import Image from "next/image";

export interface SkillCardData {
  name: string;
  logo: string;
}

export interface SkillsShowcaseProps {
  skills: {
    sectionName: string;
    skills: SkillCardData[];
  }[];
}

export default function SkillsShowcase({ skills }: SkillsShowcaseProps) {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-content">
        <header className="skills-heading">
          <div>
            <p className="skills-kicker">Tools I reach for</p>
            <h2>Skills &amp; technologies</h2>
          </div>
          <p className="skills-heading-note">
            A practical toolkit for building polished products, from interface to infrastructure.
          </p>
        </header>

        <div className="skills-categories">
          {skills.map((category) => (
            <section className="skills-category-card" key={category.sectionName} aria-label={category.sectionName}>
              <div className="skills-category-heading">
                <h3>{category.sectionName}</h3>
                <span>{String(category.skills.length).padStart(2, "0")} tools</span>
              </div>
              <div className="skills-card-grid">
                {category.skills.map(({ name, logo }) => (
                  <div className="skill-item" key={name}>
                    <Image src={logo} width={28} height={28} alt="" aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
