import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Transaction search', description: 'Compare transaction search algorithms.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
