import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Plus, Users, DollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { useNavigate } from "react-router-dom";

const FarmerInvestments = () => {
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["farmer-investments-list"],
    queryFn: () => apiFetch<{ items: { id: number; name: string; target: number; raised: number; roi?: number; income?: number; expenses?: number; image?: string }[] }>("/farmer/investments"),
  });
  const investments = data?.items || [];
  const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">Investment Opportunities</h2>
            <p className="text-muted-foreground mt-1">Create and manage funding requests</p>
          </div>
          <Button variant="hero" size="lg" onClick={() => navigate("/farmer/investments/new") }>
            <Plus className="mr-2 h-5 w-5" />
            Create New Investment
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Raised
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{fmt(investments.reduce((s, i) => s + (i.raised || 0), 0))}</div>
              <p className="text-xs text-muted-foreground mt-1">Across all investments</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Investors
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground mt-1">Investors (mock)</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total ROI</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {(() => {
                if (!investments.length) return <><div className="text-2xl font-bold">—</div><p className="text-xs text-muted-foreground mt-1">No data</p></>;
                const totalNet = investments.reduce((s, i) => s + ((i.income || 0) - (i.expenses || 0)), 0);
                const totalBase = investments.reduce((s, i) => s + (i.raised || i.target || 0), 0) || 1;
                const totalRoi = (totalNet / totalBase) * 100;
                return (
                  <>
                    <div className="text-2xl font-bold">{totalRoi.toFixed(1)}%</div>
                    <p className="text-xs text-muted-foreground mt-1">Net profit over total base (all investments)</p>
                  </>
                );
              })()}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {investments.map((investment) => (
            <Card key={investment.id} className="shadow-soft hover:shadow-medium transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{investment.name}</CardTitle>
                  <CardDescription className="mt-2">
                    ROI: {typeof investment.roi === "number" ? `${investment.roi.toFixed(1)}%` : "—"}
                  </CardDescription>
                  </div>
                  <Badge variant="default">
                    Funded
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Funding Progress</span>
                    <span className="font-medium">
                      {fmt(investment.raised)} / {fmt(investment.target)}
                    </span>
                  </div>
                  <Progress value={(investment.raised / investment.target) * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((investment.raised / investment.target) * 100)}% funded
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigate(`/farmer/manage/${investment.id}`)}>View Details</Button>
                  <Button variant="outline" size="sm" onClick={() => navigate(`/farmer/manage/${investment.id}`)}>Manage</Button>
                  <Button variant="outline" size="sm">Analytics</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerInvestments;
