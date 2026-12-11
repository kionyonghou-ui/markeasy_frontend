import Box from "@/ui/box";
import { ArrowRight, Bell, CircleCheck, Clock, CreditCard, Heart, ShoppingCartPlus, User } from "lucide-react";

export default function Dashboard() {
  const com = 'Completed';
  return (
    <main className="w-full">
      <div className="w-full py-5 px-5">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back Jonh Smith
          </h1>
          <span className="text-[10px] text-black">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis, pariatur.
          </span>
        </div>
        {/* box detail order, wishlist 3 box */}
        <div className="flex py-5 gap-5.5">
          <Box
            qty={1}
            className={'bg-white w-70 h-35 text-black shadow'}
            name="Orders"
            icon={ShoppingCartPlus}
            iconBgColor="bg-[#7F8DEB]"
            iconColor="text-white font-bold text-2xl"

          />
          <Box
            qty={1}
            className={'bg-white w-70 h-35 text-back shadow'}
            name="Pending Orders"
            icon={Clock}
            iconColor="text-white font-bold text-2xl"
            iconBgColor="bg-[#F3E5AB]"
          />
          <Box
            qty={1}
            className={'bg-white shadow w-70 h-35 text-black font-bold'}
            name="Wishlist"
            icon={Heart}
            iconColor="text-white font-bold text-2xl"
            iconBgColor="bg-red-400"
          />
          <Box
            qty={1}
            className={'bg-white shadow w-70 h-35'}
            name='Completed'
            icon={CircleCheck}
            iconColor="text-white font-bold text-2xl"
            iconBgColor="bg-green-400"
          />
        </div>

        {/* Recent Order 5 */}
        <div className="w-full flex gap-5 mt-1.5">
          {/* Recent Orders */}
          <div className="w-3xl bg-white rounded-xl shadow-sm border border-gray-100">

            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="font-bold text-lg">
                Recent Orders
              </h2>

              <a
                href="/account/orders"
                className="text-orange-500 text-sm flex items-center gap-2"
              >
                View All <ArrowRight size={16} />
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">

                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Total</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-t border-gray-100">
                    <td className="p-4 font-medium">#ORD-1001</td>
                    <td className="p-4">10 Dec 2026</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                        Completed
                      </span>
                    </td>
                    <td className="p-4 font-semibold">$120.00</td>
                  </tr>

                  <tr className="border-t border border-gray-100">
                    <td className="p-4 font-medium">#ORD-1002</td>
                    <td className="p-4">11 Dec 2026</td>
                    <td className="p-4">
                      <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs">
                        Pending
                      </span>
                    </td>
                    <td className="p-4 font-semibold">$80.00</td>
                  </tr>
                </tbody>

              </table>
            </div>
          </div>
          {/* Account Information */}
          <div className="w-[400px] bg-white rounded-xl shadow-sm border border-gray-100 p-5">

            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg">
                Account Information
              </h2>

              <a
                href="/account/profile"
                className="text-orange-500 text-sm"
              >
                Edit Profile
              </a>
            </div>

            <div className="flex items-center gap-4">

              <div className="bg-gray-100 p-4 rounded-full">
                <User size={30} className="text-gray-500" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">
                  John Smith
                </h3>

                <p className="text-sm text-gray-500">
                  john@gmail.com
                </p>

                <p className="text-sm text-gray-500">
                  012345678
                </p>
              </div>

            </div>

          </div>

        </div>


      </div>
    </main>
  )
}