
import React from "react";
export function Checkbox(props) {
  return (
    <input
      type="checkbox"
      className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-400 border-gray-300"
      {...props}
    />
  );
}
export default Checkbox;
