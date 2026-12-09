import Link from "next/link";
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, MapPin } from "lucide-react";

export interface EducationShowcaseListItemProps {
  title: string;
  organisation: {
    name: string;
    href: string;
  };
  date: string;
  location: string;
  description?: string;
  grade?: string;
}

export default function EducationShowcaseListItem({
  title,
  organisation,
  date,
  location,
  description,
  grade,
}: EducationShowcaseListItemProps) {
  return (
    <article className="education-card">
      <span className="education-icon"><GraduationCap size={22} strokeWidth={1.8} /></span>
      <div className="education-copy">
        <h3>{title}</h3>
        <Link href={organisation.href} target="_blank" rel="noopener noreferrer" className="education-institution">
          {organisation.name}<ArrowUpRight size={14} />
        </Link>
        <div className="education-facts" aria-label="Education details">
          <span><CalendarDays size={13} aria-hidden="true" />{date}</span>
          <span><MapPin size={13} aria-hidden="true" />{location}</span>
          {description ? <span><BookOpen size={13} aria-hidden="true" />{description}</span> : null}
        </div>
      </div>
      {grade ? <strong className="education-grade">{grade}</strong> : null}
    </article>
  );
}
