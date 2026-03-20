import { MobileContainer } from "../components/MobileContainer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ArrowLeft, Calendar, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Link } from "react-router";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useState } from "react";

export function Expenses() {
  const [period, setPeriod] = useState("month");

  // Mock data
  const summary = {
    total: 342.50,
    yourShare: 156.20,
    change: 12.5,
    trend: "up"
  };

  const chartData = [
    { week: "Week 1", amount: 85 },
    { week: "Week 2", amount: 92 },
    { week: "Week 3", amount: 78 },
    { week: "Week 4", amount: 87 }
  ];

  const transactions = [
    {
      id: "1",
      date: "2026-03-10",
      description: "Whole Foods Market",
      amount: 45.80,
      paidBy: {
        name: "You",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
      },
      split: 3
    },
    {
      id: "2",
      date: "2026-03-08",
      description: "Fresh Produce Co.",
      amount: 32.50,
      paidBy: {
        name: "Sarah Smith",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
      },
      split: 3
    },
    {
      id: "3",
      date: "2026-03-06",
      description: "Organic Market",
      amount: 67.20,
      paidBy: {
        name: "You",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
      },
      split: 3
    },
    {
      id: "4",
      date: "2026-03-04",
      description: "Local Bakery",
      amount: 18.90,
      paidBy: {
        name: "Mike Smith",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
      },
      split: 3
    }
  ];

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen">
        {/* Header */}
        <div className="px-4 pt-6 pb-4 bg-white border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <Link to="/household">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <ArrowLeft size={24} />
              </Button>
            </Link>
            <h2 className="font-semibold">Expenses</h2>
            <div className="w-10"></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Summary Card */}
          <div className="px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Summary</h3>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="w-32 h-9 rounded-lg border-0 bg-muted">
                  <Calendar size={14} className="mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card className="p-6 border-0 bg-gradient-to-br from-primary to-[#059669] text-white mb-4">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sm opacity-90 mb-1">Total Household Spending</p>
                  <h2 className="text-4xl font-bold">${summary.total.toFixed(2)}</h2>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${summary.trend === "up" ? "bg-white/20" : "bg-white/20"}`}>
                  {summary.trend === "up" ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  <span className="text-sm font-semibold">{summary.change}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                <div>
                  <p className="text-xs opacity-75 mb-1">Your Share</p>
                  <p className="text-xl font-bold">${summary.yourShare.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs opacity-75 mb-1">Per Person</p>
                  <p className="text-xl font-bold">${(summary.total / 3).toFixed(2)}</p>
                </div>
              </div>
            </Card>

            {/* Chart */}
            <Card className="p-4 border-0 mb-6">
              <h4 className="font-semibold mb-4">Weekly Breakdown</h4>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="week" 
                    tick={{ fontSize: 12 }}
                    stroke="#6B7280"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    stroke="#6B7280"
                  />
                  <Bar dataKey="amount" fill="#10B981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Transactions */}
            <div>
              <h3 className="font-semibold mb-4">Recent Transactions</h3>
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <Card key={transaction.id} className="p-4 border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={transaction.paidBy.avatar} />
                          <AvatarFallback>{transaction.paidBy.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Paid by {transaction.paidBy.name}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${transaction.amount.toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">
                          Split {transaction.split} ways
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                      <p className="text-xs font-semibold text-primary">
                        Your share: ${(transaction.amount / transaction.split).toFixed(2)}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Split Summary */}
            <Card className="mt-6 p-4 border-0 bg-accent">
              <div className="flex items-start gap-3">
                <DollarSign className="text-primary" size={24} />
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Auto-Split Enabled</h4>
                  <p className="text-sm text-muted-foreground">
                    All grocery expenses are automatically split equally between household members
                  </p>
                </div>
              </div>
            </Card>

            <div className="h-6"></div>
          </div>
        </div>
      </div>
    </MobileContainer>
  );
}
