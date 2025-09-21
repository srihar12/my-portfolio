import Navigation from "@/components/Navigation";
import BusCard from "@/components/BusCard";
import AddRouteDialog from "@/components/AddRouteDialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Star, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";

const MyBuses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { buses } = useApp();

  // Sample favorite buses (first 2 buses from context)
  const favoriteBuses = buses.slice(0, 2);

  // Sample recent buses (remaining buses from context)  
  const recentBuses = buses.slice(2);

  const filteredFavorites = favoriteBuses.filter(bus =>
    bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRecent = recentBuses.filter(bus =>
    bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bus.number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              My Buses
            </h1>
            <p className="text-muted-foreground text-lg">
              Your favorite routes and recent travels
            </p>
          </div>
          <AddRouteDialog>
            <Button className="btn-hero gap-2">
              <Plus className="h-4 w-4" />
              Add Route
            </Button>
          </AddRouteDialog>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search your buses and routes..."
            className="pl-10 max-w-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="all" className="gap-2">
              <MapPin className="h-4 w-4" />
              All Buses
            </TabsTrigger>
            <TabsTrigger value="favorites" className="gap-2">
              <Star className="h-4 w-4" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="recent" className="gap-2">
              <Clock className="h-4 w-4" />
              Recent
            </TabsTrigger>
          </TabsList>

          {/* All Buses Tab */}
          <TabsContent value="all" className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">All Available Buses</h2>
              <span className="text-sm text-muted-foreground">
                ({buses.filter(bus =>
                  bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  bus.number.toLowerCase().includes(searchTerm.toLowerCase())
                ).length} buses)
              </span>
            </div>
            
            {buses.filter(bus =>
              bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
              bus.number.toLowerCase().includes(searchTerm.toLowerCase())
            ).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {buses.filter(bus =>
                  bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  bus.number.toLowerCase().includes(searchTerm.toLowerCase())
                ).map((bus) => (
                  <BusCard key={bus.id} bus={bus} />
                ))}
              </div>
            ) : (
              <div className="bus-card text-center py-12">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No buses found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or add new routes
                </p>
                <AddRouteDialog>
                  <Button variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Route
                  </Button>
                </AddRouteDialog>
              </div>
            )}
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Favorite Routes</h2>
              <span className="text-sm text-muted-foreground">
                ({filteredFavorites.length} buses)
              </span>
            </div>
            
            {filteredFavorites.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFavorites.map((bus) => (
                  <BusCard key={bus.id} bus={bus} />
                ))}
              </div>
            ) : (
              <div className="bus-card text-center py-12">
                <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No favorite buses yet</h3>
                <p className="text-muted-foreground mb-4">
                  Add buses to your favorites for quick access
                </p>
                <Button variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Browse Buses
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Recent Tab */}
          <TabsContent value="recent" className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Recent Travels</h2>
              <span className="text-sm text-muted-foreground">
                ({filteredRecent.length} buses)
              </span>
            </div>
            
            {filteredRecent.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecent.map((bus) => (
                  <BusCard key={bus.id} bus={bus} />
                ))}
              </div>
            ) : (
              <div className="bus-card text-center py-12">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No recent travels</h3>
                <p className="text-muted-foreground mb-4">
                  Your recent bus trips will appear here
                </p>
                <Button variant="outline" className="gap-2">
                  <MapPin className="h-4 w-4" />
                  Plan a Trip
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bus-card text-center">
            <h3 className="text-2xl font-bold text-primary mb-1">
              {favoriteBuses.length}
            </h3>
            <p className="text-muted-foreground">Favorite Routes</p>
          </div>
          <div className="bus-card text-center">
            <h3 className="text-2xl font-bold text-success mb-1">24</h3>
            <p className="text-muted-foreground">Trips This Month</p>
          </div>
          <div className="bus-card text-center">
            <h3 className="text-2xl font-bold text-warning mb-1">5 min</h3>
            <p className="text-muted-foreground">Avg Wait Time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBuses;