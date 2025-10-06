
import React from "react";
export function Alert({ children, ...props }) {
  return (
    <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-lg px-4 py-3 mb-2 flex items-start gap-2" {...props}>
      {children}
    </div>
  );
}
export function AlertDescription({ children, ...props }) {
  return <div className="text-sm" {...props}>{children}</div>;
}
export default Alert;
