import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, Calendar } from "lucide-react";

const FarmerProfile = () => {
  return (
    <DashboardLayout role="farmer">
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold text-foreground">My Profile</h2>
          <p className="text-muted-foreground mt-1">Manage your farm information and settings</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-soft md:col-span-1">
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <Avatar className="h-32 w-32">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-2xl">JD</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">Upload Photo</Button>
              <div className="text-center">
                <Badge variant="secondary">Verified Farmer</Badge>
                <p className="text-sm text-muted-foreground mt-2">Member since Jan 2024</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft md:col-span-2">
            <CardHeader>
              <CardTitle>Farm Information</CardTitle>
              <CardDescription>Update your farm details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="farm-name">Farm Name</Label>
                  <Input id="farm-name" defaultValue="Green Valley Farm" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                  <Input id="email" type="email" defaultValue="john@greenvalley.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                  <Input id="phone" type="tel" defaultValue="+1 234 567 8900" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  <Input id="location" defaultValue="California, USA" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Farm Description</Label>
                <Textarea 
                  id="description" 
                  rows={4}
                  defaultValue="We are a family-owned organic farm specializing in sustainable agriculture. Our focus is on producing high-quality vegetables and fruits using eco-friendly farming practices."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="size">Farm Size (acres)</Label>
                <Input id="size" type="number" defaultValue="150" />
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="hero">Save Changes</Button>
                <Button variant="outline">Cancel</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FarmerProfile;
