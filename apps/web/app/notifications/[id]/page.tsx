"use client";


import { useEffect, useState } from "react"
import { BIDS_TYPE } from "@/Types/types";
import axios from "axios";
import { useParams } from "next/navigation";
import BidDetails from "@/components/notifications/BidDetails";


export default  function NotificationDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
    const { id } = useParams();
    
    const [bids_data, SetBids] = useState<BIDS_TYPE>();
  // Fetch notification from database using id
  useEffect(() => {
      console.log("useEffecRuns");
      const  fetchBids = async () => {
          try {
              const response = await axios.get(`http://localhost:3001/bids/get-bids/${id}`, { withCredentials: true });
              // console.log(response.data.biding);
              SetBids(response.data.biding);
          } catch (error) {
              console.log(error);
          }
      } 
      fetchBids();
  }, [])
    console.log("bids_data", bids_data);
  return (
    <main className="min-h-screen bg-black text-white">
      {bids_data ? (
            <BidDetails bid={bids_data} />
          ) : (
            <p className="px-4 py-10 text-center text-zinc-400">Loading bid details...</p>
          )}
    </main>
  );
}

