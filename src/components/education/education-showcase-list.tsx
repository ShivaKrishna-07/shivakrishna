import EducationShowcaseListItem, {
  type EducationShowcaseListItemProps,
} from "@/components/education/education-showcase-list-item";

export interface EducationShowcaseListProps {
  title: string;
  details: EducationShowcaseListItemProps[];
  sectionId?: string;
}

export default function EducationShowcaseList({
  title,
  details,
  sectionId = "education",
}: EducationShowcaseListProps) {
  return (
    <section id={sectionId} className="education-section scroll-mt-28">
      <div className="education-inner">
        <div className="education-heading">
          <span className="education-kicker">A LITTLE BACKGROUND</span>
          <h2>{title}</h2>
        </div>
        <div className="education-entry-list">
          {details.map((detail) => (
            <EducationShowcaseListItem key={`${detail.title}-${detail.date}`} {...detail} />
          ))}
        </div>
      </div>
    </section>
  );
}
