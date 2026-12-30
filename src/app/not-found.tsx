import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto flex min-h-[70vh] max-w-[1240px] flex-col justify-center px-5 py-20 sm:px-8 art-section art-silk">
        <p className="text-[13px] text-white/50">404</p>
        <h1 className="mt-4 max-w-[16ch] text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-[72px]">
          This page could not be found.
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center rounded-full bg-white px-6 text-[15px] font-semibold text-[#050506] hover:bg-white/90"
          >
            Back to home
          </Link>
          <Link
            href="/#packages"
            className="inline-flex min-h-[48px] items-center rounded-full border border-white/20 px-6 text-[15px] font-semibold text-white hover:border-white/50"
          >
            See pricing
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
