import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "HomeFlow Connect",
  description: "Find your home financing options",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body className="bg-[#050B14] text-white flex flex-col min-h-screen">

        {/* MAIN CONTENT */}
        <main className="flex-grow">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="text-gray-500 text-sm py-6 text-center border-t border-white/10">
          
          <div className="flex justify-center gap-4">
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="mt-2 text-xs">
            © {year} HomeFlow Connect
          </p>

        </footer>

      </body>
    </html>
  );
}
