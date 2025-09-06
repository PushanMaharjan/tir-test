import type { ReactNode } from "react";

const Container = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full px-4 md:px-[40px] max-w-[1200px] mx-auto">
      {children}
    </div>
  );
};

export { Container };
