import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useAuth } from "@/context/AuthContext";
import { 
  Activity, 
  FileText, 
  Settings, 
  Home, 
  ClipboardList,
  BarChart3,
  LogOut,
  Menu,
  Shield
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const patientNavigation = [
  { title: "Home", url: createPageUrl("Home"), icon: Home },
  { title: "New Assessment", url: createPageUrl("NewAssessment"), icon: Activity },
  { title: "History", url: createPageUrl("History"), icon: FileText },
  { title: "Settings", url: createPageUrl("Settings"), icon: Settings },
];

const clinicianNavigation = [
  { title: "Clinical Dashboard", url: createPageUrl("ClinicalDashboard"), icon: ClipboardList },
  { title: "Analytics", url: createPageUrl("Analytics"), icon: BarChart3 },
  { title: "Patient View", url: createPageUrl("Home"), icon: Home },
];

export default function Layout({ children }) {
  const location = useLocation();
  const { user, loading, logout } = useAuth();

  const isClinicianView = location.pathname.includes('Clinical') || location.pathname.includes('Analytics');
  const navigation = user?.role === 'admin' && isClinicianView ? clinicianNavigation : patientNavigation;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-white">
        <Sidebar className="border-r border-gray-200 bg-white">
          <SidebarHeader className="border-b border-gray-100 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-gray-900">Arogya AI</h2>
                <p className="text-xs text-gray-500">Health Assistant</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                {isClinicianView ? 'Clinical Tools' : 'Your Health'}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`transition-all duration-200 rounded-xl mb-1 ${
                          location.pathname === item.url 
                            ? 'bg-blue-50 text-blue-700' 
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {user?.role === 'admin' && (
              <SidebarGroup className="mt-6">
                <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                  Access Level
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <div className="px-3 py-2">
                    <div className="flex items-center gap-2 text-sm bg-blue-50 text-blue-700 px-3 py-2 rounded-xl border border-blue-200">
                      <Shield className="w-4 h-4" />
                      <span className="font-medium">Clinician Access</span>
                    </div>
                  </div>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-100 p-4">
            {user && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 border-2 border-blue-100">
                    <AvatarFallback className="bg-blue-600 text-white font-semibold text-sm">
                      {user.displayName?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{user.displayName}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={logout}
                  className="w-full justify-start gap-2 text-gray-700 hover:bg-gray-50 border-gray-200"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            )}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col bg-white">
          <header className="bg-white border-b border-gray-100 px-6 py-4 lg:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger>
                <Button variant="ghost" size="icon" className="hover:bg-gray-50">
                  <Menu className="w-5 h-5" />
                </Button>
              </SidebarTrigger>
              <h1 className="text-lg font-bold text-gray-900">Arogya AI</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
