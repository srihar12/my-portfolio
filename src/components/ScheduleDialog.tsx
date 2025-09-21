import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, MapPin } from "lucide-react";

interface ScheduleDialogProps {
  children: React.ReactNode;
}

const ScheduleDialog = ({ children }: ScheduleDialogProps) => {
  const scheduleData = {
    "Campus Loop": [
      { time: "07:30", stops: ["Main Gate", "Library Block", "Cafeteria", "Academic Block A"], status: "active" },
      { time: "08:30", stops: ["Main Gate", "Library Block", "Cafeteria", "Academic Block A"], status: "active" },
      { time: "09:30", stops: ["Main Gate", "Library Block", "Cafeteria", "Academic Block A"], status: "delayed" },
      { time: "10:30", stops: ["Main Gate", "Library Block", "Cafeteria", "Academic Block A"], status: "upcoming" },
      { time: "11:30", stops: ["Main Gate", "Library Block", "Cafeteria", "Academic Block A"], status: "upcoming" }
    ],
    "Hostel Express": [
      { time: "06:45", stops: ["Hostel Complex", "Cafeteria", "Main Gate"], status: "active" },
      { time: "08:00", stops: ["Hostel Complex", "Cafeteria", "Main Gate"], status: "active" },
      { time: "17:00", stops: ["Main Gate", "Cafeteria", "Hostel Complex"], status: "upcoming" },
      { time: "18:30", stops: ["Main Gate", "Cafeteria", "Hostel Complex"], status: "upcoming" },
      { time: "20:00", stops: ["Main Gate", "Cafeteria", "Hostel Complex"], status: "upcoming" }
    ],
    "Library Shuttle": [
      { time: "08:15", stops: ["Academic Block B", "Library Block", "Academic Block A"], status: "active" },
      { time: "10:15", stops: ["Academic Block B", "Library Block", "Academic Block A"], status: "upcoming" },
      { time: "14:15", stops: ["Academic Block B", "Library Block", "Academic Block A"], status: "upcoming" },
      { time: "16:15", stops: ["Academic Block B", "Library Block", "Academic Block A"], status: "upcoming" }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success text-success-foreground";
      case "delayed": return "bg-warning text-warning-foreground";
      case "upcoming": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "Running";
      case "delayed": return "Delayed";
      case "upcoming": return "Upcoming";
      default: return "Unknown";
    }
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
            College Bus Schedule
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="Campus Loop" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="Campus Loop">Campus Loop</TabsTrigger>
            <TabsTrigger value="Hostel Express">Hostel Express</TabsTrigger>
            <TabsTrigger value="Library Shuttle">Library Shuttle</TabsTrigger>
          </TabsList>

          {Object.entries(scheduleData).map(([route, schedule]) => (
            <TabsContent key={route} value={route} className="space-y-3">
              {schedule.map((trip, index) => (
                <div key={index} className="bus-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-primary">{trip.time}</span>
                      <Badge className={getStatusColor(trip.status)}>
                        {getStatusText(trip.status)}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <div className="flex items-center gap-1">
                      {trip.stops.map((stop, stopIndex) => (
                        <span key={stopIndex}>
                          {stop}
                          {stopIndex < trip.stops.length - 1 && (
                            <span className="mx-2">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleDialog;