import Image from "next/image";

export type TechStackItem = {
  name: string;
  logo?: string;
};

export default function TechStack({ items, className = "" }: { items: TechStackItem[]; className?: string }) {
  const logoItems = items.reduce<Array<{ logo: string; names: string[] }>>((unique, item) => {
    if (!item.logo) return unique;
    const existing = unique.find(({ logo }) => logo === item.logo);
    if (existing) existing.names.push(item.name);
    else unique.push({ logo: item.logo, names: [item.name] });
    return unique;
  }, []);
  if (!logoItems.length) return null;

  return (
    <div className={`tech-stack ${className}`} role="group" aria-label="Technology logos">
      <ul>
        {logoItems.map(({ names, logo }) => {
          const label = names.join(" · ");
          return (
            <li key={logo} title={label} aria-label={label}>
              <Image src={logo} alt={label} width={22} height={22} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
