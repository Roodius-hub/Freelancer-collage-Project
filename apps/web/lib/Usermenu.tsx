"use client";

import { useSession, signIn, signOut } from "next-auth/react"
import { useState } from "react"
import { FaGoogle } from 'react-icons/fa'; // Font Awesome version
import { FaGithub } from "react-icons/fa";
import AuthButton from "./Authbutton";
import { UserRole } from "./UserRole";
import { useRouter } from "next/navigation";

export default function   UserMenu() {
  const { data: session, status } = useSession()
  const [open, setOpen] = useState(false)
  const [role , SetRole] = useState(false);
  const navigate = useRouter();
  if (status === "loading") return null

  // 🔓 NOT LOGGED IN
  if (!session) {
    return (
      <div>

      
      <div className=" visible flex items-center gap-2 cursor-pointer" onClick={() => {
        SetRole(!role)
      }}>
        {
          !role ? <UserRole /> : <AuthButton /> 
        }
      {/* <UserRole /> */}
      </div>
      </div>
    )
  }

  // 🔐 LOGGED IN
  return (
    <div className="relative">
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <img
          src={session.user?.image || "/default.png"}
          alt={session.user?.name || "User"}
          className="h-9 w-9 shrink-0 rounded-full border border-[#2a2a2a] object-cover"
        />
        <span className="hidden max-w-[8rem] truncate text-sm text-white md:inline">
          {session.user?.name || "User"}
        </span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-40 rounded-lg border border-[#2a2a2a] bg-[#111] p-2 shadow-lg">
          {/*<button onClick={() => setTimeout(() => {navigate.push("/profile")}, 1000)} className="w-full text-left px-3 py-2 hover:bg-[#222] rounded">
            Profile
          </button>*/}

          <button className="w-full text-left px-3 py-2 hover:bg-[#222] rounded  hover:bg-[#6366F1] transition" 
            onClick={() => setTimeout(() => {navigate.push("/dashboard")},1000)}>
            Dashboard
          </button>

          <button
            onClick={() => signOut()}
            className="w-full text-left px-3 py-2 hover:bg-[#222] rounded text-red-800 hover:text-black  hover:bg-[#6366F1] transition"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}