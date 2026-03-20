import { MobileContainer } from "../components/MobileContainer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Camera, ScanBarcode, Plus, Calendar } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function AddProduct() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "select";

  const [selectedMode, setSelectedMode] = useState<string>(mode);
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState("");
  const [expirationDate, setExpirationDate] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save
    navigate("/inventory");
  };

  const renderModeSelection = () => (
    <div className="flex-1 px-6 py-8">
      <h1 className="text-2xl font-bold mb-2">Add Product</h1>
      <p className="text-muted-foreground mb-8">Choose how to add your product</p>

      <div className="space-y-4">
        <Card 
          className="p-6 border-2 cursor-pointer hover:border-primary transition-colors"
          onClick={() => setSelectedMode("receipt")}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Camera className="text-white" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Scan Receipt</h3>
              <p className="text-sm text-muted-foreground">
                Auto-detect products from supermarket receipt
              </p>
            </div>
          </div>
        </Card>

        <Card 
          className="p-6 border-2 cursor-pointer hover:border-primary transition-colors"
          onClick={() => setSelectedMode("barcode")}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
              <ScanBarcode className="text-primary" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Scan Barcode</h3>
              <p className="text-sm text-muted-foreground">
                Scan product barcode to fetch details
              </p>
            </div>
          </div>
        </Card>

        <Card 
          className="p-6 border-2 cursor-pointer hover:border-primary transition-colors"
          onClick={() => setSelectedMode("manual")}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
              <Plus className="text-foreground" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Manual Entry</h3>
              <p className="text-sm text-muted-foreground">
                Enter product details manually
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderReceiptScan = () => (
    <div className="flex-1 flex flex-col px-6 py-8">
      <h1 className="text-2xl font-bold mb-2">Scan Receipt</h1>
      <p className="text-muted-foreground mb-8">Take a photo of your receipt</p>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-full aspect-[3/4] bg-gradient-to-br from-muted to-accent rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-border mb-6">
          <Camera size={64} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-6">Position receipt in frame</p>
          <Button className="rounded-xl">
            <Camera size={20} className="mr-2" />
            Take Photo
          </Button>
        </div>

        <div className="w-full">
          <p className="text-xs text-muted-foreground text-center mb-4">
            Make sure the receipt is clear and well-lit
          </p>
          <Button 
            variant="outline" 
            className="w-full rounded-xl"
            onClick={() => setSelectedMode("manual")}
          >
            Enter Manually Instead
          </Button>
        </div>
      </div>
    </div>
  );

  const renderBarcodeScan = () => (
    <div className="flex-1 flex flex-col px-6 py-8">
      <h1 className="text-2xl font-bold mb-2">Scan Barcode</h1>
      <p className="text-muted-foreground mb-8">Point camera at product barcode</p>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-full aspect-square bg-gradient-to-br from-muted to-accent rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-border mb-6 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-32 border-4 border-primary rounded-xl"></div>
          </div>
          <ScanBarcode size={64} className="text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Align barcode in frame</p>
        </div>

        <div className="w-full">
          <p className="text-xs text-muted-foreground text-center mb-4">
            Supported: EAN-13, UPC-A, QR codes
          </p>
          <Button 
            variant="outline" 
            className="w-full rounded-xl"
            onClick={() => setSelectedMode("manual")}
          >
            Enter Manually Instead
          </Button>
        </div>
      </div>
    </div>
  );

  const renderManualEntry = () => (
    <div className="flex-1 overflow-y-auto">
      <div className="px-6 py-8">
        <h1 className="text-2xl font-bold mb-2">Manual Entry</h1>
        <p className="text-muted-foreground mb-8">Enter product details</p>

        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              placeholder="e.g., Organic Milk"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="h-12 rounded-xl bg-input-background border-0"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                placeholder="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="h-12 rounded-xl bg-input-background border-0"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 rounded-xl bg-input-background border-0">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dairy">Dairy</SelectItem>
                  <SelectItem value="fruits">Fruits</SelectItem>
                  <SelectItem value="vegetables">Vegetables</SelectItem>
                  <SelectItem value="meat">Meat</SelectItem>
                  <SelectItem value="bakery">Bakery</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="expiration">Expiration Date</Label>
            <div className="relative">
              <Input
                id="expiration"
                type="date"
                value={expirationDate}
                onChange={(e) => setExpirationDate(e.target.value)}
                className="h-12 rounded-xl bg-input-background border-0"
                required
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={20} />
            </div>
          </div>

          <Card className="p-4 border-0 bg-accent">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Tip:</strong> Scan the barcode to automatically fill product details from Open Food Facts database
            </p>
          </Card>

          <div className="pt-4">
            <Button type="submit" className="w-full h-12 rounded-xl">
              Add to Fridge
            </Button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen">
        {/* Header */}
        <div className="px-4 pt-6 pb-4 bg-white border-b border-border">
          <Link to="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft size={24} />
            </Button>
          </Link>
        </div>

        {/* Content based on mode */}
        {selectedMode === "select" && renderModeSelection()}
        {selectedMode === "receipt" && renderReceiptScan()}
        {selectedMode === "barcode" && renderBarcodeScan()}
        {selectedMode === "manual" && renderManualEntry()}
      </div>
    </MobileContainer>
  );
}
