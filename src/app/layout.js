import "./globals.css";

export const metadata = {
  title: "eg_dep — Next.js dummy",
  description: "Test app for mini-railway Docker deploys",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
