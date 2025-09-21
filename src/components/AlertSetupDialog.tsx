import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/contexts/AppContext";
import { Bell } from "lucide-react";

interface AlertSetupDialogProps {
  children: React.ReactNode;
  busNumber?: string;
}

const AlertSetupDialog = ({ children, busNumber = "" }: AlertSetupDialogProps) => {
  const { toast } = useToast();
  const { addAlert } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [alertData, setAlertData] = useState({
    busNumber: busNumber,
    route: "",
    type: "boarding" as "boarding" | "departure",
    stop: "",
    time: "",
    frequency: "weekdays"
  });

  const collegeStops = [
    "Main Gate", "Library Block", "Hostel Complex", "Cafeteria", 
    "Academic Block A", "Academic Block B", "Sports Complex", "Parking Area"
  ];

  const collegeRoutes = [
    "Campus Loop", "Hostel Express", "Library Shuttle", "Sports Route"
  ];

  const handleSave = () => {
    if (!alertData.busNumber || !alertData.route || !alertData.stop || !alertData.time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Create new alert and add to global state
    const newAlert = {
      id: `alert-${Date.now()}`,
      busNumber: alertData.busNumber,
      route: alertData.route,
      type: alertData.type,
      stop: alertData.stop,
      time: alertData.time,
      isActive: true,
      frequency: alertData.frequency
    };

    addAlert(newAlert);

    toast({
      title: "Alert Created Successfully!",
      description: `You'll be notified 5 minutes before ${alertData.type === "boarding" ? "boarding" : "your destination"}.`,
    });
    setIsOpen(false);

    // Reset form
    setAlertData({
      busNumber: busNumber,
      route: "",
      type: "boarding",
      stop: "",
      time: "",
      frequency: "weekdays"
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Set Up Alert
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bus-number">Bus Number</Label>
            <Input
              id="bus-number"
              value={alertData.busNumber}
              onChange={(e) => setAlertData({...alertData, busNumber: e.target.value})}
              placeholder="e.g., 42A"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="route">Route</Label>
            <Select value={alertData.route} onValueChange={(value) => setAlertData({...alertData, route: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select route" />
              </SelectTrigger>
              <SelectContent>
                {collegeRoutes.map((route) => (
                  <SelectItem key={route} value={route}>{route}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Alert Type</Label>
            <RadioGroup 
              value={alertData.type} 
              onValueChange={(value: "boarding" | "departure") => setAlertData({...alertData, type: value})}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="boarding" id="boarding" />
                <Label htmlFor="boarding">Boarding Alert (5 min before bus arrives)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="departure" id="departure" />
                <Label htmlFor="departure">Departure Alert (5 min before destination)</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="stop">Stop</Label>
            <Select value={alertData.stop} onValueChange={(value) => setAlertData({...alertData, stop: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select stop" />
              </SelectTrigger>
              <SelectContent>
                {collegeStops.map((stop) => (
                  <SelectItem key={stop} value={stop}>{stop}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="time">Time</Label>
            <Input
              id="time"
              type="time"
              value={alertData.time}
              onChange={(e) => setAlertData({...alertData, time: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select value={alertData.frequency} onValueChange={(value) => setAlertData({...alertData, frequency: value})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekdays">Weekdays</SelectItem>
                <SelectItem value="weekends">Weekends</SelectItem>
                <SelectItem value="once">Once</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Create Alert
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AlertSetupDialog;