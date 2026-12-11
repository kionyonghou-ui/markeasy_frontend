'use client';
import { sideleft } from "@/data/sideleft"

import Link from "next/link"
import { usePathname } from "next/navigation"
export default function SideLeft() {
  const pathname = usePathname();
  return (
    <main>
      <div className="w-70 p-5 h-screen bg-white shadow">
        <div className="w-auto">
          <div>
            
            {sideleft.map((item) => {
              const Icon = item.icon;
              const isActive = pathname ===  item.url || pathname.startsWith(item.url + '/');
              return(
                <Link href={`${item.url}`} key={item.url}
                  className={`flex items-center gap-4 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? "bg-black text-white"
                    : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  <Icon size={15} />
                  {item.name}
                </Link>
              )
            })}
          </div>

        </div>
      </div>
    </main>
  )
}