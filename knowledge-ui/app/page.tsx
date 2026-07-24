'use client'

import {
  Search,
  FileText,
} from 'lucide-react'

import { useRouter } from 'next/navigation'

import { useEffect, useState } from 'react'

import api from '../services/api'

export default function HomePage() {

  const router = useRouter()

  const [query, setQuery] = useState('')

  const [results, setResults] = useState<any[]>([])

  const [loading, setLoading] = useState(false)

  const handleSearch = () => {

    if (!query) return

    router.push(`/search?q=${query}`)

  }

  const fetchSuggestions = async (value: string) => {

    if (!value.trim()) {

      setResults([])

      return

    }

    try {

      setLoading(true)

      const res = await api.get(`/search?q=${value}`)

      setResults(res.data)

    } catch (err) {

      console.error(err)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {

    const delay = setTimeout(() => {

      fetchSuggestions(query)

    }, 300)

    return () => clearTimeout(delay)

  }, [query])

  return (

    <main className="min-h-screen bg-[#F5F5F5]">

      {/* NAVBAR */}

      <nav className="bg-blue-700 text-white px-10 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          {/* <div className="w-12 h-12 bg-white rounded"></div> */}

          <div>

            <div className="font-bold text-lg">
              SPBE
            </div>

            <div className="text-sm opacity-80">
              Kota Bogor
            </div>

          </div>

        </div>

        <div className="flex gap-8 text-sm">

          <a href="#">Beranda</a>

          <a href="#">Regulasi</a>

          <a href="#">Artikel</a>

          <a href="#">Forum Diskusi</a>

          <a href="#">Basis Pengetahuan</a>

          <a href="#">Dashboard</a>

        </div>

      </nav>

      {/* HERO */}

      {/* <section className="h-[500px] flex flex-col justify-center items-center text-center px-6">

        <h1 className="text-6xl font-bold text-blue-900 leading-tight max-w-5xl">

          Sistem Manajemen
          <br />
          Pengetahuan Kota Bogor

        </h1>

        <p className="mt-8 text-gray-600 max-w-3xl text-lg leading-relaxed">

          Platform komprehensif yang dirancang untuk memusatkan,
          mengorganisir, dan mendistribusikan pengetahuan
          pemerintahan di seluruh departemen dan pemangku
          kepentingan dengan presisi dan efisiensi.

        </p>

      </section> */}

      {/* SEARCH */}

      <section className="max-w-5xl mx-auto py-20 px-6">

        <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">

          Knowledge-Search SPBE Kota Bogor

        </h2>
        <div className="relative">

          {/* INPUT */}

          <div className="flex border bg-white shadow rounded overflow-hidden">

            <div className="flex items-center px-5">

              <Search className="text-gray-500" />

            </div>

            <input
              type="text"
              placeholder="Masukkan kata kunci aplikasi, data, dinas..."
              className="flex-1 p-5 outline-none text-gray-800"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {

                if (e.key === 'Enter') {

                  handleSearch()

                }

              }}
            />

            <button
              onClick={handleSearch}
              className="bg-blue-700 hover:bg-blue-800 text-white px-10"
            >

              CARI

            </button>

          </div>

          {/* AUTOCOMPLETE */}

          {query && (

            <div className="absolute w-full bg-white border shadow-lg rounded-b-lg z-50 max-h-[400px] overflow-auto">

              {loading && (

                <div className="p-4 text-gray-500 text-sm">

                  Mencari...

                </div>

              )}

              {!loading && results.length === 0 && (

                <div className="p-4 text-gray-500 text-sm">

                  Tidak ada hasil ditemukan

                </div>

              )}

              {!loading && results.map((item) => (

                <div
                  key={item.id}
                  onClick={() => router.push(`/entity/${item.id}`)}
                  className="border-b last:border-none p-4 hover:bg-blue-50 cursor-pointer transition"
                >

                  <div className="font-semibold text-gray-800">

                    {item.name}

                  </div>

                  <div className="text-sm text-gray-500 mt-1">

                    {item.labels?.join(', ')}

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>

      {/* KATEGORI PENGETAHUAN */}

      <section className="max-w-6xl mx-auto px-6 pb-24">

        <h2 className="text-3xl font-bold text-blue-900 mb-2">

          Kategori Pengetahuan

        </h2>

        <p className="text-gray-500 mb-10">

          Jelajahi basis pengetahuan SPBE berdasarkan Arsitektur SPBE.

        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {[
            {
              title: 'Aplikasi',
              desc: 'Basis pengetahuan aplikasi pemerintahan dan layanan digital.',
              slug: 'Aplikasi'
            },
            {
              title: 'Layanan',
              desc: 'Informasi layanan publik dan layanan pemerintahan.',
              slug: 'Layanan'
            },
            {
              title: 'Data dan Informasi',
              desc: 'Kumpulan data, metadata, dan informasi strategis.',
              slug: 'DataDanInformasi'
            },
            {
              title: 'Infrastruktur',
              desc: 'Infrastruktur SPBE dan teknologi pendukung.',
              slug: 'Infrastruktur'
            },
            {
              title: 'Keamanan Informasi',
              desc: 'Pengetahuan keamanan sistem dan tata kelola informasi.',
              slug: 'KeamananInformasi'
            },
            {
              title: 'Proses Bisnis',
              desc: 'Proses bisnis pemerintahan dan alur kerja organisasi.',
              slug: 'ProsesBisnis'
            },
          ].map((item, i) => (

            <button
              key={i}
              onClick={() => router.push(`/category/${item.slug}`)}
              className="
                bg-white
                border
                rounded-xl
                p-8
                text-left
                hover:shadow-xl
                hover:-translate-y-1
                transition
              "
            >

              <div className="text-2xl font-bold text-blue-800 mb-4">

                {item.title}

              </div>

              <p className="text-gray-600 leading-relaxed">

                {item.desc}

              </p>

            </button>

          ))}

        </div>

      </section>
    </main>

  )

}