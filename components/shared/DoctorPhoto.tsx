"use client";

interface Props {
  src: string;
  alt: string;
  initials: string;
  gradient: string;
}

export function DoctorPhoto({ src, alt, initials, gradient }: Props) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover object-top"
      onError={(e) => {
        const el = e.currentTarget as HTMLImageElement;
        el.style.display = "none";
        const parent = el.parentElement;
        if (parent) {
          parent.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center"><span class="text-white font-bold text-6xl">${initials}</span></div>`;
        }
      }}
    />
  );
}
