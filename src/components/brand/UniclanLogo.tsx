import Image from "next/image";
import { cn } from "@/lib/utils";

interface UniclanLogoProps {
  variant?: "light" | "dark";
  showSlogan?: boolean;
  className?: string;
}

export function UniclanLogo({
  variant = "light",
  showSlogan = false,
  className,
}: UniclanLogoProps) {
  const isDark = variant === "dark";

  const src = isDark
    ? showSlogan
      ? "/images/logo-uniclan-oficial.png"
      : "/images/logo-uniclan-dark.png"
    : showSlogan
      ? "/images/logo-uniclan-light-slogan.png"
      : "/images/logo-uniclan-light.png";

  const width = 626;
  const height = showSlogan ? 262 : 196;

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={src}
        alt="Grupo Uniclan — Saúde pra toda família"
        width={width}
        height={height}
        priority
        className={cn(
          "w-auto object-contain",
          showSlogan ? "h-14 sm:h-[68px]" : "h-11 sm:h-12"
        )}
      />
    </span>
  );
}
