import { Calendar, Mail, MapPinPen, Pencil, Phone, User, VenusAndMars } from "lucide-react"
import Link from "next/link"
export default function Profile() {
  return (
    <main className="w-full">
      <div className="w-full py-5 px-5">
        {/* Profile name */}
        <div>
          <h1 className="text-2xl font-bold">My Priofile</h1>
          <span className="text-[12px] text-gray-400">
            Manage your personal Information and account details
          </span>
        </div>
        {/* box of information */}
        <div className="w-full h-40 mt-5 shadow bg-white rounded-lg px-8">
          <div className="w-full flex flex-row items-center h-full gap-8 justify-between">
            {/* box profile */}
            <div className="h-full flex flex-row justify-center items-center gap-8">
              <form className="w-30 h-30 shadow bg-black/20 flex items-center rounded-full">
                {/* image */}
              </form>
              <div className="py-6 flex flex-col justify-between h-full">
                <span className="flex flex-row gap-8">
                  <div>
                    <h1 className="text-2xl font-bold">Jonh Smith</h1>
                  </div>
                  <span className="bg-green-200 px-2 rounded-lg text-[13px] text-green-500">
                    . Active
                  </span>
                </span>
                <span className="mt-2 flex items-center gap-2">
                  <Mail size={15} />
                  jonhsmith@gmail.com
                </span>
                <span className="mt-2 flex items-center gap-2">
                  <Phone size={15} />
                  000-000-000
                </span>
              </div>
            </div>
            {/* edit */}
            <div className="h-full py-5">
              <div className="px-2">
                <Link href={'/account/profile/slug'}
                  className="flex items-center text-white px-5 p-2 rounded-lg shadow w-full gap-1 bg-[#3264EC]"
                >
                  <Pencil size={15} />
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* data persoanl */}
        <div className="w-full mt-7">
          <div className="w-full h-100 flex flex-row gap-8">
            <div className="w-[590px] flex flex-col h-60 bg-white shadow rounded-lg px-5 py-5">
              <div className="flex items-center gap-3 border-b p-1 border-gray-300">
                <span className="bg-[#F5B027] px-1 py-1 rounded-lg">
                  <User size={15} className="text-white" />
                </span>
                <h1 className="text-[15px] font-bold">Personal Informatioin</h1>
              </div>
              <div className="mt-5">
                <div className="h-full flex flex-col gap-5">
                  <div className="w-full flex justify-between px-8">
                    <p className="flex gap-3 items-center">
                      <User size={15} />
                      Full Name
                    </p>
                    <p>Joun Smith</p>
                  </div>
                  <div className="w-full flex justify-between px-8">
                    <p className="flex gap-3 items-center">
                      <Calendar size={15} />
                      Date of Brith
                    </p>
                    <p>2001/01/12</p>
                  </div>
                  <div className="w-full flex justify-between px-8">
                    <p className="flex gap-3 items-center">
                      <VenusAndMars size={15}/>
                      Gender</p>
                    <p>Male</p>
                  </div>
                </div>
              </div>
            </div>
            {/*  */}
            <div className="w-[590px] flex flex-col h-60 bg-white shadow rounded-lg px-5 py-5">
              <div className="flex items-center gap-3 border-b p-1 border-gray-300">
                <span className="bg-[#F5B027] px-1 py-1 rounded-lg">
                  <Mail size={15} className="text-white" />
                </span>
                <h1 className="text-[15px] font-bold">Contact Informatioin</h1>
              </div>
              <div className="mt-5">
                <div className="h-full flex flex-col gap-5">
                  <div className="w-full flex justify-between px-8">
                    <p className="flex gap-3 items-center">
                      <Mail size={15}/>
                      Email
                    </p>
                    <p>jonhsmith@gmail.com</p>
                  </div>
                  <div className="w-full flex justify-between px-8">
                    <p className="flex gap-3 items-center">
                      <MapPinPen size={15}/>
                      Addresses
                    </p>
                    <p>Phnom Penh</p>
                  </div>
                  <div className="w-full flex justify-between px-8">
                    <p className="flex gap-3 items-center">
                      <Phone size={15}/>
                      Phone Number
                    </p>
                    <p>000-000-000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}