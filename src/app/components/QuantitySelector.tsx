import { Minus, Plus } from "lucide-react";
import { Button } from "./ui/button";

interface QuantitySelectorProps {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

export function QuantitySelector({ 
  quantity, 
  onDecrease, 
  onIncrease, 
  size = "md",
  disabled = false 
}: QuantitySelectorProps) {
  const sizeClasses = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11"
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg"
  };

  return (
    <div className="inline-flex items-center gap-3 bg-muted rounded-xl px-2 py-1.5">
      <Button
        variant="ghost"
        size="icon"
        className={`${sizeClasses[size]} rounded-lg hover:bg-primary hover:text-white`}
        onClick={onDecrease}
        disabled={disabled || quantity <= 0}
      >
        <Minus size={16} />
      </Button>
      
      <span className={`${textSizes[size]} font-semibold min-w-8 text-center`}>
        {quantity}
      </span>
      
      <Button
        variant="ghost"
        size="icon"
        className={`${sizeClasses[size]} rounded-lg hover:bg-primary hover:text-white`}
        onClick={onIncrease}
        disabled={disabled}
      >
        <Plus size={16} />
      </Button>
    </div>
  );
}
