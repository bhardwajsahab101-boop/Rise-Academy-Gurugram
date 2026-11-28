import Link from "next/link";
import { NavItem } from "@/lib/constants/navigation";
import { GraduationCap } from "lucide-react";

interface DashboardSidebarProps {
  title: string;
  badge: string;
  items: NavItem[];
  currentPath?: string;
  portalHomeHref: string;
}

export function DashboardSidebar({ title, badge, items, portalHomeHref }: DashboardSidebarProps) {
  return (
    <aside className="w-64 shrink-0 border-r border-[#1f2430] bg-[#0d0f14] flex flex-col justify-between min-h-screen">
      <div>
        <div className="p-6 border-b border-[#1f2430]">
          <Link href={portalHomeHref} className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500 text-stone-950 font-bold">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-white">Rise Academy</div>
              <div className="text-[11px] text-amber-400 font-medium">{badge}</div>
            </div>
          </Link>
        </div>

        <div className="p-4">
          <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold px-3 mb-2">
            {title}
          </div>
          <nav className="space-y-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-stone-300 hover:bg-[#161a23] hover:text-amber-400 transition-colors"
              >
                <span>{item.title}</span>
                {item.badge && (
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-[#1f2430]">
        <Link
          href="/"
          className="block text-center rounded-lg border border-[#232938] px-3 py-2 text-xs font-medium text-stone-400 hover:text-stone-200 hover:border-stone-700 transition-colors"
        >
          ← Back to Main Website
        </Link>
      </div>
    </aside>
  );
}
