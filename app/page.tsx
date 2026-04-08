import type { Metadata } from "next";
import { Calendar } from "@/components/Calendar";

export const metadata: Metadata = {
  title: "Wall Calendar",
  description: "Interactive wall calendar component — Frontend Engineering Challenge",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-stone-50 to-slate-200 flex items-center justify-center p-4 md:p-10">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative w-full z-10">
        <Calendar />
      </div>
    </main>
  );
}
