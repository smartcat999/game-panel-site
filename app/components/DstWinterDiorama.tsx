/**
 * Airy editorial snowfallen character diorama for DST Winter Feast cards.
 * Uses exact 1/3 front-facing pose crops of Klei turnaround sprites so zero
 * side/back poses bleed in.
 */
export default function DstWinterDiorama({ compact = false }: { compact?: boolean }) {
  const heightCls = compact ? "h-[220px]" : "h-[260px] sm:h-[285px]";
  return (
    <div
      className={`relative flex w-full items-end justify-center overflow-hidden rounded-[22px] border border-[#D9E2FC] bg-[radial-gradient(circle_at_50%_28%,#FFFFFF_0%,#EAF0FF_70%,#DCE6FF_100%)] ${heightCls}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_66%,rgba(43,58,232,0.12)_0%,rgba(255,255,255,0)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 h-6 w-4/5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(43,58,232,0.16)_0%,rgba(43,58,232,0)_72%)]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tools/dst/cast/festive-tree.png"
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 object-contain opacity-95 drop-shadow-[0_14px_18px_rgba(20,22,31,0.14)] ${
          compact ? "h-[185px]" : "h-[228px]"
        }`}
      />
      <div className="relative z-10 mb-3.5 flex origin-bottom scale-[0.74] items-end justify-center sm:scale-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/willow-snowfallen-in-game.png"
          alt="Willow"
          className={`-mr-5 object-cover object-left drop-shadow-[0_12px_14px_rgba(20,22,31,0.16)] ${
            compact ? "h-[140px] w-[98px]" : "h-[172px] w-[120px]"
          }`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/wilson-snowfallen-in-game.png"
          alt="Wilson"
          className={`relative z-10 object-cover object-left drop-shadow-[0_14px_18px_rgba(20,22,31,0.22)] ${
            compact ? "h-[156px] w-[115px]" : "h-[192px] w-[142px]"
          }`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/wendy-snowfallen-in-game.png"
          alt="Wendy"
          className={`-ml-4 object-cover object-left drop-shadow-[0_12px_14px_rgba(20,22,31,0.16)] ${
            compact ? "h-[140px] w-[98px]" : "h-[172px] w-[120px]"
          }`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tools/dst/cast/snow-chester.png"
          alt="Snow Chester"
          className={`relative z-20 -ml-4 mb-0.5 object-contain drop-shadow-[0_8px_10px_rgba(20,22,31,0.18)] ${
            compact ? "h-[50px] w-[55px]" : "h-[62px] w-[68px]"
          }`}
        />
      </div>
    </div>
  );
}
