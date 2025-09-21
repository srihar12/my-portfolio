import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Bus {
  id: string;
  route: string;
  number: string;
  currentLocation: string;
  nextStop: string;
  eta: string;
  status: 'active' | 'delayed' | 'stopped';
  capacity: number;
}

interface Alert {
  id: string;
  busNumber: string;
  route: string;
  type: 'boarding' | 'departure';
  stop: string;
  time: string;
  isActive: boolean;
  frequency: string;
}

interface RouteData {
  busNumber: string;
  routeName: string;
  stops: string[];
  startTime: string;
  endTime: string;
  frequency: string;
}

interface AppContextType {
  buses: Bus[];
  alerts: Alert[];
  addBus: (bus: Bus) => void;
  addAlert: (alert: Alert) => void;
  updateAlert: (alertId: string, updates: Partial<Alert>) => void;
  deleteAlert: (alertId: string) => void;
  addRoute: (route: RouteData) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [buses, setBuses] = useState<Bus[]>([
    {
      id: "BUS-001",
      route: "Downtown Express",
      number: "42A",
      currentLocation: "5th Avenue & Main St",
      nextStop: "Central Station",
      eta: "3 min",
      status: "active" as const,
      capacity: 75
    },
    {
      id: "BUS-002", 
      route: "University Line",
      number: "18B",
      currentLocation: "Campus Gate 2",
      nextStop: "Library Square", 
      eta: "8 min",
      status: "delayed" as const,
      capacity: 90
    },
    {
      id: "BUS-003",
      route: "Shopping District",
      number: "25C", 
      currentLocation: "Mall Entrance",
      nextStop: "Fashion Plaza",
      eta: "2 min",
      status: "active" as const,
      capacity: 60
    },
    {
      id: "BUS-004",
      route: "Residential Loop", 
      number: "33D",
      currentLocation: "Oakwood & Pine",
      nextStop: "Community Center",
      eta: "15 min", 
      status: "stopped" as const,
      capacity: 45
    }
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "alert-1",
      busNumber: "42A",
      route: "Downtown Express",
      type: "boarding",
      stop: "Central Station",
      time: "8:15 AM",
      isActive: true,
      frequency: "Weekdays"
    },
    {
      id: "alert-2", 
      busNumber: "25C",
      route: "Shopping District",
      type: "departure",
      stop: "Mall Entrance",
      time: "6:30 PM",
      isActive: true,
      frequency: "Daily"
    },
    {
      id: "alert-3",
      busNumber: "18B", 
      route: "University Line",
      type: "boarding",
      stop: "Library Square",
      time: "9:00 AM",
      isActive: false,
      frequency: "Weekdays"
    }
  ]);

  const addBus = (bus: Bus) => {
    setBuses(prev => [...prev, bus]);
  };

  const addAlert = (alert: Alert) => {
    setAlerts(prev => [...prev, alert]);
  };

  const updateAlert = (alertId: string, updates: Partial<Alert>) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, ...updates }
        : alert
    ));
  };

  const deleteAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const addRoute = (route: RouteData) => {
    const newBus: Bus = {
      id: `BUS-${Date.now()}`,
      route: route.routeName,
      number: route.busNumber,
      currentLocation: route.stops[0] || "Starting Point",
      nextStop: route.stops[1] || "Next Stop",
      eta: "5 min",
      status: "active" as const,
      capacity: Math.floor(Math.random() * 50) + 30
    };
    addBus(newBus);
  };

  return (
    <AppContext.Provider value={{
      buses,
      alerts,
      addBus,
      addAlert,
      updateAlert,
      deleteAlert,
      addRoute
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};