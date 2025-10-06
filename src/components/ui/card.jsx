
import React from "react";
export function Card({ children, ...props }) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6" {...props}>
      {children}
    </div>
  );
}
export function CardContent({ children, ...props }) {
  return <div className="py-2" {...props}>{children}</div>;
}
export function CardHeader({ children, ...props }) {
  return <div className="mb-4" {...props}>{children}</div>;
}
export function CardTitle({ children, ...props }) {
  return <h2 className="text-lg font-semibold" {...props}>{children}</h2>;
}
export default Card;
