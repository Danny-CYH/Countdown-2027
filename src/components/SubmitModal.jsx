import SubmitForm from "../SubmitForm";

export default function SubmitModal({ onClose, onToast, onSubmitted }) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-gray-900/90 backdrop-blur-xl p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        <button
          onClick={onClose}
          aria-label="关闭"
          className="group absolute top-4 right-4 grid place-items-center h-9 w-9 rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_30%,#1b2735,#090a0f)] text-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_18px_rgba(120,160,255,0.12)] hover:text-white hover:border-white/25 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_26px_rgba(160,190,255,0.35)] transition-all duration-300"
        >
          <span className="relative grid place-items-center">
            <span className="absolute h-3.5 w-3.5 rounded-full bg-[radial-gradient(circle,rgba(200,220,255,0.35),transparent_70%)] blur-[3px] group-hover:scale-125 transition" />
            <span className="relative text-[13px] leading-none group-hover:rotate-90 transition-transform duration-300">
              ✕
            </span>
          </span>
        </button>
        <h2 className="mb-1 text-xl font-semibold text-white">留下一颗星</h2>
        <p className="mb-5 text-sm text-white/40">它会出现在这片星空里</p>
        <SubmitForm onSubmitted={onSubmitted} onToast={onToast} />
      </div>
    </div>
  );
}
