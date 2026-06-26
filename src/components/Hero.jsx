import React from 'react';
import BackgroundEffects from './BackgroundEffects';
import Container from './Container';
import Icon from './Icon';

const stats = [
  ['48B', 'records automated'],
  ['99.98%', 'workflow uptime'],
  ['11 min', 'median deployment'],
];

const Hero = React.memo(() => (
  <section id="top" className="relative isolate overflow-hidden bg-noir">
    <BackgroundEffects />
    <Container className="relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
      <div className="animate-rise">
        <div className="inline-flex items-center gap-2 rounded-full border border-forsythia/25 bg-forsythia/10 px-3 py-2 text-sm text-mint">
          <span className="h-2 w-2 rounded-full bg-forsythia shadow-glow" />
          Trusted by automation teams shipping governed AI
        </div>
        <h1 className="mt-7 max-w-5xl font-mono text-[clamp(2.7rem,7vw,6.7rem)] font-extrabold leading-[0.95] tracking-normal text-arctic">
          AI Powered <span className="bg-gradient-to-r from-forsythia via-saffron to-mint bg-clip-text text-transparent">Automation</span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-mint/80 sm:text-xl">
          Deploy secure AI agents that transform messy enterprise data into approved workflows, live dashboards, and auditable business actions.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#pricing" className="btn btn-primary">Launch platform <Icon name="chevron-right" className="h-4 w-4 invert" loading="eager" /></a>
          <a href="#dashboard" className="btn btn-secondary">Explore dashboard</a>
        </div>
        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
          {stats.map(([value, label]) => (
            <div key={label} className="glass-card rounded-lg p-4">
              <dt className="font-mono text-2xl font-bold text-forsythia sm:text-3xl">{value}</dt>
              <dd className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-mint/70">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <aside aria-label="AI automation signal preview" className="relative mx-auto w-full max-w-xl [perspective:1200px]">
        <div className="animate-rise gradient-border relative rounded-xl p-4 shadow-glow [transform:rotateX(8deg)_rotateY(-10deg)_translateZ(0)]">
          <div className="rounded-lg border border-arctic/10 bg-noir/88 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-arctic/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-forsythia">Live agent fabric</p>
                <p className="mt-2 text-sm text-mint/72">Autonomous routing health</p>
              </div>
              <Icon name="arrow-trending-up" className="h-8 w-8" />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {['Ingest', 'Classify', 'Approve', 'Activate'].map((item, index) => (
                <div key={item} className="rounded-lg border border-arctic/10 bg-arctic/[0.055] p-4 transition duration-200 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-arctic">{item}</span>
                    <span className="h-2 w-2 rounded-full bg-forsythia" />
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-nocturnal">
                    <div className="h-full rounded-full bg-gradient-to-r from-forsythia to-saffron" style={{ width: `${72 + index * 6}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="animate-orbit absolute -right-2 top-6 hidden rounded-lg border border-forsythia/20 bg-nocturnal/90 p-4 shadow-card backdrop-blur-xl sm:block">
          <p className="font-mono text-2xl font-bold text-forsythia">+31%</p>
          <p className="text-xs uppercase tracking-[0.16em] text-mint/70">throughput</p>
        </div>
      </aside>
    </Container>
  </section>
));

Hero.displayName = 'Hero';

export default Hero;
