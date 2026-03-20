import { MobileContainer } from "../components/MobileContainer";
import { BottomNav } from "../components/BottomNav";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Users, Plus, Copy, Settings, TrendingUp, Crown } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "../components/ui/badge";

export function Household() {
  // Mock data
  const household = {
    id: "1",
    name: "Smith Family",
    code: "SMTH2024",
    createdBy: "You",
    members: [
      {
        id: "1",
        name: "You",
        email: "john@example.com",
        role: "owner",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
      },
      {
        id: "2",
        name: "Sarah Smith",
        email: "sarah@example.com",
        role: "member",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
      },
      {
        id: "3",
        name: "Mike Smith",
        email: "mike@example.com",
        role: "member",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
      }
    ],
    stats: {
      sharedItems: 18,
      totalSpent: 342.50,
      savedWaste: 12
    }
  };

  const copyInviteCode = () => {
    navigator.clipboard.writeText(household.code);
    // Show toast notification in real app
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen pb-20">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 bg-white border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Household</h1>
            <Link to="/household/settings">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Settings size={20} />
              </Button>
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Household Card */}
          <Card className="p-6 border-0 bg-gradient-to-br from-primary/10 to-accent mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="font-bold text-lg">{household.name}</h2>
                  <p className="text-sm text-muted-foreground">{household.members.length} members</p>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur rounded-xl p-3 mb-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Invitation Code</p>
                  <p className="font-mono font-bold text-lg">{household.code}</p>
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="rounded-lg"
                  onClick={copyInviteCode}
                >
                  <Copy size={16} className="mr-2" />
                  Copy
                </Button>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Share this code to invite family members to your household
            </p>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Card className="p-4 border-0 text-center">
              <div className="text-2xl font-bold text-primary mb-1">{household.stats.sharedItems}</div>
              <div className="text-xs text-muted-foreground">Shared Items</div>
            </Card>
            <Card className="p-4 border-0 text-center">
              <div className="text-2xl font-bold text-primary mb-1">${household.stats.totalSpent}</div>
              <div className="text-xs text-muted-foreground">This Month</div>
            </Card>
            <Card className="p-4 border-0 text-center">
              <div className="text-2xl font-bold text-primary mb-1">{household.stats.savedWaste}kg</div>
              <div className="text-xs text-muted-foreground">Waste Saved</div>
            </Card>
          </div>

          {/* Members */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Members</h3>
              <Button size="sm" className="rounded-lg">
                <Plus size={16} className="mr-2" />
                Invite
              </Button>
            </div>

            <div className="space-y-3">
              {household.members.map((member) => (
                <Card key={member.id} className="p-4 border-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>{member.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{member.name}</p>
                          {member.role === "owner" && (
                            <Crown size={14} className="text-[#F59E0B]" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <Badge variant={member.role === "owner" ? "default" : "secondary"} className="rounded-lg">
                      {member.role}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link to="/expenses">
                <Card className="p-4 border-0 cursor-pointer hover:bg-accent transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                        <TrendingUp className="text-primary" size={20} />
                      </div>
                      <div>
                        <p className="font-semibold">View Expenses</p>
                        <p className="text-sm text-muted-foreground">Track shared grocery costs</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </MobileContainer>
  );
}
