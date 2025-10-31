import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";

const FarmerCreateInvestment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [location, setLocation] = useState("");
  const [crop, setCrop] = useState("");
  const [size, setSize] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !target) return;
    try {
      const res = await apiFetch<{ id: number }>("/farmer/investments", {
        method: "POST",
        body: JSON.stringify({
          name,
          target: Number(target),
          location,
          address,
          crop,
          sizeHectares: size ? Number(size) : undefined,
          lat: lat ? Number(lat) : undefined,
          lng: lng ? Number(lng) : undefined,
          description,
        }),
      });
      toast({ title: "Investment created", description: "You can now manage this investment." });
      navigate(`/farmer/manage/${res.id}`);
    } catch (err: any) {
      toast({ title: "Failed to create", description: err?.message || "Error", variant: "destructive" });
    }
  };

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Create Investment</h2>
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
              <div className="grid gap-2 md:col-span-2">
                <label className="text-sm text-muted-foreground">Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Nakuru Greenhouse Tomatoes" required />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Target (KES)</label>
                <Input value={target} onChange={(e) => setTarget(e.target.value)} inputMode="numeric" required />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Location</label>
                <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="County / Area" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label className="text-sm text-muted-foreground">Exact Address</label>
                <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. Section 58, Lanet, Nakuru County" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Crop</label>
                <Input value={crop} onChange={(e) => setCrop(e.target.value)} placeholder="e.g. Tomatoes" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Farm Size (ha)</label>
                <Input value={size} onChange={(e) => setSize(e.target.value)} inputMode="decimal" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Latitude</label>
                <Input value={lat} onChange={(e) => setLat(e.target.value)} inputMode="decimal" placeholder="e.g. -0.3031" />
              </div>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Longitude</label>
                <Input value={lng} onChange={(e) => setLng(e.target.value)} inputMode="decimal" placeholder="e.g. 36.0800" />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label className="text-sm text-muted-foreground">Description</label>
                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
              </div>
              <div className="md:col-span-2 flex gap-2">
                <Button type="submit" variant="hero">Save Draft</Button>
                <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
              </div>
            </form>
            {(lat && lng) && (
              <div className="mt-6">
                <p className="text-sm text-muted-foreground mb-2">Map preview</p>
                <iframe
                  title="location-map"
                  className="w-full h-64 rounded-lg border"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${(parseFloat(lng) - 0.02).toFixed(5)}%2C${(parseFloat(lat) - 0.02).toFixed(5)}%2C${(parseFloat(lng) + 0.02).toFixed(5)}%2C${(parseFloat(lat) + 0.02).toFixed(5)}&layer=mapnik&marker=${lat}%2C${lng}`}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerCreateInvestment;


