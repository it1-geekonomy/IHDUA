import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/shared/components/navbar/NavbarShell";
import Footer from "@/shared/components/footer";

export const metadata: Metadata = {
  title: "Page Not Found | IHDUA",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-figtree text-sm font-semibold tracking-widest text-[#00191B]/60 uppercase">
            Error 404
          </p>
          <h1 className="font-lora mt-3 text-4xl font-semibold tracking-tight text-[#00191B] sm:text-5xl">
            Page not found
          </h1>
          <p className="font-manrope mt-4 text-base leading-relaxed text-[#00191B]/75">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been
            moved, removed, or the link might be incorrect.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="font-figtree inline-flex items-center justify-center bg-[#FFD638] px-6 py-3 text-sm font-bold text-[#00191B] transition-opacity hover:opacity-90"
            >
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="font-figtree inline-flex items-center justify-center border border-[#00191B]/20 px-6 py-3 text-sm font-semibold text-[#00191B] transition-colors hover:bg-[#00191B]/5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
