import Link from "next/link";
import { Boxes } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className={`logo ${compact ? "compact" : ""}`}><span><Boxes size={18} /></span>{!compact && <b>LaunchForge</b>}</Link>;
}
