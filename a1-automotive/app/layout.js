import './globals.css';

export const metadata = {
  title: 'A-1 Automotive & Repair | Honest Auto Repair in North Austin Since 1987',
  description: 'Family-owned Austin auto repair shop on Wagon Trail since 1996. Engine, brakes, electrical, A/C, and body work. Open Monday through Saturday, 9am-5pm. Call (512) 837-1779.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
