import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

type Investment = {
  id: number;
  name: string;
  target: number;
  raised: number;
  income?: number;
  expenses?: number;
  roi?: number;
  status: string;
  location: string;
  address?: string;
  startDate: string;
  image?: string;
  description?: string;
  sizeHectares?: number;
  crop?: string;
  lat?: number;
  lng?: number;
  geoStatus?: "Pending" | "Approved" | "Declined";
};

const FarmerManageInvestment = () => {
  const { investmentId } = useParams();
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["farmer-investment", investmentId],
    queryFn: () => apiFetch<Investment>(`/farmer/investments/${investmentId}`),
    enabled: !!investmentId,
  });

  const fmt = (n?: number) => (typeof n === "number" ? `KES ${n.toLocaleString()}` : "—");


  const GeoIcon = ({ status }: { status?: "Pending" | "Approved" | "Declined" }) => {
    switch (status) {
      case "Approved":
        return <span className="inline-flex items-center gap-1 text-green-600"><CheckCircle2 className="h-4 w-4" /> Approved</span>;
      case "Declined":
        return <span className="inline-flex items-center gap-1 text-red-600"><XCircle className="h-4 w-4" /> Declined</span>;
      default:
        return <span className="inline-flex items-center gap-1 text-amber-600"><Clock className="h-4 w-4" /> Pending</span>;
    }
  };

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">{data?.name || "Investment"}</h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate(`/farmer/manage/${investmentId}/cashflow`)}>Cashflow</Button>
            <Button variant="outline" onClick={() => navigate(`/farmer/manage/${investmentId}/investors`)}>View Investors</Button>
            <Link to="/farmer/manage" className="text-sm text-primary underline">Back to investments</Link>
          </div>
        </div>

        {data?.image && (
          <img src={data.image} alt={data.name} className="w-full h-56 object-cover rounded-lg" />
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Status</span><span className="font-medium">{data?.status || "—"}</span></div>
              <div className="flex justify-between"><span>Location</span><span className="font-medium">{data?.location || "—"}</span></div>
              <div className="flex justify-between"><span>Exact Location</span><span className="font-medium text-right max-w-[60%]">{data?.address || "—"}</span></div>
              <div className="flex justify-between"><span>Geo Status</span><span className="font-medium"><GeoIcon status={data?.geoStatus} /></span></div>
              <div className="flex justify-between"><span>Start Date</span><span className="font-medium">{data?.startDate || "—"}</span></div>
              <div className="flex justify-between"><span>Farm Size</span><span className="font-medium">{typeof data?.sizeHectares === "number" ? `${data?.sizeHectares} ha` : "—"}</span></div>
              <div className="flex justify-between"><span>Crop</span><span className="font-medium">{data?.crop || "—"}</span></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Funding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Target</span><span className="font-medium">{fmt(data?.target)}</span></div>
              <div className="flex justify-between"><span>Raised</span><span className="font-medium">{fmt(data?.raised)}</span></div>
              <div className="flex justify-between"><span>Progress</span><span className="font-medium">{data?.target ? `${Math.round(((data?.raised || 0) / data.target) * 100)}%` : "—"}</span></div>
              <div className="flex justify-between"><span>Income</span><span className="font-medium">{fmt(data?.income)}</span></div>
              <div className="flex justify-between"><span>Expenses</span><span className="font-medium">{fmt(data?.expenses)}</span></div>
              <div className="flex justify-between"><span>ROI</span><span className="font-medium">{typeof data?.roi === "number" ? `${data!.roi!.toFixed(1)}%` : "—"}</span></div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>About this Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{data?.description || "No description available."}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Map</CardTitle>
          </CardHeader>
          <CardContent>
            {typeof data?.lat === "number" && typeof data?.lng === "number" ? (
              <iframe
                title="location-map"
                className="w-full h-72 rounded-lg border"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${(data.lng! - 0.02).toFixed(5)}%2C${(data.lat! - 0.02).toFixed(5)}%2C${(data.lng! + 0.02).toFixed(5)}%2C${(data.lat! + 0.02).toFixed(5)}&layer=mapnik&marker=${data.lat}%2C${data.lng}`}
              />
            ) : (
              <div className="text-sm text-muted-foreground">No coordinates available.</div>
            )}
          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
};

export default FarmerManageInvestment;


