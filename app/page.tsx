"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleMoveToRoute = () => {
    router.push("/about");
  };

  return (
    <section className="w-full min-h-[85vh] bg-gray-100 flex items-center py-12 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Image */}
        <div className="flex justify-center">
          {/* Left Side: Image */}
<div className="flex justify-center overflow-hidden rounded-2xl">
  <Image
    src="/next1.jfif"
    alt="Next.js Framework"
    width={500}
    height={500}
    priority
    className="rounded-2xl shadow-lg object-cover w-full max-w-md transition-transform duration-300 ease-in-out hover:scale-90 cursor-pointer"
  />
</div>

          
        </div>

        {/* Right Side: Content & Buttons */}
        <div className="space-y-6 text-center md:text-left">
          <span className="inline-block bg-gray-200 text-gray-800 text-xs
           font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            TechAgency Demo
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Build Modern Web Apps with <span className="text-green-600">Next.js</span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Next.js is a React framework for building full-stack web applications. You use React Components to build user interfaces, and Next.js for additional features and optimizations. It automatically configures lower-level tools like bundlers and compilers so you can focus on shipping quickly.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-2">
            <button
              onClick={handleMoveToRoute}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition shadow-sm cursor-pointer"
            >
              Move to About
            </button>

            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-800 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-800 hover:text-white transition"
            >
              Next.js Documentation
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
