import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, IdCard } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { useState } from "react";

const FarmerProfile = () => {
  const { data } = useQuery({
    queryKey: ["farmer-profile"],
    queryFn: () => apiFetch<{ fullName: string | null; email: string; phone: string | null; nationalId: string | null; address: string | null; verified: boolean }>("/farmer/profile"),
  });

  const qc = useQueryClient();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [address, setAddress] = useState("");

  const canEdit = data ? !data.verified : false;

  const mutation = useMutation({
    mutationFn: (body: any) => apiFetch("/farmer/profile", { method: "POST", body: JSON.stringify(body) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["farmer-profile"] }),
  });

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit) return;
    mutation.mutate({ fullName, phone, nationalId, address });
  };

  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold text-foreground">My Profile</h2>
          <p className="text-muted-foreground mt-1">Manage your information and settings</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-soft md:col-span-1">
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <Avatar className="h-32 w-32">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-2xl">{(data?.fullName || "?").split(" ").map(p => p[0]).slice(0,2).join("")}</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm" disabled>Upload Photo</Button>
              <div className="text-center">
                <Badge variant={data?.verified ? "default" : "secondary"}>{data?.verified ? "Verified" : "Not Verified"}</Badge>
                <p className="text-sm text-muted-foreground mt-2">Email: {data?.email || "—"}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft md:col-span-2">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>{canEdit ? "Update your details before verification" : "Details are locked after verification"}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form className="space-y-4" onSubmit={onSave}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" value={fullName || data?.fullName || ""} onChange={(e) => setFullName(e.target.value)} disabled={!canEdit} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nationalId">National ID</Label>
                    <div className="flex items-center">
                      <IdCard className="h-4 w-4 mr-2 text-muted-foreground" />
                      <Input id="nationalId" value={nationalId || data?.nationalId || ""} onChange={(e) => setNationalId(e.target.value)} disabled={!canEdit} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <Input id="email" type="email" value={data?.email || ""} disabled />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <Input id="phone" type="tel" value={phone || data?.phone || ""} onChange={(e) => setPhone(e.target.value)} disabled={!canEdit} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                    <Input id="address" value={address || data?.address || ""} onChange={(e) => setAddress(e.target.value)} disabled={!canEdit} />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button variant="hero" type="submit" disabled={!canEdit}>Save Changes</Button>
                  <Button variant="outline" type="button" disabled={!canEdit}>Cancel</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerProfile;
