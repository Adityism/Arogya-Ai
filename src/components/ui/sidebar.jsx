import React from "react";
export function Sidebar({ children, ...props }) {
  return <aside {...props}>{children}</aside>;
}
export function SidebarContent({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function SidebarGroup({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function SidebarGroupContent({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function SidebarGroupLabel({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function SidebarMenu({ children, ...props }) {
  return <nav {...props}>{children}</nav>;
}
export function SidebarMenuButton({ children, ...props }) {
  const { asChild, ...rest } = props;
  return <button {...rest}>{children}</button>;
}
export function SidebarMenuItem({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function SidebarHeader({ children, ...props }) {
  return <header {...props}>{children}</header>;
}
export function SidebarFooter({ children, ...props }) {
  return <footer {...props}>{children}</footer>;
}
export function SidebarProvider({ children }) {
  return <>{children}</>;
}
export function SidebarTrigger({ children, ...props }) {
  const { asChild, ...rest } = props;
  return <button {...rest}>{children}</button>;
}
export default Sidebar;
