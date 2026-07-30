import { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  title: string;
  icon?: string;
  children: ReactNode;
}

export default function SectionWrapper({ id, title, icon, children }: SectionWrapperProps) {
  return (
    <section id={id} className="py-12 border-b border-slate-200 scroll-mt-16">
      <div className="flex items-center gap-3 mb-6">
        {icon && <span className="text-3xl">{icon}</span>}
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">{title}</h2>
      </div>
      {children}
    </section>
  );
}