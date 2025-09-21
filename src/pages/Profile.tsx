import Navigation from "@/components/Navigation";
import FavoritesDialog from "@/components/FavoritesDialog";
import TravelHistoryDialog from "@/components/TravelHistoryDialog";
import LocationUpdateDialog from "@/components/LocationUpdateDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Phone, MapPin, Calendar, Edit, Star, Clock, Route } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com", 
    phone: "+1 (555) 123-4567",
    location: "Downtown, City Center",
    joinDate: "January 2024",
    avatar: ""
  });

  const stats = {
    totalTrips: 127,
    favoriteRoutes: 5,
    totalDistance: "2,340 km",
    avgWaitTime: "4.2 min",
    onTimeRate: "94%"
  };

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              My Profile
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your account and preferences
            </p>
          </div>
          <Button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="btn-hero gap-2"
          >
            <Edit className="h-4 w-4" />
            {isEditing ? "Save Changes" : "Edit Profile"}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <Card className="bus-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Your basic account information and contact details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar and Name */}
                <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={profile.avatar} />
                    <AvatarFallback className="text-2xl">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      {isEditing ? (
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          className="mt-1"
                        />
                      ) : (
                        <p className="text-lg font-semibold mt-1">{profile.name}</p>
                      )}
                    </div>
                    <Badge className="bg-primary text-primary-foreground">
                      SmartBus Member since {profile.joinDate}
                    </Badge>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email Address
                    </Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    ) : (
                      <p className="text-muted-foreground">{profile.email}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone Number
                    </Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    ) : (
                      <p className="text-muted-foreground">{profile.phone}</p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Primary Location
                  </Label>
                  {isEditing ? (
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.location}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Travel Statistics */}
            <Card className="bus-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Route className="h-5 w-5" />
                  Travel Statistics
                </CardTitle>
                <CardDescription>
                  Your SmartBus usage and travel patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {stats.totalTrips}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Trips</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success mb-1">
                      {stats.favoriteRoutes}
                    </div>
                    <div className="text-sm text-muted-foreground">Favorite Routes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning mb-1">
                      {stats.totalDistance}
                    </div>
                    <div className="text-sm text-muted-foreground">Distance Traveled</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-route-primary mb-1">
                      {stats.avgWaitTime}
                    </div>
                    <div className="text-sm text-muted-foreground">Avg Wait Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {stats.onTimeRate}
                    </div>
                    <div className="text-sm text-muted-foreground">On-time Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bus-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <FavoritesDialog>
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Star className="h-4 w-4" />
                    Manage Favorites
                  </Button>
                </FavoritesDialog>
                <TravelHistoryDialog>
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Clock className="h-4 w-4" />
                    View Travel History
                  </Button>
                </TravelHistoryDialog>
                <LocationUpdateDialog>
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <MapPin className="h-4 w-4" />
                    Update Home Location
                  </Button>
                </LocationUpdateDialog>
              </CardContent>
            </Card>

            {/* Account Status */}
            <Card className="bus-card">
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Membership</span>
                  <Badge className="bg-success text-success-foreground">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Notifications</span>
                  <Badge className="bg-primary text-primary-foreground">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Location Access</span>
                  <Badge className="bg-success text-success-foreground">Granted</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bus-card">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Took Bus 42A today</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <span>Added route to favorites</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Set new alert for Bus 25C</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;