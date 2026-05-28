'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function Write() {
  const [title, setTitle] = useState('');   // 제목 상태
  const [content, setContent] = useState(''); // 내용 상태 추가!
  const [isPublic, setIsPublic] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("로그인이 필요합니다.");

    const { error } = await supabase
      .from('books')
      .insert([{ 
        title: title, 
        content: content, // 내용도 같이 저장
        is_public: isPublic, 
        user_id: user.id 
      }]);

    if (error) alert("저장 실패: " + error.message);
    else router.push('/list');
  };

  return (
    <div className="p-10 text-white">
      <h1 className="text-2xl font-bold mb-5">기록 남기기</h1>
      
      {/* 제목 입력 */}
      <input 
        className="block w-full p-2 mb-2 bg-gray-800 rounded"
        placeholder="제목을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      {/* 내용 입력 */}
      <textarea 
        className="block w-full p-2 mb-4 bg-gray-800 rounded"
        placeholder="내용을 입력하세요"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* 공개 설정 */}
      <label className="flex items-center mb-4">
        <input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} />
        <span className="ml-2">전체 공개하기</span>
      </label>

      <button onClick={handleSubmit} className="bg-blue-600 px-4 py-2 rounded">저장하기</button>
    </div>
  );
}