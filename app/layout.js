export const metadata = {
  title: 'Dark Mode Toggle',
  description: 'A simple dark mode toggle button',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
