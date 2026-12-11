import type { LucideIcon } from "lucide-react";

interface ItemBox {
  icon?: LucideIcon;
  name?: string;
  qty: number;
  className?: string;
  iconColor?: string;
  iconBgColor?: string;
}

export default function Box({
  icon: Icon,
  name,
  qty,
  className,
  iconColor,
  iconBgColor,
}: ItemBox) {
  return (
    <div className={`rounded-lg p-5 ${className ?? ""}`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-[#C2B7BC] ">{name}</p>
        <div className={`${iconBgColor} w-10 h-10 rounded-2xl flex justify-center items-center`}>
          {Icon && (
              <Icon size={25} className={iconColor} />
          )}
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold">{qty}</p>
    </div>
  );
}