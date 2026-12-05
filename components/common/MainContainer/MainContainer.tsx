import type { ReactNode } from "react";

type MainContainerProps = {
  children: ReactNode;
  className?: string;
};

export const MainContainer = ({
  children,
  className = "",
}: MainContainerProps) => {
  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-10 ">
      <div className={`mx-auto min-w-0 max-w-[1400px] ${className}`}>
        {children}
      </div>
    </div>
  );
};
