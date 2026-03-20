import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Bell, ScanBarcode, Camera, Plus, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router";

export function Dashboard() {
  const navigate = useNavigate();
  
  // Mock data
  const expiringItems = [
    {
      id: "1",
      name: "Organic Milk",
      quantity: 1,
      expirationDate: "2026-03-13",
      imageUrl: "https://images.unsplash.com/photo-1641320487573-479720290849?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwbWlsayUyMGNhcnRvbnxlbnwxfHx8fDE3NzMyMzI4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "B",
      category: "Dairy"
    },
    {
      id: "2",
      name: "Fresh Strawberries",
      quantity: 2,
      expirationDate: "2026-03-12",
      imageUrl: "https://images.unsplash.com/photo-1543158181-e6f9f6712055?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHN0cmF3YmVycmllcyUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzczMTM0NjIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "A",
      category: "Fruits"
    },
    {
      id: "3",
      name: "Greek Yogurt",
      quantity: 3,
      expirationDate: "2026-03-15",
      imageUrl: "https://images.unsplash.com/photo-1763825613390-287a9db0803d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHlvZ3VydCUyMGNvbnRhaW5lcnxlbnwxfHx8fDE3NzMxODg0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "B",
      category: "Dairy"
    }
  ];

  const stats = {
    totalItems: 24,
    expiringSoon: 3,
    freshItems: 21
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen pb-20">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 bg-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">My Fridge</h1>
              <p className="text-sm text-muted-foreground">Wednesday, March 11</p>
            </div>
            <Link to="/notifications">
              <Button variant="ghost" size="icon" className="rounded-xl relative">
                <Bell size={24} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
              </Button>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <Card className="p-3 border-0 bg-accent">
              <div className="text-2xl font-bold text-primary">{stats.totalItems}</div>
              <div className="text-xs text-muted-foreground mt-1">Total Items</div>
            </Card>
            <Card className="p-3 border-0 bg-[#FEF3C7]">
              <div className="text-2xl font-bold text-[#92400E]">{stats.expiringSoon}</div>
              <div className="text-xs text-muted-foreground mt-1">Expiring</div>
            </Card>
            <Card className="p-3 border-0 bg-secondary">
              <div className="text-2xl font-bold text-primary">{stats.freshItems}</div>
              <div className="text-xs text-muted-foreground mt-1">Fresh</div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-4 bg-white border-b border-border">
          <h3 className="font-semibold mb-3">Quick Actions</h3>
          <div className="grid grid-cols-3 gap-3">
            <Link to="/add-product?mode=receipt">
              <Card className="p-4 border-0 bg-primary text-white hover:bg-primary/90 cursor-pointer transition-colors">
                <Camera size={24} className="mx-auto mb-2" />
                <div className="text-xs text-center font-medium">Scan Receipt</div>
              </Card>
            </Link>
            <Link to="/add-product?mode=barcode">
              <Card className="p-4 border-0 bg-accent hover:bg-accent/80 cursor-pointer transition-colors">
                <ScanBarcode size={24} className="mx-auto mb-2 text-primary" />
                <div className="text-xs text-center font-medium text-foreground">Scan Barcode</div>
              </Card>
            </Link>
            <Link to="/add-product?mode=manual">
              <Card className="p-4 border-0 bg-muted hover:bg-muted/80 cursor-pointer transition-colors">
                <Plus size={24} className="mx-auto mb-2" />
                <div className="text-xs text-center font-medium">Add Manual</div>
              </Card>
            </Link>
          </div>
        </div>

        {/* Expiring Soon Section */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="text-[#F59E0B]" size={20} />
              <h3 className="font-semibold">Expiring Soon</h3>
            </div>
            <Link to="/inventory" className="text-sm text-primary font-medium">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {expiringItems.map((item) => (
              <ProductCard
                key={item.id}
                {...item}
                onClick={() => navigate(`/product/${item.id}`)}
              />
            ))}
          </div>

          {/* Recipe Suggestion Card */}
          <Card className="mt-6 p-4 border-0 bg-gradient-to-br from-primary/10 to-accent">
            <div className="flex items-start gap-3">
              <div className="text-3xl">👨‍🍳</div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Recipe Suggestion</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Use your expiring strawberries and yogurt to make a delicious smoothie bowl!
                </p>
                <Button variant="outline" size="sm" className="rounded-lg border-primary text-primary">
                  View Recipe
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </MobileContainer>
  );
}