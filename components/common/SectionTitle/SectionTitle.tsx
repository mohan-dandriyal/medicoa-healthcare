import type { ReactNode } from "react";

type SectionTitleProps = {
  children: ReactNode;
  className?: string;
};

export const SectionTitle = ({
  children,
  className = "",
}: SectionTitleProps) => {
  return (
    <h2
      className={`
        font-montserrat
        my-4
        text-[clamp(24px,3.2vw,48px)]
        font-bold
        sm:font-bold
        leading-[1.17]
        tracking-[-0.035em]
        text-[#003E2B]
        ${className}
      `}
    >
      {children}
    </h2>
  );
};
