import { MobileContainer } from "../components/MobileContainer";
import { Button } from "../components/ui/button";
import { Link } from "react-router";
import { Leaf, Refrigerator, TrendingDown } from "lucide-react";

export function Onboarding() {
  return (
    <MobileContainer>
      <div className="flex flex-col h-screen">
        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-6">
          {/* Logo */}
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-[#059669] rounded-3xl flex items-center justify-center mb-6 shadow-lg">
            <Refrigerator className="text-white" size={40} />
          </div>

          {/* App Name */}
          <h1 className="text-3xl font-bold text-center mb-3">FoodSync</h1>
          <p className="text-lg text-muted-foreground text-center mb-10">
            Smart Fridge & Grocery Management
          </p>

          {/* Features */}
          <div className="space-y-6 w-full max-w-sm mb-8">
            <FeatureItem 
              icon={<TrendingDown className="text-primary" size={28} />}
              title="Reduce Food Waste"
              description="Track expiration dates and get alerts before food spoils"
            />
            <FeatureItem 
              icon={<Refrigerator className="text-primary" size={28} />}
              title="Smart Inventory"
              description="Scan receipts to automatically add items to your fridge"
            />
            <FeatureItem 
              icon={<Leaf className="text-primary" size={28} />}
              title="Shared Households"
              description="Manage groceries together and split expenses with family"
            />
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="px-6 pb-8 space-y-3">
          <Link to="/register">
            <Button className="w-full h-12 text-base rounded-xl bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="outline" className="w-full h-12 text-base rounded-xl border-2">
              Log In
            </Button>
          </Link>
        </div>
      </div>
    </MobileContainer>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="flex-shrink-0 w-14 h-14 bg-accent rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1 pt-1">
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
