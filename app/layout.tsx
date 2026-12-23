import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'BelajarPas — Kenali cara belajarmu', description: 'Temukan strategi belajar yang terasa pas untukmu.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="id"><body>{children}</body></html>; }
