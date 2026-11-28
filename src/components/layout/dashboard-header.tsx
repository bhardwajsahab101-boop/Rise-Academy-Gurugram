import { Shield } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  roleBadge: string;
  userName?: string;
}

export function DashboardHeader({ title, roleBadge, userName = "Authorized User" }: DashboardHeaderProps) {
  return (
    <header className="h-16 border-b border-[#1f2430] bg-[#0a0b0e] px-8 flex items-center justify-between">
      <h1 className="text-lg font-semibold text-white tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300">
          <Shield className="h-3 w-3" />
          {roleBadge}
        </span>
        <span className="text-xs text-stone-300 font-medium">{userName}</span>
      </div>
    </header>
  );
}
