import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Japan Winter Journey 2027',
  description: 'A winter road trip through Osaka, Kobe, Kyoto and Takayama.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
