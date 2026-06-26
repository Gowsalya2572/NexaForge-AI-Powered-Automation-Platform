import React from 'react';

const BackgroundEffects = React.memo(() => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-forsythia/15 bg-nocturnal/60 blur-3xl" />
    <div className="absolute right-[-8rem] top-40 h-72 w-72 rotate-12 rounded-[2rem] border border-forsythia/20 bg-forsythia/10 blur-2xl" />
    <div className="absolute bottom-20 left-[-8rem] h-80 w-80 rounded-full border border-mint/10 bg-nocturnal/80 blur-3xl" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(241,246,244,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(241,246,244,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
  </div>
));

BackgroundEffects.displayName = 'BackgroundEffects';

export default BackgroundEffects;
