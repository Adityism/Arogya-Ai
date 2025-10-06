import React from "react";
export function RadioGroup({ children, ...props }) {
  return <div {...props}>{children}</div>;
}
export function RadioGroupItem(props) {
  return <input type="radio" {...props} />;
}
export default RadioGroup;
