import { data } from "@/data/navbar";
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/images/MarkEasy.png";
import Input from "@/ui/input";
import { Search, ShoppingCart, User } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full bg-white shadow top-0 z-50">
      <div className="max-w-10xl mx-auto px-6 py-3">

        <div className="flex items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src={logo}
              alt="MarkEasy Logo"
              width={45}
              height={45}
              className="rounded-lg"
            />

            <h1 className="text-2xl font-bold text-gray-900">
              Mark<span className="text-orange-500">Easy</span>
            </h1>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-xl relative">
            <Input
              type="search"
              placeholder="Search products..."
              className="w-full h-11 pl-4 pr-12 rounded-full bg-gray-50 border-gray-200 focus:bg-white"
            />

            <button
              type="button"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-orange-500 transition"
            >
              <Search size={18} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6">

            {data.map((item,i) => (
              <Link
                href={item.url}
                key={i}
                className="text-sm font-medium text-gray-700 hover:text-orange-500 transition"
              >
                {item.name}
              </Link>
            ))}

            {/* Cart */}
            <Link
              href="/cart"
              className="relative text-gray-700 hover:text-orange-500"
            >
              <ShoppingCart size={22} />
            </Link>

            {/* Account */}
            <Link
              href="/account/dashboard"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-orange-500 hover:text-white transition"
            >
              <User size={18} />
              <span className="text-sm font-medium">Account</span>
            </Link>

          </nav>

        </div>
      </div>
    </header>
  );
}