// sidebar.jsx - Reusable sidebar UI components
import React from "react";

export function Sidebar({ children, className = "", ...props }) {
  return (
    <aside className={className} {...props}>
      {children}
    </aside>
  );
}

export function SidebarContent({ children, className = "", ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function SidebarGroup({ children, className = "", ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function SidebarGroupContent({ children, className = "", ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function SidebarGroupLabel({ children, className = "", ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function SidebarMenu({ children, className = "", ...props }) {
  return (
    <nav className={className} {...props}>
      {children}
    </nav>
  );
}

export function SidebarMenuButton({ children, className = "", asChild, ...props }) {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

export function SidebarMenuItem({ children, className = "", ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function SidebarHeader({ children, className = "", ...props }) {
  return (
    <header className={className} {...props}>
      {children}
    </header>
  );
}

export function SidebarFooter({ children, className = "", ...props }) {
  return (
    <footer className={className} {...props}>
      {children}
    </footer>
  );
}

export function SidebarProvider({ children, ...props }) {
  return <>{children}</>;
}

export function SidebarTrigger({ children, className = "", asChild, ...props }) {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

export default Sidebar;