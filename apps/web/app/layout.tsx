import type { ReactNode } from 'react';
import './globals.css';
export const metadata = { title: 'AI Task Platform', description: 'AI-powered multi-tenant task and project management' };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
