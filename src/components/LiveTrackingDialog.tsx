import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Clock, Users } from "lucide-react";

interface LiveTrackingDialogProps {
  children: React.ReactNode;
  bus: {
    id: string;
    route: string;
    number: string;
    currentLocation: string;
    nextStop: string;
    eta: string;
    status: string;
    capacity: number;
  };
}

const LiveTrackingDialog = ({ children, bus }: LiveTrackingDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const routeStops = [
    { name: "Main Gate", status: "completed", time: "08:00", current: false },
    { name: "Library Block", status: "completed", time: "08:05", current: false },
    { name: "Cafeteria", status: "current", time: "08:10", current: true },
    { name: "Academic Block A", status: "upcoming", time: "08:15", current: false },
    { name: "Academic Block B", status: "upcoming", time: "08:20", current: false },
    { name: "Sports Complex", status: "upcoming", time: "08:25", current: false }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success text-success-foreground";
      case "current": return "bg-primary text-primary-foreground";
      case "upcoming": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Live Tracking - Bus {bus.number}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Bus Status Card */}
          <div className="bus-card p-4 bg-primary/5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-lg">{bus.route}</h3>
              <Badge className="bg-success text-success-foreground">
                {bus.status === "active" ? "Running" : bus.status}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-muted-foreground">Current Location</p>
                  <p className="font-medium">{bus.currentLocation}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-muted-foreground">Next Stop</p>
                  <p className="font-medium">{bus.nextStop} ({bus.eta})</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-muted-foreground">Capacity</p>
                  <p className="font-medium">{bus.capacity}% Full</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mock Map Placeholder */}
          <div className="bus-card p-4 bg-muted/20 min-h-[200px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Live Map View</p>
              <p className="text-sm text-muted-foreground">GPS tracking would appear here</p>
            </div>
          </div>

          {/* Route Progress */}
          <div className="space-y-3">
            <h4 className="font-semibold">Route Progress</h4>
            {routeStops.map((stop, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${
                  stop.status === "completed" ? "bg-success" :
                  stop.status === "current" ? "bg-primary" : "bg-muted"
                }`} />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className={`font-medium ${stop.current ? "text-primary" : ""}`}>
                      {stop.name}
                    </span>
                    <span className="text-sm text-muted-foreground">{stop.time}</span>
                  </div>
                  {stop.current && (
                    <p className="text-sm text-primary">Current location</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Close
            </Button>
            <Button className="flex-1">
              Set Alert
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LiveTrackingDialog;