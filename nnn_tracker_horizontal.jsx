import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function NNNTracker() {
  const start = new Date("2025-11-01T00:00:00+09:00");
  const end = new Date("2025-12-01T00:00:00+09:00");

  const [progress, setProgress] = useState(0);
  const [today, setToday] = useState("");

  useEffect(() => {
    const updateProgress = () => {
      const now = new Date();
      const total = end - start;
      const passed = now - start;
      const ratio = Math.min(Math.max(passed / total, 0), 1);
      setProgress(ratio);
      setToday(now.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      }));
    };
    updateProgress();
    const interval = setInterval(updateProgress, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <div className="text-xl mb-6">{today}</div>
      <div className="w-3/4 bg-gray-800 rounded-full h-8 overflow-hidden">
        <motion.div
          className="h-8 bg-green-400 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="mt-4 text-lg">{(progress * 100).toFixed(6)}%</div>
    </div>
  );
}
