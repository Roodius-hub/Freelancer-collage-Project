"use client";

import { signIn, signOut, useSession } from "next-auth/react"
import { FcGoogle } from "react-icons/fc"
import { FaGithub } from "react-icons/fa"
import { useState } from "react";
import { useRouter } from "next/navigation";
import {useAtom} from "jotai"
import  { roleState } from "@/atom"
export default function AuthButton(){
    const role = useAtom(roleState)
    const router = useRouter();
    const { data:session, status } = useSession();
    // const [open, setOpen] = useState(false);
    if(!session) {
        return <div className="flex items-center justify-center gap-1.5 sm:gap-2">
    <button onClick={() => {
        signIn("google", {callbackUrl:'/'})}} aria-label="Sign in with Google" className="rounded-lg bg-[#a026da] px-3 py-2 sm:px-6 sm:py-3"> <FcGoogle/> </button>
    <button onClick={() => { 
        signIn("github" , {callbackUrl:'/', role})}} aria-label="Sign in with GitHub" className="rounded-lg bg-[#0a85a7] px-3 py-2 text-white sm:px-6 sm:py-3"> <FaGithub/> </button>
    </div>
    }
}