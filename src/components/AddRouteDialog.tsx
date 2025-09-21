import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/contexts/AppContext";
import { Plus, Trash2 } from "lucide-react";

interface AddRouteDialogProps {
  children: React.ReactNode;
}

const AddRouteDialog = ({ children }: AddRouteDialogProps) => {
  const { toast } = useToast();
  const { addRoute } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [routeData, setRouteData] = useState({
    busNumber: "",
    routeName: "",
    stops: [""],
    startTime: "",
    endTime: "",
    frequency: "30"
  });

  const collegeStops = [
    "Main Gate", "Library Block", "Hostel Complex", "Cafeteria", 
    "Academic Block A", "Academic Block B", "Sports Complex", "Parking Area",
    "Admin Block", "Auditorium", "Medical Center"
  ];

  const addStop = () => {
    setRouteData(prev => ({
      ...prev,
      stops: [...prev.stops, ""]
    }));
  };

  const removeStop = (index: number) => {
    if (routeData.stops.length > 1) {
      setRouteData(prev => ({
        ...prev,
        stops: prev.stops.filter((_, i) => i !== index)
      }));
    }
  };

  const updateStop = (index: number, value: string) => {
    setRouteData(prev => ({
      ...prev,
      stops: prev.stops.map((stop, i) => i === index ? value : stop)
    }));
  };

  const handleSave = () => {
    if (!routeData.busNumber || !routeData.routeName || !routeData.startTime || !routeData.endTime) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const validStops = routeData.stops.filter(stop => stop.trim() !== "");
    if (validStops.length < 2) {
      toast({
        title: "Invalid Route",
        description: "Please add at least 2 stops for the route.",
        variant: "destructive"
      });
      return;
    }

    // Add route to global state
    addRoute({
      busNumber: routeData.busNumber,
      routeName: routeData.routeName,
      stops: validStops,
      startTime: routeData.startTime,
      endTime: routeData.endTime,
      frequency: routeData.frequency
    });

    toast({
      title: "Route Added Successfully!",
      description: `Bus ${routeData.busNumber} - ${routeData.routeName} has been added and is now available in the dashboard.`,
    });
    setIsOpen(false);
    
    // Reset form
    setRouteData({
      busNumber: "",
      routeName: "",
      stops: [""],
      startTime: "",
      endTime: "",
      frequency: "30"
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Bus Route
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bus-number">Bus Number*</Label>
              <Input
                id="bus-number"
                value={routeData.busNumber}
                onChange={(e) => setRouteData({...routeData, busNumber: e.target.value})}
                placeholder="e.g., 42A"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="route-name">Route Name*</Label>
              <Input
                id="route-name"
                value={routeData.routeName}
                onChange={(e) => setRouteData({...routeData, routeName: e.target.value})}
                placeholder="e.g., Campus Loop"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Route Stops* (in order)</Label>
            {routeData.stops.map((stop, index) => (
              <div key={index} className="flex gap-2">
                <Select 
                  value={stop} 
                  onValueChange={(value) => updateStop(index, value)}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder={`Stop ${index + 1}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {collegeStops.map((stopName) => (
                      <SelectItem key={stopName} value={stopName}>
                        {stopName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {routeData.stops.length > 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeStop(index)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            
            <Button variant="outline" onClick={addStop} className="w-full gap-2">
              <Plus className="h-4 w-4" />
              Add Stop
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time">Start Time*</Label>
              <Input
                id="start-time"
                type="time"
                value={routeData.startTime}
                onChange={(e) => setRouteData({...routeData, startTime: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="end-time">End Time*</Label>
              <Input
                id="end-time"
                type="time"
                value={routeData.endTime}
                onChange={(e) => setRouteData({...routeData, endTime: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency (minutes)</Label>
            <Select 
              value={routeData.frequency} 
              onValueChange={(value) => setRouteData({...routeData, frequency: value})}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">Every 15 minutes</SelectItem>
                <SelectItem value="30">Every 30 minutes</SelectItem>
                <SelectItem value="45">Every 45 minutes</SelectItem>
                <SelectItem value="60">Every hour</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Add Route
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddRouteDialog;