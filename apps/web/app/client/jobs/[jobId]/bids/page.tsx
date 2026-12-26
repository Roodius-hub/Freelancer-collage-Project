
import MyPostedJobBids from "@/components/client/MyPostedJobBids";

export default function JobBidsPage() {
  return (
    <main className="min-h-screen bg-black px-4 py-6 text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-xl font-bold sm:text-2xl">
          Job Applications
        </h1>

        <p className="mb-8 mt-2 text-sm text-zinc-400">
          Review and compare freelancers who applied for your job.
        </p>

        <MyPostedJobBids />

      </div>
    </main>
  );
}
