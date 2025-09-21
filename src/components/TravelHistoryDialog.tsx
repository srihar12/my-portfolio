import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, MapPin, Calendar, Route } from "lucide-react";

interface TravelHistoryDialogProps {
  children: React.ReactNode;
}

const TravelHistoryDialog = ({ children }: TravelHistoryDialogProps) => {
  const travelHistory = [
    {
      id: "1",
      date: "2024-01-15",
      time: "08:30 AM",
      busNumber: "42A",
      route: "Campus Loop",
      from: "Main Gate",
      to: "Library Block",
      duration: "12 min",
      status: "completed"
    },
    {
      id: "2", 
      date: "2024-01-15",
      time: "05:45 PM",
      busNumber: "25C",
      route: "Hostel Express",
      from: "Library Block",
      to: "Hostel Complex",
      duration: "18 min",
      status: "completed"
    },
    {
      id: "3",
      date: "2024-01-14",
      time: "09:15 AM",
      busNumber: "18B",
      route: "Academic Shuttle",
      from: "Main Gate",
      to: "Academic Block A",
      duration: "15 min",
      status: "completed"
    },
    {
      id: "4",
      date: "2024-01-14",
      time: "02:30 PM",
      busNumber: "33D",
      route: "Sports Route",
      from: "Academic Block B",
      to: "Sports Complex",
      duration: "10 min",
      status: "completed"
    }
  ];

  const alertHistory = [
    {
      id: "1",
      date: "2024-01-15",
      time: "08:25 AM",
      type: "boarding",
      busNumber: "42A",
      stop: "Main Gate",
      status: "triggered"
    },
    {
      id: "2",
      date: "2024-01-15", 
      time: "05:40 PM",
      type: "boarding",
      busNumber: "25C",
      stop: "Library Block",
      status: "triggered"
    },
    {
      id: "3",
      date: "2024-01-14",
      time: "09:10 AM",
      type: "departure",
      busNumber: "18B",
      stop: "Academic Block A",
      status: "missed"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success text-success-foreground";
      case "triggered": return "bg-primary text-primary-foreground";
      case "missed": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Travel History
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="trips" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="trips">Recent Trips</TabsTrigger>
            <TabsTrigger value="alerts">Alert History</TabsTrigger>
          </TabsList>

          <TabsContent value="trips" className="space-y-3">
            {travelHistory.map((trip) => (
              <div key={trip.id} className="bus-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">{formatDate(trip.date)}</p>
                      <p className="font-semibold">{trip.time}</p>
                    </div>
                    <Badge className="bg-primary text-primary-foreground">
                      Bus {trip.busNumber}
                    </Badge>
                  </div>
                  <Badge className={getStatusColor(trip.status)}>
                    {trip.status}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Route className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{trip.route}</span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{trip.from}</span>
                    </div>
                    <span>→</span>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{trip.to}</span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <Clock className="h-3 w-3" />
                      <span>{trip.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="alerts" className="space-y-3">
            {alertHistory.map((alert) => (
              <div key={alert.id} className="bus-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">{formatDate(alert.date)}</p>
                      <p className="font-semibold">{alert.time}</p>
                    </div>
                    <Badge className="bg-primary text-primary-foreground">
                      Bus {alert.busNumber}
                    </Badge>
                  </div>
                  <Badge className={getStatusColor(alert.status)}>
                    {alert.status}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span className="capitalize">{alert.type} Alert</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{alert.stop}</span>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default TravelHistoryDialog;