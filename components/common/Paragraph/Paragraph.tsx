import type { ReactNode } from "react";

type ParagraphProps = {
  children: ReactNode;
  className?: string;
};

export const Paragraph = ({
  children,
  className = "",
}: ParagraphProps) => {
  return (
    <p
      className={`
        font-poppins
        text-sm
        font-normal
        leading-[1.5]
        text-[#555B5A]/80
        sm:text-base
        ${className}
      `}
    >
      {children}
    </p>
  );
};
