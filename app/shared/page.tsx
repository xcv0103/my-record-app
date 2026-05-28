'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import Link from 'next/link';

export default function Shared() {
  const [sharedBooks, setSharedBooks] = useState<any[]>([]);

  useEffect(() => {
    const fetchSharedBooks = async () => {
      const { data } = await supabase
        .from('books')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false });
      
      if (data) setSharedBooks(data);
    };
    fetchSharedBooks();
  }, []);

  return (
    <main className="p-10 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-5 text-white">기록 공유실</h1>
      {sharedBooks.length === 0 ? (
        <p className="text-gray-500">아직 공개된 기록이 없네요!</p>
      ) : (
        sharedBooks.map((book) => (
          <Link 
            key={book.id} 
            href={`/book/${book.id}`} 
            className="block bg-gray-900 p-4 rounded mb-3 border-l-4 border-green-500 hover:bg-gray-800 transition"
          >
            <h3 className="font-bold text-white">{book.title}</h3>
          </Link>
        ))
      )}
    </main>
  );
}