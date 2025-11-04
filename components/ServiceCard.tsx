import { LucideIcon } from "lucide-react";

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl p-6 silver-border bg-white/[0.02] hover:bg-white/[0.04] transition shadow-silver-glow">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-brand-platinum">
          <Icon size={20} />
        </div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-white/70">{description}</p>
    </div>
  );
}
