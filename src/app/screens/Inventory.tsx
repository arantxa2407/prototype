import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function Inventory() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterExpiration, setFilterExpiration] = useState("all");

  // Mock data
  const allProducts = [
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
    },
    {
      id: "4",
      name: "Whole Wheat Bread",
      quantity: 1,
      expirationDate: "2026-03-18",
      imageUrl: "https://images.unsplash.com/photo-1611107517117-e5f1b0c898bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aG9sZSUyMHdoZWF0JTIwYnJlYWQlMjBsb2FmfGVufDF8fHx8MTc3MzIzMjgwNnww&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "A",
      category: "Bakery"
    },
    {
      id: "5",
      name: "Cherry Tomatoes",
      quantity: 1,
      expirationDate: "2026-03-20",
      imageUrl: "https://images.unsplash.com/photo-1639926865354-ff6e5e4e6660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVycnklMjB0b21hdG9lcyUyMGZyZXNofGVufDF8fHx8MTc3MzIzMjgwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "A",
      category: "Vegetables"
    },
    {
      id: "6",
      name: "Chicken Breast",
      quantity: 2,
      expirationDate: "2026-03-14",
      imageUrl: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYXclMjBjaGlja2VuJTIwYnJlYXN0fGVufDF8fHx8MTc3MzIyOTQ1NHww&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "B",
      category: "Meat"
    },
    {
      id: "7",
      name: "Cheddar Cheese",
      quantity: 1,
      expirationDate: "2026-03-25",
      imageUrl: "https://images.unsplash.com/photo-1757857755327-5b38c51a0302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVkZGFyJTIwY2hlZXNlJTIwYmxvY2t8ZW58MXx8fHwxNzczMTgyMzY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "C",
      category: "Dairy"
    },
    {
      id: "8",
      name: "Fresh Spinach",
      quantity: 1,
      expirationDate: "2026-03-16",
      imageUrl: "https://images.unsplash.com/photo-1634731201932-9bd92839bea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNwaW5hY2glMjBsZWF2ZXN8ZW58MXx8fHwxNzczMTYwNjIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      nutriScore: "A",
      category: "Vegetables"
    }
  ];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || product.category === filterCategory;
    
    let matchesExpiration = true;
    if (filterExpiration === "expiring") {
      const daysUntilExpiration = Math.ceil((new Date(product.expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      matchesExpiration = daysUntilExpiration <= 3;
    } else if (filterExpiration === "fresh") {
      const daysUntilExpiration = Math.ceil((new Date(product.expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      matchesExpiration = daysUntilExpiration > 3;
    }
    
    return matchesSearch && matchesCategory && matchesExpiration;
  });

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen pb-20">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 bg-white border-b border-border">
          <h1 className="text-2xl font-bold mb-4">Inventory</h1>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 rounded-xl bg-input-background border-0"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="flex-1 h-10 rounded-xl border-0 bg-muted">
                <SlidersHorizontal size={16} className="mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Dairy">Dairy</SelectItem>
                <SelectItem value="Fruits">Fruits</SelectItem>
                <SelectItem value="Vegetables">Vegetables</SelectItem>
                <SelectItem value="Meat">Meat</SelectItem>
                <SelectItem value="Bakery">Bakery</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterExpiration} onValueChange={setFilterExpiration}>
              <SelectTrigger className="flex-1 h-10 rounded-xl border-0 bg-muted">
                <SelectValue placeholder="Expiration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Items</SelectItem>
                <SelectItem value="expiring">Expiring Soon</SelectItem>
                <SelectItem value="fresh">Fresh</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Product List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>

          <div className="space-y-3 pb-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onClick={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No products found</p>
              <Link to="/add-product">
                <Button className="rounded-xl">
                  <Plus size={20} className="mr-2" />
                  Add Product
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Floating Add Button */}
        <Link to="/add-product">
          <Button 
            size="icon"
            className="fixed bottom-24 right-6 w-14 h-14 rounded-full shadow-lg z-40"
          >
            <Plus size={24} />
          </Button>
        </Link>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </MobileContainer>
  );
}