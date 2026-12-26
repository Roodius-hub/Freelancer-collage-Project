
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useSession } from "next-auth/react";


type JobCardProps = {
  id: string;
  title: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  deadline: string;
  biddingEndsAt: string;
  status?: string;
  clientId:string;
};

export default function JobCard(job: JobCardProps) {
  const router = useRouter();

  const {data:session, status} = useSession();
  
    if(status === "loading") return null;
  
    const Userrole = session?.user?.role;
    console.log(Userrole)
    
  const formatDate = (date: string) => {
    if (!date) return "Not specified";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Not specified";

    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const jobStatus = (job.status ?? "OPEN").toUpperCase();
  
  const isOpen = jobStatus === "OPEN";
  
  const statusConfig = {
    OPEN: {
      label: "Open",
      color: "bg-emerald-400",
      text: "text-emerald-400",
    },
    ASSIGNED: {
      label: "Assigned",
      color: "bg-blue-400",
      text: "text-blue-400",
    },
    COMPLETED: {
      label: "Completed",
      color: "bg-green-400",
      text: "text-green-400",
    },
    CANCELLED: {
      label: "Cancelled",
      color: "bg-red-400",
      text: "text-red-400",
    },
  };
  
  const currentStatus =
    statusConfig[jobStatus as keyof typeof statusConfig] ??
    statusConfig.OPEN;

  return (
  <Card
  onClick={() => {
    if (isOpen) router.push(`/apply/${job.id}`);
  }}
  className={`group relative h-auto min-h-[200px] cursor-pointer overflow-hidden rounded-2xl border border-transparent 
    hover:border-[#6366F1] transition !ring-0 bg-[#101012] text-white shadow-sm transition-all ease-out hover:-translate-y-1 hover:!ring-0 hover:bg-[#151517] hover:shadow-[0_12px_35px_rgba(0,0,0,0.4)] ${
    !isOpen ? "cursor-not-allowed opacity-60" : ""
  }`}
>
      {/* Hover glow */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-emerald-500/[0.04] blur-3xl transition-all duration-500 group-hover:bg-emerald-500/[0.12]" />

      <CardContent className="relative flex h-full flex-col justify-between gap-4 p-4 sm:p-5">

        {/* Job title and status */}
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="line-clamp-2 text-base font-semibold tracking-tight text-zinc-100 transition-colors duration-200 group-hover:text-white">
              {job.title}
            </h2>

            <span
              className={`h-2 w-2 shrink-0 rounded-full ${currentStatus.color}`}
            />
          </div>

          {/* Budget */}
          <p className="mt-2 break-words text-sm font-medium tracking-wide text-zinc-400">
            ₹{job.budgetMin.toLocaleString("en-IN")}
            <span className="mx-1.5 text-zinc-600">–</span>
            ₹{job.budgetMax.toLocaleString("en-IN")}
          </p>
        </div>

        {/* Bottom section */}
        <div className="space-y-3 border-t border-zinc-800/80 pt-4">

          {/* Dates */}
          <div className="min-w-0 space-y-2">
            <div className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-2 text-xs">
              <span className="text-zinc-500">Deadline</span>
              <span className="text-zinc-300">
                {formatDate(job.deadline)}
              </span>
            </div>
            <div className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-2 text-xs">
              <span className="text-zinc-500">Job status</span>
              <span className={`font-semibold ${currentStatus.text}`}>
                {currentStatus.label}
              </span>
            </div>
            <div className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-2 text-xs">
              <span className="text-zinc-500">Bidding closes</span>
              <span className="text-zinc-300">
                {formatDate(job.biddingEndsAt)}
              </span>
            </div>
          </div>

          {/* Action */}
          <div className="flex items-center justify-end gap-1.5 text-xs font-semibold">
            {Userrole === "FREELANCER" && isOpen ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/apply/${job.id}`);
                }}
                className="flex items-center gap-1.5 text-emerald-400"
              >
                Apply Now
                <ArrowUpRight size={15} />
              </button>
            ) : Userrole === "CLIENT" ? (
              <span className="text-zinc-400">
                View project
                <ArrowUpRight size={15} />
              </span>
            ) : (
              <span className="text-zinc-500">
                {currentStatus.label}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
