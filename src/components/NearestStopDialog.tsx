import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Navigation } from "lucide-react";

interface NearestStopDialogProps {
  children: React.ReactNode;
}

const NearestStopDialog = ({ children }: NearestStopDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const nearbyStops = [
    { name: "Main Gate", distance: "150m", buses: ["42A", "25C"], eta: "2 min" },
    { name: "Library Block", distance: "300m", buses: ["18B", "33D"], eta: "5 min" },
    { name: "Cafeteria", distance: "450m", buses: ["42A", "18B"], eta: "7 min" },
    { name: "Academic Block A", distance: "600m", buses: ["25C", "33D"], eta: "10 min" }
  ];

  const findNearestStop = () => {
    setLoading(true);
    // Simulate location detection
    setTimeout(() => {
      setLocation("Near Academic Block B");
      setLoading(false);
    }, 2000);
  };

  useEffect(() => {
    if (isOpen) {
      findNearestStop();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Nearest College Bus Stops
          </DialogTitle>
        </DialogHeader>
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-2">Finding your location...</span>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Your location: {location}</span>
            </div>

            <div className="space-y-3">
              {nearbyStops.map((stop, index) => (
                <div key={index} className="bus-card p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{stop.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {stop.distance}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {stop.eta} walk
                        </span>
                      </div>
                      <div className="flex gap-1 mt-2">
                        {stop.buses.map(bus => (
                          <span key={bus} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                            Bus {bus}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Navigate
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={() => setIsOpen(false)} className="w-full">
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default NearestStopDialog;