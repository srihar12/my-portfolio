import Navigation from "@/components/Navigation";
import BusCard from "@/components/BusCard";
import AlertSetupDialog from "@/components/AlertSetupDialog";
import NearestStopDialog from "@/components/NearestStopDialog";
import ScheduleDialog from "@/components/ScheduleDialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Clock, Route, Bell } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import busTrackingImg from "@/assets/bus-tracking.jpg";


const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { buses } = useApp();

  const filteredBuses = buses.filter(bus =>
    bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.currentLocation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCount = buses.filter(bus => bus.status === "active").length;
  const delayedCount = buses.filter(bus => bus.status === "delayed").length;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Welcome to SmartBus
          </h1>
          <p className="text-muted-foreground text-lg">
            Track your buses in real-time and never miss your ride again.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Route className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">{buses.length}</span>
            </div>
            <p className="text-muted-foreground">Total Routes</p>
          </div>
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="h-8 w-8 text-success" />
              <span className="text-2xl font-bold">{activeCount}</span>
            </div>
            <p className="text-muted-foreground">Active Buses</p>
          </div>
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <MapPin className="h-8 w-8 text-warning" />
              <span className="text-2xl font-bold">{delayedCount}</span>
            </div>
            <p className="text-muted-foreground">Delayed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Map Section */}
          <div className="lg:col-span-2">
            <div className="bus-card h-96 relative overflow-hidden">
              <div className="absolute top-4 left-4 z-10">
                <Badge className="bg-primary text-primary-foreground">
                  Live Tracking
                </Badge>
              </div>
              <img 
                src={busTrackingImg} 
                alt="Bus tracking map" 
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">Real-time Bus Locations</h3>
                <p className="opacity-90">Track all buses on interactive map</p>
              </div>
            </div>
          </div>

          {/* Bus List Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Active Buses</h2>
              
              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search buses, routes, or stops..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Bus Cards */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredBuses.map((bus) => (
                <BusCard key={bus.id} bus={bus} />
              ))}
              {filteredBuses.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No buses found matching your search.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bus-card">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-4">
            <AlertSetupDialog busNumber="42A">
              <Button variant="outline" className="gap-2">
                <Bell className="h-4 w-4" />
                Set Alert for Bus 42A
              </Button>
            </AlertSetupDialog>
            <NearestStopDialog>
              <Button variant="outline" className="gap-2">
                <MapPin className="h-4 w-4" />
                Find Nearest Stop
              </Button>
            </NearestStopDialog>
            <ScheduleDialog>
              <Button variant="outline" className="gap-2">
                <Clock className="h-4 w-4" />
                View Schedule
              </Button>
            </ScheduleDialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;