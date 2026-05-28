'use client';

import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient'; // lib 폴더가 루트에 있는 경로
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSignUp = async () => {
    // 1. Supabase 회원가입 함수 호출
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    // 2. 에러 처리
    if (error) {
      alert('회원가입 실패: ' + error.message);
    } else {
      // 3. 성공 시 로그인 페이지로 이동
      alert('회원가입 성공! 이제 로그인해 주세요.');
      router.push('/login'); 
    }
  };

  return (
    <main className="p-10 max-w-sm mx-auto text-white">
      <h1 className="text-2xl font-bold mb-6 text-center">회원가입</h1>
      
      <div className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="이메일 주소"
          className="p-3 bg-gray-800 rounded border border-gray-700 text-white"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="비밀번호 (7자 이상)"
          className="p-3 bg-gray-800 rounded border border-gray-700 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleSignUp}
          className="bg-green-600 p-3 rounded font-bold hover:bg-green-700 transition"
        >
          가입하기
        </button>
      </div>
    </main>
  );
}