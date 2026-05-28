'use client';
import Link from 'next/link';

// 함수 이름(Home)은 대문자로 시작해야 합니다!
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-10 text-center">
      <h1 className="text-4xl font-bold text-white mb-10">유저의 기록실에 오신 것을 환영합니다!</h1>
      <Link href="/list" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition">
        나의 기록실로 이동
      </Link>
    </main>
  );
}