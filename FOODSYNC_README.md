# FoodSync - Smart Fridge & Grocery Management App

## Overview
FoodSync is a modern mobile app UI/UX design for managing fridge inventory, tracking expiration dates, reducing food waste, and sharing household groceries.

## Design System

### Color Palette
- **Primary Green**: `#10B981` - Fresh, sustainable, food-friendly
- **Secondary Green**: `#D1FAE5` - Soft, calming accent
- **Background**: `#F8FAF8` - Clean, minimal
- **Warning**: `#F59E0B` - Expiring soon items
- **Success**: `#10B981` - Fresh items
- **Destructive**: `#EF4444` - Expired items

### Typography
- Clean sans-serif font family
- Rounded corners (16px border radius)
- Card-based UI with subtle shadows

### Design Principles
- Mobile-first responsive design
- Clean, minimal interface
- Food-friendly visual language
- Clear visual hierarchy with color-coded status indicators
- Friendly, approachable aesthetics

## Screens

### Onboarding Flow
1. **Welcome Screen** (`/`) - App introduction with key features
2. **Login** (`/login`) - User authentication
3. **Register** (`/register`) - New user signup
4. **Forgot Password** (`/forgot-password`) - Password recovery

### Main App
5. **Dashboard** (`/dashboard`) - Home screen with:
   - Fridge statistics (total items, expiring, fresh)
   - Quick actions (scan receipt, scan barcode, manual entry)
   - Expiring soon items
   - Recipe suggestions based on expiring ingredients

6. **Inventory** (`/inventory`) - Full product list with:
   - Search functionality
   - Filters (category, expiration status)
   - Product cards with images, expiration badges, Nutri-Score

7. **Product Detail** (`/product/:id`) - Detailed view with:
   - Product image
   - Nutri-Score badge
   - Expiration status
   - Quantity controls
   - Nutrition facts (per 100g)
   - Allergens
   - Ingredients
   - Additional info (barcode, category, date added)

8. **Add Product** (`/add-product`) - Three input methods:
   - Scan receipt (AI detection)
   - Scan barcode (Open Food Facts integration)
   - Manual entry form

9. **Household** (`/household`) - Shared household management:
   - Household info card
   - Invitation code sharing
   - Statistics (shared items, spending, waste saved)
   - Member list with roles

10. **Expenses** (`/expenses`) - Grocery spending tracking:
    - Total spending summary
    - Weekly breakdown chart
    - Transaction list with auto-split
    - Per-person cost calculation

11. **Notifications** (`/notifications`) - Alert center:
    - Expiring items alerts
    - Low stock reminders
    - Household activity updates
    - Waste reduction achievements

12. **Settings** (`/settings`) - User preferences:
    - Profile information
    - Notification settings (push, expiration alerts, low stock)
    - Language selection
    - Dark mode toggle
    - Privacy & security
    - Help & support

## Reusable Components

### Core Components
- **ExpirationBadge** - Color-coded status indicator (fresh/expiring/expired)
- **ProductCard** - Card displaying product info with image, name, quantity, expiration
- **QuantitySelector** - Plus/minus controls for quantity adjustment
- **BottomNav** - Fixed bottom navigation bar
- **MobileContainer** - Mobile viewport wrapper (max-width 448px)

### UI Component Library
Complete shadcn/ui component set including:
- Button, Card, Input, Label
- Select, Switch, Dialog
- Avatar, Badge, Tabs
- And more...

## Key Features Visualized

### Food Waste Reduction
- Visual expiration indicators (green/yellow/red)
- Proactive notifications before food expires
- Recipe suggestions using expiring ingredients
- Waste statistics tracking

### Smart Inventory Management
- Receipt scanning with AI detection
- Barcode scanning with Open Food Facts integration
- Manual entry option
- Search and filter capabilities
- Product detail views with nutritional information

### Shared Household Support
- Invitation code system
- Member management with roles
- Shared vs. private product designation
- Expense tracking and auto-splitting
- Activity notifications

### Nutrition Awareness
- Nutri-Score display (A-E rating)
- Detailed nutrition facts
- Allergen information
- Ingredient lists

## User Flow Example

1. User scans supermarket receipt
2. App detects products using AI
3. Products auto-added to fridge inventory with Open Food Facts data
4. User receives notification 2 days before strawberries expire
5. App suggests smoothie bowl recipe using expiring strawberries and yogurt
6. User marks items as consumed
7. Household members see updated shared inventory
8. Expenses automatically split between household members

## Technical Implementation

- **Framework**: React with TypeScript
- **Routing**: React Router v7 (Data mode)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Charts**: Recharts
- **Images**: Unsplash API integration
- **UI Components**: shadcn/ui (Radix UI primitives)

## Design Notes

- All screens designed for mobile viewport (max-width: 448px)
- Responsive images from Unsplash
- Mock data demonstrates full functionality
- Color-coded status system (green = fresh, yellow = expiring soon, red = expired)
- Card-based layout with rounded corners (16px)
- Consistent spacing and typography hierarchy
- Bottom navigation for main sections
- Floating action buttons for quick access
