import type { ReactNode } from "react";

type SectionHighlightProps = {
  children: ReactNode;
  className?: string;
};

export const SectionHighlight = ({
  children,
  className = "",
}: SectionHighlightProps) => {
  return (
    <span className={`text-[#079346] ${className}`}>
      {children}
    </span>
  );
};
