import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
};

export const Section = ({
  children,
  className = "",
}: SectionProps) => {
  return (
    <section className={`relative flow-root w-full ${className}`}>
      {children}
    </section>
  );
};
