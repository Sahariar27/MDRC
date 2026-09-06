import React from 'react';
import { useData } from '../../context/DataContext';
import { ArrowLeft, CreditCard, ExternalLink, ShieldCheck, CheckCircle2, AlertTriangle, SlidersHorizontal } from 'lucide-react';

export const PaymentPortalView: React.FC = () => {
  const { paymentPortal, setActiveView } = useData();

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
      {/* Back Button */}
      <button
        onClick={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white mb-6 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <div className="mb-8 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Official Financial Gateway
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
            Payment Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Nagaland University Central Fee & Revenue Collection Gateway
          </p>
        </div>
      </div>

      {/* Primary Gateway Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/50 border border-emerald-500/30 backdrop-blur-xl shadow-2xl space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3.5 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex-shrink-0">
            <CreditCard className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Official University Collection System
            </h2>
            <p className="text-xs text-slate-300 font-medium mt-0.5">
              {paymentPortal.bankName}
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          {paymentPortal.description}
        </p>

        {/* Instructions */}
        <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 text-xs text-slate-300">
          <h3 className="font-semibold text-slate-200 uppercase tracking-wider text-[11px]">
            Standard Steps to Complete Payment:
          </h3>
          <ol className="list-decimal list-inside space-y-1 text-slate-400 pl-1">
            <li>Click the gateway button below to access the secure SBI Collect portal.</li>
            <li>Select State as <strong className="text-slate-200">Nagaland</strong> and Educational Institutions.</li>
            <li>Select <strong className="text-slate-200">Nagaland University</strong> from the institution directory.</li>
            <li>Choose payment category: <strong className="text-slate-200">MDRC Admission / Research Lab / Exam Fee</strong>.</li>
            <li>Retain the electronic challan (DU Reference Number) for university records.</li>
          </ol>
        </div>

        {/* Supported Channels */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mr-1">
            Supported:
          </span>
          {paymentPortal.supportedMethods.map((m, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] text-slate-300 font-medium"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Direct Redirection Button */}
        <div className="pt-3 border-t border-white/[0.08]">
          <a
            id="proceed-payment-gateway-link"
            href={paymentPortal.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Proceed to Official Payment Portal</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Users are redirected to official government/banking servers. MDRC does not collect card credentials.</span>
        </div>
      </div>
    </div>
  );
};
