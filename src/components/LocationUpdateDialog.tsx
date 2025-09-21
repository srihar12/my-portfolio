import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Navigation } from "lucide-react";

interface LocationUpdateDialogProps {
  children: React.ReactNode;
}

const LocationUpdateDialog = ({ children }: LocationUpdateDialogProps) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [locationData, setLocationData] = useState({
    homeStop: "Main Gate",
    workStop: "Library Block",
    customLocation: "",
    preferredRoute: "Campus Loop"
  });

  const collegeStops = [
    "Main Gate", "Library Block", "Hostel Complex", "Cafeteria", 
    "Academic Block A", "Academic Block B", "Sports Complex", "Parking Area",
    "Admin Block", "Auditorium", "Medical Center"
  ];

  const routes = [
    "Campus Loop", "Hostel Express", "Library Shuttle", "Sports Route"
  ];

  const handleSave = () => {
    toast({
      title: "Location Updated",
      description: "Your home and preferred locations have been saved successfully.",
    });
    setIsOpen(false);
  };

  const detectCurrentLocation = () => {
    // Simulate location detection
    toast({
      title: "Location Detected",
      description: "Your current location has been detected as 'Near Academic Block B'.",
    });
    setLocationData(prev => ({
      ...prev,
      customLocation: "Near Academic Block B"
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Update Location Preferences
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="home-stop">Home/Primary Stop</Label>
            <Select 
              value={locationData.homeStop} 
              onValueChange={(value) => setLocationData({...locationData, homeStop: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your home stop" />
              </SelectTrigger>
              <SelectContent>
                {collegeStops.map((stop) => (
                  <SelectItem key={stop} value={stop}>{stop}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="work-stop">Work/Study Stop</Label>
            <Select 
              value={locationData.workStop} 
              onValueChange={(value) => setLocationData({...locationData, workStop: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your work/study stop" />
              </SelectTrigger>
              <SelectContent>
                {collegeStops.map((stop) => (
                  <SelectItem key={stop} value={stop}>{stop}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="preferred-route">Preferred Route</Label>
            <Select 
              value={locationData.preferredRoute} 
              onValueChange={(value) => setLocationData({...locationData, preferredRoute: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select preferred route" />
              </SelectTrigger>
              <SelectContent>
                {routes.map((route) => (
                  <SelectItem key={route} value={route}>{route}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="custom-location">Custom Location (Optional)</Label>
            <div className="flex gap-2">
              <Input
                id="custom-location"
                value={locationData.customLocation}
                onChange={(e) => setLocationData({...locationData, customLocation: e.target.value})}
                placeholder="Enter custom location"
              />
              <Button variant="outline" onClick={detectCurrentLocation}>
                <Navigation className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Use the location button to detect your current position
            </p>
          </div>

          <div className="bg-muted/50 p-3 rounded-lg">
            <h4 className="font-medium text-sm mb-2">Location Summary</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Home: {locationData.homeStop}</p>
              <p>Work/Study: {locationData.workStop}</p>
              <p>Route: {locationData.preferredRoute}</p>
              {locationData.customLocation && (
                <p>Custom: {locationData.customLocation}</p>
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LocationUpdateDialog;