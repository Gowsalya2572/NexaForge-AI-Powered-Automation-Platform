import React from 'react';
import Container from './Container';
import Icon from './Icon';
import SectionHeading from './SectionHeading';

const rows = [
  ['Revenue sync', 'Approved', '98.4%', '2.4s'],
  ['Risk triage', 'Reviewing', '87.1%', '4.1s'],
  ['Invoice enrich', 'Running', '94.6%', '1.8s'],
  ['CRM hygiene', 'Approved', '91.2%', '3.2s'],
];

const DashboardPreview = React.memo(() => (
  <section id="dashboard" className="section-pad bg-nocturnal/35" aria-labelledby="dashboard-heading">
    <Container>
      <SectionHeading eyebrow="Interactive dashboard" title="Operate autonomous work without losing control">
        Monitor agent runs, approval latency, cost exposure, and data quality from one responsive command surface.
      </SectionHeading>

      <div className="mt-12 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="glass-card rounded-xl p-5">
          <h3 className="font-mono text-xl font-bold text-arctic">Agent queue</h3>
          <div className="mt-6 grid gap-3">
            {['Schema observer', 'Approval router', 'Revenue classifier'].map((agent, index) => (
              <button key={agent} type="button" className="group flex items-center justify-between rounded-lg border border-arctic/10 bg-arctic/[0.045] p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-forsythia/35" aria-label={`Inspect ${agent}`}>
                <span>
                  <span className="block font-mono text-sm font-bold text-arctic">{agent}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-mint/62">{index + 4} tasks active</span>
                </span>
                <Icon name="chevron-right" className="h-5 w-5" />
              </button>
            ))}
          </div>
        </aside>

        <article className="gradient-border overflow-hidden rounded-xl">
          <div className="border-b border-arctic/10 bg-noir/84 p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-mono text-xl font-bold text-arctic">Automation cockpit</h3>
                <p className="mt-1 text-sm text-mint/70">Live workflow confidence and execution latency</p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="btn btn-secondary px-3" aria-label="Previous dashboard view"><Icon name="chevron-left" className="h-4 w-4" /></button>
                <button type="button" className="btn btn-primary px-3" aria-label="Next dashboard view"><Icon name="chevron-right" className="h-4 w-4 invert" /></button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-arctic/10 text-xs uppercase tracking-[0.16em] text-mint/60">
                  <th className="px-5 py-4 font-semibold">Workflow</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Confidence</th>
                  <th className="px-5 py-4 font-semibold">Latency</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([workflow, status, confidence, latency]) => (
                  <tr key={workflow} className="border-b border-arctic/10 text-sm text-mint/78">
                    <td className="px-5 py-4 font-mono font-bold text-arctic">{workflow}</td>
                    <td className="px-5 py-4">{status}</td>
                    <td className="px-5 py-4 text-forsythia">{confidence}</td>
                    <td className="px-5 py-4">{latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </Container>
  </section>
));

DashboardPreview.displayName = 'DashboardPreview';

export default DashboardPreview;
