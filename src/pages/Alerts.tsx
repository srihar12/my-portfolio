import Navigation from "@/components/Navigation";
import AlertSetupDialog from "@/components/AlertSetupDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Bell, Clock, MapPin, Plus, Settings, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/contexts/AppContext";

const Alerts = () => {
  const { toast } = useToast();
  const { alerts, updateAlert, deleteAlert: removeAlert } = useApp();

  const toggleAlert = (alertId: string) => {
    const alert = alerts.find(a => a.id === alertId);
    if (alert) {
      updateAlert(alertId, { isActive: !alert.isActive });
      toast({
        title: alert.isActive ? "Alert Disabled" : "Alert Enabled",
        description: `${alert.busNumber} ${alert.type} alert ${alert.isActive ? 'disabled' : 'enabled'}.`,
      });
    }
  };

  const deleteAlert = (alertId: string) => {
    removeAlert(alertId);
    toast({
      title: "Alert Deleted",
      description: "The alert has been removed successfully.",
    });
  };

  const getTypeIcon = (type: string) => {
    return type === "boarding" ? <MapPin className="h-4 w-4" /> : <Clock className="h-4 w-4" />;
  };

  const getTypeColor = (type: string) => {
    return type === "boarding" ? "bg-primary" : "bg-warning";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Smart Alerts
            </h1>
            <p className="text-muted-foreground text-lg">
              Get notified 5 minutes before your bus arrives or departs
            </p>
          </div>
          <AlertSetupDialog>
            <Button className="btn-hero gap-2">
              <Plus className="h-4 w-4" />
              New Alert
            </Button>
          </AlertSetupDialog>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Bell className="h-6 w-6 text-primary" />
              <span className="text-2xl font-bold">{alerts.length}</span>
            </div>
            <p className="text-muted-foreground">Total Alerts</p>
          </div>
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="h-6 w-6 text-success" />
              <span className="text-2xl font-bold">
                {alerts.filter(a => a.isActive).length}
              </span>
            </div>
            <p className="text-muted-foreground">Active</p>
          </div>
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <MapPin className="h-6 w-6 text-warning" />
              <span className="text-2xl font-bold">
                {alerts.filter(a => a.type === "boarding").length}
              </span>
            </div>
            <p className="text-muted-foreground">Boarding Alerts</p>
          </div>
          <div className="bus-card text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Settings className="h-6 w-6 text-muted-foreground" />
              <span className="text-2xl font-bold">
                {alerts.filter(a => a.type === "departure").length}
              </span>
            </div>
            <p className="text-muted-foreground">Departure Alerts</p>
          </div>
        </div>

        {/* Alert Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Boarding Alerts
              </CardTitle>
              <CardDescription>
                Get notified 5 minutes before your bus arrives at your boarding stop
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Perfect for morning commutes</p>
                <p>• Never miss your bus again</p>
                <p>• Works with GPS tracking</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-warning" />
                Departure Alerts
              </CardTitle>
              <CardDescription>
                Get notified 5 minutes before your destination stop
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Perfect for long journeys</p>
                <p>• Never miss your stop</p>
                <p>• Audio alerts available</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Alerts */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Your Alerts</h2>
          
          {alerts.length > 0 ? (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <Card key={alert.id} className="bus-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Badge className={`${getTypeColor(alert.type)} text-white gap-1`}>
                            {getTypeIcon(alert.type)}
                            {alert.type === "boarding" ? "Boarding" : "Departure"}
                          </Badge>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-lg">
                              Bus {alert.busNumber}
                            </h3>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-muted-foreground">{alert.route}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {alert.stop}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {alert.time}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {alert.frequency}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {alert.isActive ? "Active" : "Inactive"}
                          </span>
                          <Switch
                            checked={alert.isActive}
                            onCheckedChange={() => toggleAlert(alert.id)}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteAlert(alert.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="bus-card text-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No alerts set up yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first alert to get notified about bus arrivals and departures
              </p>
              <Button className="btn-hero gap-2">
                <Plus className="h-4 w-4" />
                Create Alert
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Alerts;