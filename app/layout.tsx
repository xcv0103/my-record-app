// app/layout.tsx
import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-black text-white">
        <nav className="p-6 border-b border-gray-800 flex justify-between items-center max-w-4xl mx-auto">
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            독서 기록실
          </Link>
          <div className="flex gap-6 font-medium">
            <Link href="/list" className="hover:text-blue-400">나의 기록실</Link>
            {/* 이 부분이 추가되었는지 확인하세요! */}
            <Link href="/shared" className="hover:text-blue-400">기록 공유실</Link> 
            <Link href="/write" className="hover:text-blue-400">기록 추가</Link>
          </div>
        </nav>
        
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}