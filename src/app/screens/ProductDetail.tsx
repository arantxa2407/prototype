import { MobileContainer } from "../components/MobileContainer";
import { ExpirationBadge } from "../components/ExpirationBadge";
import { QuantitySelector } from "../components/QuantitySelector";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowLeft, Trash2, AlertTriangle, Info } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router";
import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(2);

  // Mock data - in real app, fetch based on id
  const product = {
    id: id,
    name: "Fresh Strawberries",
    quantity: 2,
    expirationDate: "2026-03-12",
    imageUrl: "https://images.unsplash.com/photo-1543158181-e6f9f6712055?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHN0cmF3YmVycmllcyUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzczMTM0NjIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    nutriScore: "A",
    category: "Fruits",
    brand: "Organic Farms Co.",
    barcode: "5901234123457",
    addedDate: "2026-03-09",
    nutritionPer100g: {
      energy: "32 kcal",
      fat: "0.3g",
      saturates: "0g",
      carbs: "7.7g",
      sugars: "4.9g",
      fiber: "2g",
      protein: "0.7g",
      salt: "0.01g"
    },
    allergens: ["None"],
    ingredients: "Fresh strawberries (100%)"
  };

  const getDaysUntilExpiration = (date: string) => {
    const expDate = new Date(date);
    const today = new Date();
    const diffTime = expDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilExpiration(product.expirationDate);

  const getNutriScoreColor = (score: string) => {
    const colors: Record<string, string> = {
      A: "bg-[#038141]",
      B: "bg-[#85BB2F]",
      C: "bg-[#FECB02]",
      D: "bg-[#EE8100]",
      E: "bg-[#E63E11]"
    };
    return colors[score.toUpperCase()] || "bg-gray-400";
  };

  const handleDelete = () => {
    // Mock delete
    navigate("/inventory");
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen">
        {/* Header */}
        <div className="px-4 pt-6 pb-4 bg-white border-b border-border flex items-center justify-between">
          <Link to="/inventory">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft size={24} />
            </Button>
          </Link>
          <h2 className="font-semibold">Product Details</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-xl text-destructive hover:text-destructive"
            onClick={handleDelete}
          >
            <Trash2 size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Product Image */}
          <div className="w-full h-64 bg-muted relative">
            <ImageWithFallback
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <div className={`${getNutriScoreColor(product.nutriScore)} text-white text-xl font-bold rounded-xl px-4 py-2 shadow-lg`}>
                {product.nutriScore}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="px-6 py-6 space-y-6">
            {/* Basic Info */}
            <div>
              <h1 className="text-2xl font-bold mb-1">{product.name}</h1>
              <p className="text-muted-foreground">{product.brand}</p>
              <div className="mt-3">
                <ExpirationBadge daysUntilExpiration={daysLeft} size="lg" />
              </div>
            </div>

            {/* Quantity Control */}
            <Card className="p-4 border-0 bg-muted">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Quantity</h3>
                  <p className="text-sm text-muted-foreground">Adjust amount in fridge</p>
                </div>
                <QuantitySelector
                  quantity={quantity}
                  onDecrease={() => setQuantity(Math.max(0, quantity - 1))}
                  onIncrease={() => setQuantity(quantity + 1)}
                />
              </div>
            </Card>

            {/* Nutrition Score */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-semibold">Nutri-Score</h3>
                <Info size={16} className="text-muted-foreground" />
              </div>
              <Card className="p-4 border-0">
                <div className="flex items-center gap-4">
                  <div className={`${getNutriScoreColor(product.nutriScore)} text-white text-3xl font-bold rounded-xl px-6 py-3`}>
                    {product.nutriScore}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Excellent nutritional quality. Rich in vitamins and low in calories.
                  </p>
                </div>
              </Card>
            </div>

            {/* Nutrition Facts */}
            <div>
              <h3 className="font-semibold mb-3">Nutrition (per 100g)</h3>
              <Card className="p-4 border-0">
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(product.nutritionPer100g).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                      <span className="text-sm capitalize">{key}</span>
                      <span className="text-sm font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Allergens */}
            <div>
              <h3 className="font-semibold mb-3">Allergens</h3>
              <Card className="p-4 border-0 bg-accent">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="text-primary" size={20} />
                  <span className="text-sm">{product.allergens.join(", ")}</span>
                </div>
              </Card>
            </div>

            {/* Ingredients */}
            <div>
              <h3 className="font-semibold mb-3">Ingredients</h3>
              <Card className="p-4 border-0">
                <p className="text-sm">{product.ingredients}</p>
              </Card>
            </div>

            {/* Additional Info */}
            <div>
              <h3 className="font-semibold mb-3">Additional Info</h3>
              <Card className="p-4 border-0 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <span className="text-sm font-semibold">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Barcode</span>
                  <span className="text-sm font-mono">{product.barcode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Added</span>
                  <span className="text-sm font-semibold">{new Date(product.addedDate).toLocaleDateString()}</span>
                </div>
              </Card>
            </div>

            <div className="h-4"></div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="px-6 py-4 bg-white border-t border-border">
          <Button 
            className="w-full h-12 rounded-xl"
            onClick={() => navigate("/inventory")}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </MobileContainer>
  );
}