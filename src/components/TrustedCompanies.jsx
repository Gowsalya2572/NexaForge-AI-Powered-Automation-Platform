import React from 'react';
import { companies } from '../utils/constants';
import Container from './Container';

const TrustedCompanies = React.memo(() => (
  <section aria-labelledby="trusted-heading" className="border-y border-arctic/10 bg-nocturnal/35 py-8">
    <Container>
      <h2 id="trusted-heading" className="text-center text-sm font-semibold uppercase tracking-[0.22em] text-mint/70">
        Trusted by teams modernizing enterprise automation
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {companies.map((company) => (
          <div key={company} className="flex min-h-16 items-center justify-center rounded-lg border border-arctic/10 bg-arctic/[0.045] px-4 text-center font-mono text-sm font-bold text-arctic/86">
            {company}
          </div>
        ))}
      </div>
    </Container>
  </section>
));

TrustedCompanies.displayName = 'TrustedCompanies';

export default TrustedCompanies;
