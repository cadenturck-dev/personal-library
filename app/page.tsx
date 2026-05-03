'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [books, setBooks] = useState<any[]>([])

  useEffect(() => {
    fetchBooks()
  }, [])

  async function fetchBooks() {
    const { data } = await supabase
      .from('books')
      .select('*')

    if (data) {
      setBooks(data)
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        My Library
      </h1>

      <div className="space-y-4">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-zinc-900 p-4 rounded-xl"
          >
            <h2 className="text-xl font-semibold">
              {book.title}
            </h2>

            <p className="text-gray-400">
              {book.author}
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}