import { Anton, Space_Mono } from 'next/font/google';

// Shared across every section so headings/body text stay in sync.
// Import { anton, mono } from wherever you need them.
export const anton = Anton({ subsets: ['latin'], weight: '400', display: 'swap' });
export const mono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' });