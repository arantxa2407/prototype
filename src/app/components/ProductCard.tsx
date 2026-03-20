import { ExpirationBadge } from "./ExpirationBadge";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  id: string;
  name: string;
  quantity: number;
  expirationDate: string;
  imageUrl?: string;
  nutriScore?: string;
  category?: string;
  onClick?: () => void;
}

export function ProductCard({ 
  name, 
  quantity, 
  expirationDate, 
  imageUrl,
  nutriScore,
  category,
  onClick 
}: ProductCardProps) {
  const getDaysUntilExpiration = (date: string) => {
    const expDate = new Date(date);
    const today = new Date();
    const diffTime = expDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilExpiration(expirationDate);

  const getNutriScoreColor = (score?: string) => {
    if (!score) return "bg-gray-400";
    const colors: Record<string, string> = {
      A: "bg-[#038141]",
      B: "bg-[#85BB2F]",
      C: "bg-[#FECB02]",
      D: "bg-[#EE8100]",
      E: "bg-[#E63E11]"
    };
    return colors[score.toUpperCase()] || "bg-gray-400";
  };

  return (
    <Card 
      className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border-0 bg-white"
      onClick={onClick}
    >
      <div className="flex gap-3 p-3">
        {/* Product Image */}
        <div className="flex-shrink-0 w-20 h-20 bg-muted rounded-xl overflow-hidden">
          {imageUrl ? (
            <ImageWithFallback
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <span className="text-3xl">🥗</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-semibold text-sm line-clamp-1">{name}</h4>
              {nutriScore && (
                <div className={`${getNutriScoreColor(nutriScore)} text-white text-xs font-bold rounded px-1.5 py-0.5 flex-shrink-0`}>
                  {nutriScore}
                </div>
              )}
            </div>
            
            {category && (
              <p className="text-xs text-muted-foreground mb-2">{category}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <ExpirationBadge daysUntilExpiration={daysLeft} size="sm" />
            <span className="text-sm text-muted-foreground">Qty: {quantity}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
