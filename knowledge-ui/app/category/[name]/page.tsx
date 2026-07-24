'use client'

import { useEffect, useState } from 'react'

import {
  useParams,
  useRouter
} from 'next/navigation'

import api from '../../../services/api'

interface Entity {

  id: number

  name: string

  labels: string[]

}

export default function CategoryPage() {

  const params = useParams()

  const router = useRouter()

  const [entities, setEntities] = useState<Entity[]>([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetchEntities()

  }, [])

  const fetchEntities = async () => {

    try {

      const res = await api.get(
        `/category/${params.name}`
      )

      setEntities(res.data)

    } catch (err) {

      console.error(err)

    } finally {

      setLoading(false)

    }
  }

  return (

    <main className="min-h-screen bg-[#F5F5F5]">

      {/* HEADER */}

      <section className="bg-blue-700 text-white py-16 px-6">

        <div className="max-w-6xl mx-auto">

          <h1 className="text-5xl font-bold mb-4">

            {params.name}

          </h1>

          <p className="text-blue-100 text-lg">

            Daftar entitas dalam kategori {params.name}

          </p>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-6xl mx-auto py-16 px-6">

        {loading ? (

          <div className="text-center text-gray-500">

            Memuat data...

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {entities.map((item) => (

              <button
                key={item.id}
                onClick={() => router.push(`/entity/${item.id}`)}
                className="
                  bg-white
                  border
                  rounded-xl
                  p-6
                  text-left
                  hover:shadow-xl
                  hover:-translate-y-1
                  transition
                  overvlow-hidden
                "
              >

                <div className="text-2xl font-bold text-blue-800 mb-4 break-words">

                  {item.name}

                </div>

                <div className="flex flex-wrap gap-2">

                  {item.labels.map((label, i) => (

                    <span
                      key={i}
                      className="
                        text-xs
                        bg-blue-100
                        text-blue-700
                        px-3
                        py-1
                        rounded-full
                      "
                    >

                      {label}

                    </span>

                  ))}

                </div>

              </button>

            ))}

          </div>

        )}

      </section>

    </main>

  )
}