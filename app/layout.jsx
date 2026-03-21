export const metadata = {
  title: "Profile Picture Checker",
  description: "A single-purpose page: check a profile picture and see where it appears.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
