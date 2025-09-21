import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AlertSetupDialog from "@/components/AlertSetupDialog";
import LiveTrackingDialog from "@/components/LiveTrackingDialog";
import { MapPin, Clock, Users, Bell, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import busIcon from "@/assets/bus-icon.jpg";

interface Bus {
  id: string;
  route: string;
  number: string;
  currentLocation: string;
  nextStop: string;
  eta: string;
  status: "active" | "delayed" | "stopped";
  capacity: number;
}

interface BusCardProps {
  bus: Bus;
}

const BusCard = ({ bus }: BusCardProps) => {
  const { toast } = useToast();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "status-active";
      case "delayed":
        return "status-delayed";
      case "stopped":
        return "status-stopped";
      default:
        return "bg-muted";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "On Time";
      case "delayed":
        return "Delayed";
      case "stopped":
        return "At Stop";
      default:
        return "Unknown";
    }
  };

  const handleSetAlert = () => {
    toast({
      title: "Alert Set Successfully",
      description: `You'll be notified 5 minutes before Bus ${bus.number} arrives.`,
    });
  };

  const handleAddFavorite = () => {
    toast({
      title: "Added to Favorites",
      description: `Bus ${bus.number} - ${bus.route} saved to your favorites.`,
    });
  };

  return (
    <div className="bus-card space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={busIcon} 
            alt="Bus" 
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg">Bus {bus.number}</h3>
              <Badge className={`text-xs ${getStatusColor(bus.status)}`}>
                {getStatusText(bus.status)}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{bus.route}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleAddFavorite}
          className="text-muted-foreground hover:text-primary"
        >
          <Star className="h-4 w-4" />
        </Button>
      </div>

      {/* Location Info */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">Current:</span>
          <span className="font-medium">{bus.currentLocation}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-route-primary" />
          <span className="text-muted-foreground">Next:</span>
          <span className="font-medium">{bus.nextStop}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-warning" />
          <span className="font-medium">{bus.eta}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{bus.capacity}% capacity</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-border">
        <AlertSetupDialog busNumber={bus.number}>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 gap-2"
          >
            <Bell className="h-4 w-4" />
            Set Alert
          </Button>
        </AlertSetupDialog>
        <LiveTrackingDialog bus={bus}>
          <Button variant="outline" size="sm" className="gap-2">
            <MapPin className="h-4 w-4" />
            Track
          </Button>
        </LiveTrackingDialog>
      </div>
    </div>
  );
};

export default BusCard;