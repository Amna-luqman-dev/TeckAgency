import Link from "next/link";

export default function AboutPage() {
  const features = [
    {
      title: "App Router",
      description:
        "File-system based routing that makes creating pages like Home, About, and Contact effortless and fast.",
    },
    {
      title: "Server & Client Components",
      description:
        "Combines fast server-side rendering with interactive client-side features like buttons and forms.",
    },
    {
      title: "Full-Stack API Routes",
      description:
        "Built-in backend support to handle form submissions and database connections without a separate server.",
    },
    {
      title: "Built-in Optimization",
      description:
        "Automatic image, font, and script optimizations for top performance and smooth user experience.",
    },
  ];

  const techStack = [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "React",
    "App Router",
    "Next.js API Routes",
  ];

  return (
    <section className="w-full min-h-screen bg-gray-50 py-14 px-6 md:px-16">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* 1. Header & Intro */}
        <div className="text-center space-y-4">
          <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            About TechAgency
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
            How This Project is Built
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            TechAgency is a full-stack Next.js demo application built to showcase modern routing, clean UI components, and backend API integration.
          </p>
        </div>

        {/* 2. Installation Process Section */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">
            1. Quick Installation Process
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            To set up a new Next.js project with TypeScript and Tailwind CSS, run the following command in your terminal:
          </p>
          <div className="bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm overflow-x-auto">
            <code>npx create-next-app@latest tech-agency-nextjs</code>
          </div>
          <p className="text-gray-500 text-xs">
            * Select Yes for TypeScript, Tailwind CSS, and App Router during setup.
          </p>
        </div>

        {/* 3. Core Features Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 text-center md:text-left">
            2. Key Next.js Features Used
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:border-green-500 transition"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Project Folder Structure */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">
            3. Project Folder Structure
          </h2>
          <p className="text-gray-600 text-sm">
            Our application follows the standard Next.js App Router architecture:
          </p>
          <pre className="bg-gray-900 text-gray-200 p-5 rounded-xl font-mono text-sm overflow-x-auto leading-relaxed">
{`my-next-app/
├── app/
│   ├── about/
│   │   └── page.tsx        # About & Installation Guide
│   ├── contact/
│   │   └── page.tsx        # Contact Form (Frontend)
│   ├── api/
│   │   └── contact/
│   │       └── route.ts    # Backend API Handler
│   ├── layout.tsx          # Shared Navbar & Layout
│   └── page.tsx            # Home Page
└── public/
    └── next1.jfif          # Static Assets`}
          </pre>
        </div>

        {/* 5. Tech Stack Badges */}
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Technologies Used</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 6. Call to Action (Move to Contact Page) */}
        <div className="bg-gray-900 text-white p-8 md:p-10 rounded-2xl text-center space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold">
            Want to Test Our Backend Contact Form?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm md:text-base">
            Head over to the Contact page to send a message and see how Next.js API routes process data on the server.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block bg-green-600 text-white px-7 py-3 rounded-lg font-medium hover:bg-green-700 transition"
            >
              Go to Contact Page
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
