"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-20"
      style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 60%)" }}
    >
      <div className="text-center max-w-lg glass-card rounded-3xl p-8 sm:p-12">
        <h1 className="text-3xl font-extrabold font-heading mb-4" style={{ color: "#0d1f5c" }}>
          Something went wrong
        </h1>
        <p className="text-slate-600 mb-8 text-base sm:text-lg">
          We apologize for the inconvenience. An unexpected error has occurred.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="glossy-btn px-8 py-3.5 rounded-full text-sm font-bold text-white cursor-pointer"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
