import React from "react";

const Container = ({ children, className = "", as: Tag = "div" }) => (
  <Tag className={`container-shell ${className}`}>{children}</Tag>
);

export default Container;
