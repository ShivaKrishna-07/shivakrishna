"use client"

import { FC, SVGProps } from "react";

export type SkillPillProps = {
  name: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  iconClassName?: string;
};

export default function SkillPill(props: SkillPillProps) {
  const { name, icon: Icon, iconClassName } = props;
  return (
    <div className="flex w-max cursor-pointer items-center gap-2 overflow-hidden rounded-lg border border-accent/20 bg-white px-4 py-3 text-sm shadow-sm dark:bg-zinc-800 sm:text-base md:px-6 md:py-3 md:text-lg">
      <Icon className={`h-5 w-5 cursor-pointer sm:h-8 sm:w-8 ${iconClassName ?? ""}`} />
      <span className="font-medium cursor-pointer">{name}</span>
    </div>
  );
}
