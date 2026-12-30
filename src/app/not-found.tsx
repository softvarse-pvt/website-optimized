import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-20"
        style={{ background: "linear-gradient(135deg, #f0f6ff 0%, #ffffff 60%)" }}
      >
        <div className="text-center max-w-lg glass-card rounded-3xl p-8 sm:p-12">
          <h1 className="text-7xl sm:text-8xl font-extrabold font-heading gradient-text mb-4">
            404
          </h1>
          <h2 className="text-2xl font-bold font-heading mb-3" style={{ color: "#0d1f5c" }}>
            Page Not Found
          </h2>
          <p className="text-slate-600 mb-8 text-base sm:text-lg">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or the link might be broken.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="glossy-btn px-7 py-3 rounded-full text-sm font-bold text-white w-full sm:w-auto"
            >
              Return to Home
            </Link>
            <Link
              href="/services"
              className="outline-btn px-7 py-3 rounded-full text-sm font-bold w-full sm:w-auto"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
