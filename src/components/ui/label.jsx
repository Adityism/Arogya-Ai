
import React from "react";
export function Label({ children, ...props }) {
  return (
    <label className="ml-2 text-gray-700 text-sm font-medium" {...props}>
      {children}
    </label>
  );
}
export default Label;
