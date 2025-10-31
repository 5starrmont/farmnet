import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { useNavigate } from "react-router-dom";

const FarmerContact = () => {
  const navigate = useNavigate();

  const { data: investments } = useQuery({
    queryKey: ["farmer-investments"],
    queryFn: () => apiFetch<{ items: { id: number; name: string; image?: string }[] }>("/farmer/investments"),
  });

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Manage Investments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(investments?.items || []).map((i) => (
                <Card key={i.id} className="cursor-pointer hover:shadow-medium transition overflow-hidden" onClick={() => navigate(`/farmer/manage/${i.id}`)}>
                  {i.image && (
                    <img src={i.image} alt={i.name} className="h-36 w-full object-cover" />
                  )}
                  <CardHeader>
                    <CardTitle className="text-lg">{i.name}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerContact;


