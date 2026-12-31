
"use client"
import  JobCard from "./JobCard"; 
import {useJobs} from "../../hooks/useJobs";
// import { jobs } from "@/dummy/dummy";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Joblist() {
      // const {jobs} = useJobs();  
    const [jobs, SetJobs] = useState<any[]>([]);

    useEffect(() => {
      const getJobs = async () => {
        try {
          const response = await axios.get("https://api.colosseumspace.online/jobs/alljobs");
          console.log(response.data);
          SetJobs(response.data.jobs);
        } catch (err) {
          console.log(err);
        }
    }
    getJobs();
    },[])
      
    return (    
        <div className="mx-auto w-full max-w-6xl py-4 sm:py-8">
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {jobs.map((job: any) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
        </div>
    )
}