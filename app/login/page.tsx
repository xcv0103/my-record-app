'use client';

import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient'; // 회원가입과 같은 경로!
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    // 1. Supabase 로그인 함수 호출
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    // 2. 에러 처리
    if (error) {
      alert('로그인 실패: ' + error.message);
    } else {
      // 3. 성공 시 메인 페이지로 이동
      alert('로그인 성공!');
      router.push('/'); 
    }
  };

  return (
    <main className="p-10 max-w-sm mx-auto text-white">
      <h1 className="text-2xl font-bold mb-6 text-center">로그인</h1>
      
      <div className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="이메일 주소"
          className="p-3 bg-gray-800 rounded border border-gray-700 text-white"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="비밀번호"
          className="p-3 bg-gray-800 rounded border border-gray-700 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="bg-blue-600 p-3 rounded font-bold hover:bg-blue-700 transition"
        >
          로그인하기
        </button>
      </div>
    </main>
  );
}