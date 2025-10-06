import React from "react";
export function Progress({ value, ...props }) {
  return <progress value={value} max={100} {...props} />;
}
export default Progress;
