import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Switch } from "../components/ui/switch";
import { 
  User, 
  Bell, 
  Globe, 
  Shield, 
  HelpCircle, 
  FileText, 
  LogOut,
  ChevronRight,
  Moon,
  Smartphone
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

export function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [expirationAlerts, setExpirationAlerts] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const user = {
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen pb-20">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 bg-white border-b border-border">
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Profile Card */}
          <Card className="p-4 border-0 mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold">{user.name}</h3>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <ChevronRight className="text-muted-foreground" size={20} />
            </div>
          </Card>

          {/* Account Section */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 px-1">Account</h3>
            <Card className="border-0 overflow-hidden">
              <SettingsItem
                icon={<User size={20} />}
                label="Profile Information"
                onClick={() => {}}
              />
              <SettingsItem
                icon={<Shield size={20} />}
                label="Privacy & Security"
                onClick={() => {}}
              />
              <SettingsItem
                icon={<Globe size={20} />}
                label="Language"
                value="English"
                onClick={() => {}}
              />
            </Card>
          </div>

          {/* Notifications Section */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 px-1">Notifications</h3>
            <Card className="border-0 overflow-hidden">
              <SettingsToggle
                icon={<Bell size={20} />}
                label="Push Notifications"
                description="Receive notifications on this device"
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
              <SettingsToggle
                icon={<Bell size={20} />}
                label="Expiration Alerts"
                description="Get notified before items expire"
                checked={expirationAlerts}
                onCheckedChange={setExpirationAlerts}
                disabled={!notificationsEnabled}
              />
              <SettingsToggle
                icon={<Bell size={20} />}
                label="Low Stock Alerts"
                description="Alerts for items running low"
                checked={lowStockAlerts}
                onCheckedChange={setLowStockAlerts}
                disabled={!notificationsEnabled}
              />
            </Card>
          </div>

          {/* Appearance Section */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 px-1">Appearance</h3>
            <Card className="border-0 overflow-hidden">
              <SettingsToggle
                icon={<Moon size={20} />}
                label="Dark Mode"
                description="Switch to dark theme"
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </Card>
          </div>

          {/* App Section */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 px-1">App</h3>
            <Card className="border-0 overflow-hidden">
              <SettingsItem
                icon={<Smartphone size={20} />}
                label="App Version"
                value="1.0.0"
              />
              <SettingsItem
                icon={<HelpCircle size={20} />}
                label="Help & Support"
                onClick={() => {}}
              />
              <SettingsItem
                icon={<FileText size={20} />}
                label="Terms & Privacy"
                onClick={() => {}}
              />
            </Card>
          </div>

          {/* Logout */}
          <Link to="/">
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-xl border-destructive text-destructive hover:bg-destructive hover:text-white"
            >
              <LogOut size={20} className="mr-2" />
              Log Out
            </Button>
          </Link>

          <div className="h-6"></div>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </MobileContainer>
  );
}

interface SettingsItemProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick?: () => void;
}

function SettingsItem({ icon, label, value, onClick }: SettingsItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-4 hover:bg-muted transition-colors border-b border-border last:border-0"
    >
      <div className="text-muted-foreground">{icon}</div>
      <span className="flex-1 text-left font-medium">{label}</span>
      {value && <span className="text-sm text-muted-foreground">{value}</span>}
      {onClick && <ChevronRight className="text-muted-foreground" size={20} />}
    </button>
  );
}

interface SettingsToggleProps {
  icon: React.ReactNode;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

function SettingsToggle({ icon, label, description, checked, onCheckedChange, disabled }: SettingsToggleProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-4 border-b border-border last:border-0">
      <div className="text-muted-foreground">{icon}</div>
      <div className="flex-1">
        <p className="font-medium">{label}</p>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <Switch 
        checked={checked} 
        onCheckedChange={onCheckedChange}
        disabled={disabled}
      />
    </div>
  );
}
