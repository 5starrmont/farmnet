import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingDown, Calendar, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

const FarmerExpenses = () => {
  const { data } = useQuery({
    queryKey: ["farmer-expenses-summary"],
    queryFn: () => apiFetch<{ totals: { totalExpenses: number; largestCategory: { name: string; amount: number; percentage: number } | null; quarter: number }; recent: { investment: string; category: string; description: string; amount: number; date: string; status: string }[]; byCategory: { name: string; amount: number; percentage: number }[] }>("/farmer/expenses-summary"),
  });

  const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Expense Management</h2>
            <p className="text-muted-foreground mt-1">All investments — see where cash goes</p>
          </div>
          <Button variant="hero" size="lg">
            <Plus className="mr-2 h-5 w-5" />
            Record Expense
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {(() => {
            const cards = [
              {
                title: "Total Expenses",
                value: fmt(data?.totals.totalExpenses),
                change: "All time",
                icon: DollarSign,
              },
              {
                title: "Largest Category",
                value: data?.totals.largestCategory?.name || "—",
                change: fmt(data?.totals.largestCategory?.amount) + (data?.totals.largestCategory?.percentage ? ` (${data?.totals.largestCategory?.percentage}%)` : ""),
                icon: TrendingDown,
              },
              {
                title: "This Quarter",
                value: fmt(data?.totals.quarter),
                change: "All investments",
                icon: Calendar,
              },
            ];
            return cards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="shadow-soft">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </CardContent>
                </Card>
              );
            });
          })()}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-soft md:col-span-2">
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
              <CardDescription>Your latest transactions across all investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(data?.recent || []).map((expense, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{expense.category}</p>
                        <Badge variant={expense.status === "Paid" ? "default" : "secondary"} className="text-xs">
                          {expense.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{expense.description} • {expense.investment}</p>
                      <p className="text-xs text-muted-foreground mt-1">{new Date(expense.date).toDateString()}</p>
                    </div>
                    <p className="text-lg font-semibold text-primary ml-4">{fmt(expense.amount)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>By Category</CardTitle>
              <CardDescription>Expense breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(data?.byCategory || []).map((category, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{category.name}</span>
                      <span className="text-sm font-semibold">{fmt(category.amount)}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all" 
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{category.percentage}% of total</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerExpenses;
