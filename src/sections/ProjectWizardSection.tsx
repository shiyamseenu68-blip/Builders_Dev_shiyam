import { useState } from 'react';

const STEPS = ['Type', 'Budget', 'Timeline'];

export default function ProjectWizardSection() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');

  const options = [
    ['Website', 'Web App', 'Branding', 'Motion'],
    ['< $5k', '$5k–$15k', '$15k–$50k', '$50k+'],
    ['ASAP', '1–3 months', '3–6 months', 'Flexible'],
  ];
  const values = [type, budget, timeline];
  const setters = [setType, setBudget, setTimeline];

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-24 px-6">
      <div className="max-w-2xl w-full">
        <div className="mb-12 text-center">
          <div className="text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4">Start a Project</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">Let's Build Together</h2>
        </div>
        <div className="flex items-center justify-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${i <= step ? 'bg-accent-cyan text-ink' : 'bg-white/10 text-white/40'}`}>
                {i + 1}
              </div>
              {i < STEPS.length - 1 && <div className={`w-12 h-px ${i < step ? 'bg-accent-cyan' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-white mb-2">What's your {STEPS[step].toLowerCase()}?</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {options[step].map((opt) => (
            <button key={opt} onClick={() => setters[step](opt)} className={`px-6 py-5 rounded-xl border text-lg font-medium transition-all duration-300 ${values[step] === opt ? 'border-accent-cyan bg-accent-cyan/10 text-white' : 'border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20 hover:text-white'}`}>
              {opt}
            </button>
          ))}
        </div>
        <div className="mt-10 flex justify-between">
          <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="px-6 py-3 rounded-full text-sm font-medium text-white/50 hover:text-white disabled:opacity-30 transition-all">
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={!values[step]} className="px-8 py-3 rounded-full bg-white text-ink text-sm font-medium hover:bg-accent-cyan disabled:opacity-30 transition-all">
              Next
            </button>
          ) : (
            <button onClick={() => setStep(0)} className="px-8 py-3 rounded-full bg-accent-cyan text-ink text-sm font-medium hover:bg-white transition-all">
              Submit
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
