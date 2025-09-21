import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Star, Plus, Trash2, Search } from "lucide-react";

interface FavoritesDialogProps {
  children: React.ReactNode;
}

const FavoritesDialog = ({ children }: FavoritesDialogProps) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([
    { id: "1", type: "route", name: "Campus Loop", details: "Bus 42A • Main Gate → Library" },
    { id: "2", type: "stop", name: "Library Block", details: "Buses: 42A, 18B, 25C" },
    { id: "3", type: "route", name: "Hostel Express", details: "Bus 25C • Hostel → Main Gate" }
  ]);

  const availableItems = [
    { id: "4", type: "route", name: "Sports Route", details: "Bus 33D • Sports Complex Loop" },
    { id: "5", type: "stop", name: "Cafeteria", details: "Buses: 42A, 18B" },
    { id: "6", type: "route", name: "Academic Shuttle", details: "Bus 18B • Academic Blocks" }
  ];

  const addToFavorites = (item: any) => {
    setFavorites(prev => [...prev, { ...item, id: Date.now().toString() }]);
    toast({
      title: "Added to Favorites",
      description: `${item.name} has been added to your favorites.`,
    });
  };

  const removeFromFavorites = (id: string) => {
    const item = favorites.find(f => f.id === id);
    setFavorites(prev => prev.filter(f => f.id !== id));
    toast({
      title: "Removed from Favorites",
      description: `${item?.name} has been removed from your favorites.`,
    });
  };

  const filteredFavorites = favorites.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAvailable = availableItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !favorites.some(fav => fav.name === item.name)
  );

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Manage Favorites
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search routes and stops..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Current Favorites */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Your Favorites ({favorites.length})
            </h4>
            {filteredFavorites.length > 0 ? (
              filteredFavorites.map((item) => (
                <div key={item.id} className="bus-card p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Star className="h-4 w-4 text-warning fill-current" />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.details}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.type}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromFavorites(item.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-4">
                {searchTerm ? "No matching favorites" : "No favorites yet"}
              </p>
            )}
          </div>

          {/* Available to Add */}
          {filteredAvailable.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Add to Favorites
              </h4>
              {filteredAvailable.map((item) => (
                <div key={item.id} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Star className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.details}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.type}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => addToFavorites(item)}
                      className="text-primary hover:text-primary"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Button onClick={() => setIsOpen(false)} className="w-full">
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FavoritesDialog;