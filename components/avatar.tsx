import Image from 'next/image';

export function Avatar() {
  return (
    <div className="relative h-full w-full max-w-[720px] overflow-visible xl:max-w-[860px]">
      <div className="absolute inset-0 rounded-[48px] bg-[radial-gradient(circle_at_50%_35%,rgba(138,77,255,0.38),transparent_58%),radial-gradient(circle_at_50%_70%,rgba(95,124,255,0.16),transparent_46%)] blur-3xl animate-soft-glow" />
      <div className="relative h-full w-full animate-soft-float">
        <Image
          src="/images/avatar-final.png"
          alt="Avatar 3D de Felipe Sakai"
          fill
          priority
          className="origin-center object-contain object-center scale-[1.16] select-none drop-shadow-[0_55px_120px_rgba(0,0,0,0.48)] sm:scale-[1.22] xl:scale-[1.38]"
          sizes="(min-width: 1536px) 860px, (min-width: 1280px) 760px, (min-width: 768px) 620px, 92vw"
        />
      </div>
    </div>
  );
}
