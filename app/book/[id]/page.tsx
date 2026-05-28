'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';
import { useParams, useRouter } from 'next/navigation';

export default function BookDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [book, setBook] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      const { data } = await supabase.from('books').select('*').eq('id', id).single();
      setBook(data);
    };
    init();
  }, [id]);

  const handleDelete = async () => {
    const { error } = await supabase.from('books').delete().eq('id', id);
    if (!error) { alert("삭제되었습니다."); router.push('/list'); }
  };

  if (!book) return <div className="text-white">로딩중...</div>;

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold">{book.title}</h1>
      <p className="mt-5">{book.content}</p>
      
      {/* 내가 쓴 글일 때만 삭제 버튼 표시 */}
      {user?.id === book.user_id && (
        <button className="bg-red-600 px-4 py-2 mt-10" onClick={handleDelete}>
          삭제하기
        </button>
      )}
    </div>
  );
}