"use client";

import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa"
import { TiCode } from "react-icons/ti";
import axios from "axios";
import { roleState } from "@/atom";
import { useAtom } from "jotai";


export const UserRole = () => {
    // const [oldrole, Setrole] = useState("");
    // const [role, setRole] = useAtom(roleState);

    return (
        <>
        <div className="flex items-center gap-1.5 sm:gap-2">
            <div>
                <button onClick={async () => {
                    const selectedRole = "CLIENT";
                    // setRole(selectedRole as any)
                    document.cookie = `role=${selectedRole}; path=/`;

                }}
                className="flex items-center gap-1.5 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-2 py-2 text-[11px] text-white transition hover:cursor-pointer hover:border-green-700 hover:bg-[#222] hover:text-white sm:gap-2 sm:px-3"><FaUserCircle /><span className="hidden min-[380px]:inline">Client</span></button>
            </div>

            <div>
                <button onClick={async () => {
                    const selectedRole = "FREELANCER";
                    // setRole(selectedRole as any);
                    document.cookie = `role=${selectedRole}; path=/`;
                }}
                className="flex items-center gap-1.5 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-2 py-2 text-[11px] text-white transition hover:cursor-pointer hover:border-green-700 hover:bg-[#222] hover:text-white sm:gap-2 sm:px-3"><TiCode /><span className="hidden min-[380px]:inline">Freelancer</span></button>
            </div>
        </div>
        </>
    )
}