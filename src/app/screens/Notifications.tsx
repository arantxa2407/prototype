import { MobileContainer } from "../components/MobileContainer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowLeft, AlertCircle, Clock, Package, Users, CheckCircle } from "lucide-react";
import { Link } from "react-router";

export function Notifications() {
  // Mock data
  const notifications = [
    {
      id: "1",
      type: "expiring",
      icon: AlertCircle,
      title: "Items Expiring Soon",
      message: "3 items in your fridge will expire in the next 2 days",
      time: "2 hours ago",
      read: false,
      color: "text-[#F59E0B]",
      bgColor: "bg-[#FEF3C7]"
    },
    {
      id: "2",
      type: "low-stock",
      icon: Package,
      title: "Low Stock Alert",
      message: "Milk is running low. Consider adding to shopping list",
      time: "5 hours ago",
      read: false,
      color: "text-primary",
      bgColor: "bg-accent"
    },
    {
      id: "3",
      type: "household",
      icon: Users,
      title: "Sarah added new items",
      message: "Sarah Smith added 5 items to shared fridge inventory",
      time: "1 day ago",
      read: true,
      color: "text-primary",
      bgColor: "bg-secondary"
    },
    {
      id: "4",
      type: "expired",
      icon: Clock,
      title: "Item Expired",
      message: "Greek Yogurt has expired. Please remove from fridge",
      time: "1 day ago",
      read: true,
      color: "text-destructive",
      bgColor: "bg-[#FEE2E2]"
    },
    {
      id: "5",
      type: "success",
      icon: CheckCircle,
      title: "Waste Reduction Goal",
      message: "Great job! You've reduced food waste by 20% this month",
      time: "2 days ago",
      read: true,
      color: "text-primary",
      bgColor: "bg-accent"
    }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen">
        {/* Header */}
        <div className="px-4 pt-6 pb-4 bg-white border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <ArrowLeft size={24} />
              </Button>
            </Link>
            <div className="flex-1 px-4">
              <h2 className="font-semibold">Notifications</h2>
              {unreadCount > 0 && (
                <p className="text-xs text-muted-foreground">
                  {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              Mark all read
            </Button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="text-muted-foreground" size={32} />
              </div>
              <h3 className="font-semibold mb-2">All caught up!</h3>
              <p className="text-sm text-muted-foreground">
                You have no new notifications
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification) => {
                const Icon = notification.icon;
                return (
                  <Card 
                    key={notification.id} 
                    className={`p-4 border-0 cursor-pointer hover:shadow-md transition-shadow ${
                      !notification.read ? "bg-white" : "bg-muted/30"
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className={`flex-shrink-0 w-12 h-12 ${notification.bgColor} rounded-xl flex items-center justify-center`}>
                        <Icon className={notification.color} size={24} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-semibold text-sm">
                            {notification.title}
                            {!notification.read && (
                              <span className="inline-block w-2 h-2 bg-primary rounded-full ml-2"></span>
                            )}
                          </h4>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {notification.time}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {notification.message}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </MobileContainer>
  );
}
