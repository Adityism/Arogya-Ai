// Layout.jsx - This is your main layout component file
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./src/utils";
import { useAuth } from "./src/context/AuthContext";
import {
  Activity,
  FileText,
  Settings,
  Home,
  ClipboardList,
  BarChart3,
  LogOut,
  Menu,
  Shield,
  History,
  Plus,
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
} from "./src/components/ui/sidebar";
import { Button } from "./src/components/ui/button";
import { Avatar, AvatarFallback } from "./src/components/ui/avatar";

const patientNavigation = [
  { title: "Home", url: createPageUrl("Home"), icon: Home },
  { title: "New Assessment", url: createPageUrl("NewAssessment"), icon: Plus },
  { title: "History", url: createPageUrl("History"), icon: History },
  { title: "Settings", url: createPageUrl("Settings"), icon: Settings },
];

const clinicianNavigation = [
  {
    title: "Clinical Dashboard",
    url: createPageUrl("ClinicalDashboard"),
    icon: ClipboardList,
  },
  { title: "Analytics", url: createPageUrl("Analytics"), icon: BarChart3 },
  { title: "Patient View", url: createPageUrl("Home"), icon: Home },
];

export default function Layout({ children }) {
  const location = useLocation();
  const { user, loading, logout } = useAuth();

  const isClinicianView =
    location.pathname.includes("Clinical") ||
    location.pathname.includes("Analytics");
  const navigation =
    user?.role === "admin" && isClinicianView
      ? clinicianNavigation
      : patientNavigation;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        <Sidebar className="border-r border-gray-200 bg-white w-80 flex flex-col">
          <SidebarHeader className="p-8 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                <Activity className="w-8 h-8 text-white" strokeWidth={2.2} />
              </div>
              <div>
                <h2 className="font-extrabold text-2xl text-gray-800 tracking-tight">Arogya AI</h2>
                <p className="text-base text-gray-500 font-medium">Health Assistant</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-4 py-4 flex-1 overflow-y-auto">
            <SidebarGroup>
              <SidebarGroupLabel className="text-lg font-bold text-gray-400 uppercase tracking-wider px-6 pt-4 pb-3">
                Menu
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigation.map((item) => {
                    const isActive = location.pathname === item.url;
                    return (
                      <SidebarMenuItem key={item.title}>
                        <Link to={item.url} className="block">
                          <SidebarMenuButton
                            className={`flex items-center gap-5 px-6 py-4 rounded-xl transition-colors duration-150 w-full text-lg font-semibold ${
                              isActive
                                ? "bg-blue-50 text-blue-700"
                                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                            }`}
                          >
                            <item.icon
                              className={`w-7 h-7 ${
                                isActive ? "text-blue-600" : "text-gray-400"
                              }`}
                              strokeWidth={2}
                            />
                            <span>{item.title}</span>
                          </SidebarMenuButton>
                        </Link>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {user?.role === "admin" && (
              <SidebarGroup className="mt-6">
                <SidebarGroupLabel className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 pt-2 pb-2">
                  Admin
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <div className="mx-2 mt-2 p-3 bg-gray-100 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
                        <Shield
                          className="w-5 h-5 text-blue-600"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-800">
                          Clinician Mode
                        </p>
                        <p className="text-xs text-gray-500">
                          Enhanced Access
                        </p>
                      </div>
                    </div>
                  </div>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-200 p-4">
            {user && (
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 transition-colors duration-150">
                  <Avatar className="w-12 h-12 border-2">
                    <AvatarFallback className="bg-blue-100 text-blue-700 font-bold text-xl">
                      {user.displayName?.charAt(0).toUpperCase() || "A"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 text-lg truncate">
                      {user.displayName || "Aditya"}
                    </p>
                    <p className="text-base text-gray-500 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={logout}
                  className="w-full justify-start gap-4 text-gray-600 hover:bg-red-50 hover:text-red-700 font-bold rounded-xl px-6 py-3 text-lg"
                >
                  <LogOut className="w-6 h-6" strokeWidth={2} />
                  Logout
                </Button>
              </div>
            )}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          {/* Mobile header removed to avoid duplicate logo. Sidebar logo remains. */}

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}