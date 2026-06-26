import React from "react";
const SectionHeading = ({ eyebrow, title, children, align = 'center' }) => (
  <div className={`mx-auto max-w-3xl ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="mt-4 font-mono text-3xl font-bold tracking-normal text-arctic sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    {children ? <p className="mt-5 text-base leading-7 text-mint/78 sm:text-lg">{children}</p> : null}
  </div>
);

export default SectionHeading;
