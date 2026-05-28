'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import Link from 'next/link';

export default function List() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      // RLS 정책에 의해 내 글과 전체 공개 글이 모두 조회됩니다.
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false }); // 최신순 정렬
      
      if (error) {
        console.error("데이터 불러오기 에러:", error);
      } else {
        console.log("불러온 데이터:", data); // 데이터 확인용 로그
        setBooks(data || []);
      }
      setLoading(false);
    };
    
    fetchBooks();
  }, []);

  if (loading) return <div className="p-10 text-white">로딩 중...</div>;

  return (
    <div className="p-10 text-white">
      <h1 className="text-2xl font-bold mb-5">기록 공유실</h1>
      
      {books.length === 0 ? (
        <p>표시할 기록이 없습니다.</p>
      ) : (
        books.map((book) => (
          <Link href={`/book/${book.id}`} key={book.id}>
            <div className="bg-gray-800 p-4 mb-2 rounded hover:bg-gray-700 transition flex justify-between">
              <span>{book.title}</span>
              {/* 공개 글인지 비공개 글인지 표시 */}
              <span className="text-xs text-gray-400">
                {book.is_public ? '전체공개' : '비공개'}
              </span>
            </div>
          </Link>
        ))
      )}
    </div>
  );
}