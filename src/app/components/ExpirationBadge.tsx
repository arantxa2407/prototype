import { Clock, AlertCircle, CheckCircle } from "lucide-react";

interface ExpirationBadgeProps {
  daysUntilExpiration: number;
  size?: "sm" | "md" | "lg";
}

export function ExpirationBadge({ daysUntilExpiration, size = "md" }: ExpirationBadgeProps) {
  const getStatus = () => {
    if (daysUntilExpiration < 0) return "expired";
    if (daysUntilExpiration <= 2) return "expiring-soon";
    return "fresh";
  };

  const status = getStatus();
  
  const colors = {
    fresh: "bg-[#D1FAE5] text-[#065F46]",
    "expiring-soon": "bg-[#FEF3C7] text-[#92400E]",
    expired: "bg-[#FEE2E2] text-[#991B1B]"
  };

  const icons = {
    fresh: CheckCircle,
    "expiring-soon": Clock,
    expired: AlertCircle
  };

  const Icon = icons[status];
  
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5 gap-1",
    md: "text-sm px-2.5 py-1 gap-1.5",
    lg: "text-base px-3 py-1.5 gap-2"
  };

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16
  };

  const getText = () => {
    if (daysUntilExpiration < 0) return "Expired";
    if (daysUntilExpiration === 0) return "Expires today";
    if (daysUntilExpiration === 1) return "Expires tomorrow";
    if (daysUntilExpiration <= 2) return `${daysUntilExpiration} days left`;
    return `Fresh`;
  };

  return (
    <div className={`inline-flex items-center rounded-full font-medium ${colors[status]} ${sizeClasses[size]}`}>
      <Icon size={iconSizes[size]} />
      <span>{getText()}</span>
    </div>
  );
}
