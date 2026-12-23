import Link from "next/link";
import "./global.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <nav className="grid grid-cols-2 bg-gray-300">
          <div className="text-blue-900 p-4 m-3 text-2xl font-bold cursor-pointer">
            TECHAGENCY
          </div>
          <div>
            <ul className="flex gap-4 p-4 m-2 text-xl font-semibold">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
