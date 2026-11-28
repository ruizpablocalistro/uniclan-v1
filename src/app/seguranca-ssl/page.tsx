import type { Metadata } from "next";
import { SslTrustCenterClient } from "@/components/sections/SslTrustCenterClient";

export const metadata: Metadata = {
  title: "Trust Center & Segurança SSL",
  description:
    "Central de Segurança Digital do Grupo Uniclan: entenda a criptografia HTTPS/TLS, proteção no envio de formulários, autenticidade do domínio e conformidade LGPD na área da saúde.",
};

export default function SslSecurityPage() {
  return <SslTrustCenterClient />;
}
