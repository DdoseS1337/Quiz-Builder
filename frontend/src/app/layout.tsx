import "./globals.css";
import Providers from "./providers";

export const metadata = { title: "Quiz Builder" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-gray-50 text-gray-900">
        <div className="mx-auto max-w-4xl p-6">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}
