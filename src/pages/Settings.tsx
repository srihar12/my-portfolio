import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { 
  Settings as SettingsIcon, 
  Bell, 
  Moon, 
  Sun, 
  Globe, 
  Volume2, 
  MapPin,
  Smartphone,
  Mail,
  MessageSquare,
  Shield,
  Eye,
  Download
} from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/contexts/AppContext";
import * as XLSX from 'xlsx';

const Settings = () => {
  const { toast } = useToast();
  const { buses, alerts } = useApp();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [settings, setSettings] = useState({
    notifications: {
      pushEnabled: true,
      emailEnabled: false,
      smsEnabled: true,
      soundEnabled: true,
      vibrationEnabled: true,
    },
    location: {
      highAccuracy: true,
      backgroundTracking: false,
    },
    display: {
      theme: "light",
      language: "en",
    },
    alerts: {
      boardingTime: 5,
      departureTime: 5,
      soundVolume: 80,
    },
    privacy: {
      shareLocation: true,
      analytics: false,
      crashReports: true,
    }
  });

  // Check for system dark mode preference
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    
    setSettings(prev => ({
      ...prev,
      display: { ...prev.display, theme: newMode ? 'dark' : 'light' }
    }));

    toast({
      title: `${newMode ? 'Dark' : 'Light'} mode enabled`,
      description: "Your theme preference has been saved.",
    });
  };

  const updateSetting = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));

    toast({
      title: "Setting updated",
      description: "Your preference has been saved.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground text-lg">
            Customize your SmartBus experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Notifications Settings */}
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>
                Manage how you receive alerts and updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    Push Notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receive alerts on your device
                  </p>
                </div>
                <Switch
                  checked={settings.notifications.pushEnabled}
                  onCheckedChange={(value) => updateSetting('notifications', 'pushEnabled', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Get updates via email
                  </p>
                </div>
                <Switch
                  checked={settings.notifications.emailEnabled}
                  onCheckedChange={(value) => updateSetting('notifications', 'emailEnabled', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    SMS Alerts
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receive text messages
                  </p>
                </div>
                <Switch
                  checked={settings.notifications.smsEnabled}
                  onCheckedChange={(value) => updateSetting('notifications', 'smsEnabled', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center gap-2">
                    <Volume2 className="h-4 w-4" />
                    Sound & Vibration
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Audio alerts and haptic feedback
                  </p>
                </div>
                <Switch
                  checked={settings.notifications.soundEnabled}
                  onCheckedChange={(value) => updateSetting('notifications', 'soundEnabled', value)}
                />
              </div>

              {/* Sound Volume */}
              {settings.notifications.soundEnabled && (
                <div className="space-y-3">
                  <Label>Alert Volume</Label>
                  <Slider
                    value={[settings.alerts.soundVolume]}
                    onValueChange={(value) => updateSetting('alerts', 'soundVolume', value[0])}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                  <p className="text-sm text-muted-foreground">
                    Current: {settings.alerts.soundVolume}%
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Display & Appearance */}
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Display & Appearance
              </CardTitle>
              <CardDescription>
                Customize the look and feel of the app
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="flex items-center gap-2">
                    {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    Dark Mode
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Switch between light and dark themes
                  </p>
                </div>
                <Switch
                  checked={isDarkMode}
                  onCheckedChange={toggleDarkMode}
                />
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Language
                </Label>
                <Select
                  value={settings.display.language}
                  onValueChange={(value) => updateSetting('display', 'language', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="zh">中文</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Location Settings */}
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Location Services
              </CardTitle>
              <CardDescription>
                Control location access and accuracy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>High Accuracy GPS</Label>
                  <p className="text-sm text-muted-foreground">
                    More precise location for better tracking
                  </p>
                </div>
                <Switch
                  checked={settings.location.highAccuracy}
                  onCheckedChange={(value) => updateSetting('location', 'highAccuracy', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Background Tracking</Label>
                  <p className="text-sm text-muted-foreground">
                    Track location when app is closed
                  </p>
                </div>
                <Switch
                  checked={settings.location.backgroundTracking}
                  onCheckedChange={(value) => updateSetting('location', 'backgroundTracking', value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Alert Timing */}
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Alert Timing
              </CardTitle>
              <CardDescription>
                Customize when you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Boarding Alert (minutes before arrival)</Label>
                <Slider
                  value={[settings.alerts.boardingTime]}
                  onValueChange={(value) => updateSetting('alerts', 'boardingTime', value[0])}
                  min={1}
                  max={15}
                  step={1}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground">
                  Current: {settings.alerts.boardingTime} minutes
                </p>
              </div>

              <div className="space-y-3">
                <Label>Departure Alert (minutes before stop)</Label>
                <Slider
                  value={[settings.alerts.departureTime]}
                  onValueChange={(value) => updateSetting('alerts', 'departureTime', value[0])}
                  min={1}
                  max={15}
                  step={1}
                  className="w-full"
                />
                <p className="text-sm text-muted-foreground">
                  Current: {settings.alerts.departureTime} minutes
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
              </CardTitle>
              <CardDescription>
                Manage your data and privacy preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Share Location Data</Label>
                  <p className="text-sm text-muted-foreground">
                    Help improve service accuracy
                  </p>
                </div>
                <Switch
                  checked={settings.privacy.shareLocation}
                  onCheckedChange={(value) => updateSetting('privacy', 'shareLocation', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Usage Analytics</Label>
                  <p className="text-sm text-muted-foreground">
                    Share anonymous usage data
                  </p>
                </div>
                <Switch
                  checked={settings.privacy.analytics}
                  onCheckedChange={(value) => updateSetting('privacy', 'analytics', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Crash Reports</Label>
                  <p className="text-sm text-muted-foreground">
                    Help us fix bugs and issues
                  </p>
                </div>
                <Switch
                  checked={settings.privacy.crashReports}
                  onCheckedChange={(value) => updateSetting('privacy', 'crashReports', value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card className="bus-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Data Management
              </CardTitle>
              <CardDescription>
                Export, backup, or delete your data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={() => {
                  // Create Excel workbook with multiple sheets
                  const workbook = XLSX.utils.book_new();
                  
                  // Settings sheet
                  const settingsData = [
                    ['Setting Category', 'Setting Name', 'Value'],
                    ['Notifications', 'Push Notifications', settings.notifications.pushEnabled ? 'Enabled' : 'Disabled'],
                    ['Notifications', 'Email Notifications', settings.notifications.emailEnabled ? 'Enabled' : 'Disabled'],
                    ['Notifications', 'SMS Alerts', settings.notifications.smsEnabled ? 'Enabled' : 'Disabled'],
                    ['Notifications', 'Sound & Vibration', settings.notifications.soundEnabled ? 'Enabled' : 'Disabled'],
                    ['Display', 'Theme', settings.display.theme],
                    ['Display', 'Language', settings.display.language],
                    ['Location', 'High Accuracy GPS', settings.location.highAccuracy ? 'Enabled' : 'Disabled'],
                    ['Location', 'Background Tracking', settings.location.backgroundTracking ? 'Enabled' : 'Disabled'],
                    ['Alerts', 'Boarding Alert Time', `${settings.alerts.boardingTime} minutes`],
                    ['Alerts', 'Departure Alert Time', `${settings.alerts.departureTime} minutes`],
                    ['Alerts', 'Sound Volume', `${settings.alerts.soundVolume}%`],
                    ['Privacy', 'Share Location Data', settings.privacy.shareLocation ? 'Enabled' : 'Disabled'],
                    ['Privacy', 'Usage Analytics', settings.privacy.analytics ? 'Enabled' : 'Disabled'],
                    ['Privacy', 'Crash Reports', settings.privacy.crashReports ? 'Enabled' : 'Disabled'],
                  ];
                  const settingsSheet = XLSX.utils.aoa_to_sheet(settingsData);
                  XLSX.utils.book_append_sheet(workbook, settingsSheet, 'Settings');
                  
                  // Buses sheet
                  const busesData = [
                    ['Bus ID', 'Route', 'Number', 'Current Location', 'Next Stop', 'ETA', 'Status', 'Capacity'],
                    ...buses.map(bus => [
                      bus.id,
                      bus.route,
                      bus.number,
                      bus.currentLocation,
                      bus.nextStop,
                      bus.eta,
                      bus.status,
                      bus.capacity
                    ])
                  ];
                  const busesSheet = XLSX.utils.aoa_to_sheet(busesData);
                  XLSX.utils.book_append_sheet(workbook, busesSheet, 'Buses');
                  
                  // Alerts sheet
                  const alertsData = [
                    ['Alert ID', 'Bus Number', 'Route', 'Type', 'Stop', 'Time', 'Status', 'Frequency'],
                    ...alerts.map(alert => [
                      alert.id,
                      alert.busNumber,
                      alert.route,
                      alert.type,
                      alert.stop,
                      alert.time,
                      alert.isActive ? 'Active' : 'Inactive',
                      alert.frequency
                    ])
                  ];
                  const alertsSheet = XLSX.utils.aoa_to_sheet(alertsData);
                  XLSX.utils.book_append_sheet(workbook, alertsSheet, 'Alerts');
                  
                  // Export info sheet
                  const exportInfoData = [
                    ['Export Information'],
                    ['Export Date', new Date().toISOString()],
                    ['App Version', '1.0'],
                    ['Total Buses', buses.length.toString()],
                    ['Total Alerts', alerts.length.toString()],
                  ];
                  const exportInfoSheet = XLSX.utils.aoa_to_sheet(exportInfoData);
                  XLSX.utils.book_append_sheet(workbook, exportInfoSheet, 'Export Info');
                  
                  // Generate Excel file
                  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
                  const dataBlob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                  const url = URL.createObjectURL(dataBlob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = `SmartBus-Data-Export-${new Date().toISOString().split('T')[0]}.xlsx`;
                  link.click();
                  URL.revokeObjectURL(url);
                  
                  toast({
                    title: "Data Exported to Excel",
                    description: "Your complete data has been downloaded as an Excel file.",
                  });
                }}
              >
                <Download className="h-4 w-4" />
                Export My Data
              </Button>
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={() => {
                  // Reset all settings to defaults
                  setSettings({
                    notifications: {
                      pushEnabled: true,
                      emailEnabled: false,
                      smsEnabled: true,
                      soundEnabled: true,
                      vibrationEnabled: true,
                    },
                    location: {
                      highAccuracy: true,
                      backgroundTracking: false,
                    },
                    display: {
                      theme: "light",
                      language: "en",
                    },
                    alerts: {
                      boardingTime: 5,
                      departureTime: 5,
                      soundVolume: 80,
                    },
                    privacy: {
                      shareLocation: true,
                      analytics: false,
                      crashReports: true,
                    }
                  });
                  
                  // Reset theme
                  setIsDarkMode(false);
                  document.documentElement.classList.remove('dark');
                  
                  toast({
                    title: "Preferences Reset",
                    description: "All settings have been restored to defaults.",
                  });
                }}
              >
                <SettingsIcon className="h-4 w-4" />
                Reset Preferences
              </Button>
              <Button 
                variant="destructive" 
                className="w-full gap-2"
                onClick={() => {
                  // Simulate account deletion (in real app, this would call backend)
                  if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
                    toast({
                      title: "Account Deletion Requested",
                      description: "Your account deletion request has been processed. You will receive a confirmation email.",
                      variant: "destructive"
                    });
                    
                    // In a real app, you would redirect to login or show a goodbye page
                    setTimeout(() => {
                      window.location.href = "/";
                    }, 2000);
                  }
                }}
              >
                <Shield className="h-4 w-4" />
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;