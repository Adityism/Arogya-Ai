import React from "react";
export function Avatar({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function AvatarFallback({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export default Avatar;
