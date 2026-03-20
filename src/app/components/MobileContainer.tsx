import { ReactNode } from "react";

interface MobileContainerProps {
  children: ReactNode;
  className?: string;
}

export function MobileContainer({ children, className = "" }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className={`w-full max-w-md min-h-screen bg-white shadow-2xl relative ${className}`}>
        {children}
      </div>
    </div>
  );
}
