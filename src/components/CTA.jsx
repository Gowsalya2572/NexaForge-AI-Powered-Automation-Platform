import React, { useState } from "react";
import Container from "./Container";
import Icon from "./Icon";

const CTA = React.memo(() => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);


  };

  return (

    <section
      id="contact"
      className="bg-nocturnal/35 py-16 sm:py-20"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div className="gradient-border rounded-2xl p-8 sm:p-10 lg:p-12">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            {/* Left Content */}

            <div>
              <p className="eyebrow">Start AI Automation</p>

              <h2
                id="cta-heading"
                className="mt-4 max-w-xl font-mono text-3xl font-bold text-arctic sm:text-5xl"
              >
                Build your next intelligent workflow in minutes.
              </h2>

              <p className="mt-5 max-w-lg text-base leading-7 text-mint/75">
                Tell us about your business and we'll help automate repetitive
                workflows using AI-powered orchestration, analytics, and secure
                enterprise automation.
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forsythia/10">
                    <Icon
                      name="sparkles"
                      className="h-5 w-5 icon-yellow"
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-arctic">
                      AI Workflow Builder
                    </h4>

                    <p className="text-sm text-mint/70">
                      Automate your operations without coding.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forsythia/10">
                    <Icon
                      name="shield-check"
                      className="h-5 w-5 icon-yellow"
                    />
                  </div>

                  <div>
                    <h4 className="font-semibold text-arctic">
                      Enterprise Security
                    </h4>

                    <p className="text-sm text-mint/70">
                      Secure AI automation with complete audit trails.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Form */}

            <div className="rounded-2xl border border-white/10 bg-noir/70 p-8 backdrop-blur-xl">

              <h3 className="font-mono text-2xl font-bold text-arctic">
                Start Workflow
              </h3>

              <p className="mt-2 text-sm text-mint/70">
                Fill in your details to begin your AI automation journey.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                <div>
                  <label className="mb-2 block text-sm text-mint/70">
                    Name
                  </label>

                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-arctic placeholder:text-mint/40 focus:border-forsythia focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-mint/70">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-arctic placeholder:text-mint/40 focus:border-forsythia focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-mint/70">
                    Company
                  </label>

                  <input
                    type="text"
                    placeholder="NexaForge Inc."
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-arctic placeholder:text-mint/40 focus:border-forsythia focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary flex w-full items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                      Starting...
                    </>
                  ) : (
                    <>
                      Start Workflow
                      <Icon
                        name="chevron-right"
                        className="h-4 w-4 invert"
                      />
                    </>
                  )}
                </button>
                {success && (
                  <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-5 text-center">

                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">

                      <svg
                        className="h-8 w-8 text-green-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>

                    </div>

                    <h4 className="mt-4 font-mono text-xl font-bold text-green-400">
                      Workflow Started Successfully
                    </h4>

                    <p className="mt-2 text-sm text-mint/70">
                      Thank you for your request.
                      <br />
                      Our AI team will contact you soon.
                    </p>

                  </div>
                )}

              </form>
            </div>

          </div>
        </div>
      </Container>
    </section>
  )
});

CTA.displayName = "CTA";

export default CTA;
