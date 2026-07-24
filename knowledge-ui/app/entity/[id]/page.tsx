'use client'

import { useEffect, useState } from 'react'

import { useParams } from 'next/navigation'

import api from '../../../services/api'

export default function EntityPage() {

  const params = useParams()

  const id = params.id

  const [entity, setEntity] = useState<any>(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetchEntity()

  }, [])

  const fetchEntity = async () => {

    try {

      const res = await api.get(
        `/entity/${id}`
      )

      setEntity(res.data)

    } catch (err) {

      console.error(err)

    } finally {

      setLoading(false)

    }

  }

  if (loading) {

    return (

      <div className="p-10">

        Loading...

      </div>

    )

  }

  if (!entity) {

    return (

      <div className="p-10">

        Entity tidak ditemukan

      </div>

    )

  }

  return (

    <main className="min-h-screen bg-[#F5F5F5]">

      {/* HEADER */}

      <section className="bg-white border-b">

        <div className="max-w-7xl mx-auto px-10 py-10">

          <h1 className="text-5xl font-bold text-blue-800">

            {entity.properties.Nama || entity.properties.name}

          </h1>

          <p className="mt-5 text-lg text-gray-600 max-w-4xl leading-relaxed">

            {entity.properties.Deskripsi || 'Tidak ada deskripsi'}

          </p>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-10 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}

          <div className="lg:col-span-2 space-y-8">

            {/* INFORMASI UTAMA */}

            <div className="bg-white rounded-2xl border p-8">

              <h2 className="text-2xl font-bold mb-6 text-blue-800">

                Informasi Utama

              </h2>

              <table className="w-full">

                <tbody>

                  {Object.entries(entity.properties).map(

                    ([key, value]: any) => (

                      <tr
                        key={key}
                        className="border-b"
                      >

                        <td className="py-4 font-semibold text-gray-700 w-[250px]">

                          {key}

                        </td>

                        <td className="py-4 text-gray-600">

                          {String(value)}

                        </td>

                      </tr>

                    )

                  )}

                </tbody>

              </table>

            </div>

            {/* RELATIONS */}

            <div className="bg-white rounded-2xl border p-8">

              <h2 className="text-2xl font-bold mb-6 text-blue-800">

                Relasi Pengetahuan

              </h2>

              <div className="space-y-4">

                {entity.relations.map(

                  (rel: any, i: number) => (

                    <div
                      key={i}
                      className="border rounded-xl p-5 hover:bg-gray-50 transition overflow-hidden"
                    >

                      <div className="text-sm text-blue-700 font-semibold uppercase">

                        {rel.relation}

                      </div>

                      <a
                        href={`/entity/${rel.targetId}`}
                        className="text-xl font-semibold text-gray-800 hover:text-blue-700 break-words"
                      >

                        {rel.targetName}

                      </a>

                      <div className="text-sm text-gray-500 mt-2">

                        {rel.targetLabels?.join(', ')}

                      </div>

                    </div>

                  )

                )}

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="space-y-8">

            {/* TAXONOMY */}

            <div className="bg-white rounded-2xl border p-8">

              <h2 className="text-2xl font-bold mb-6 text-blue-800">

                Taksonomi

              </h2>

              <div className="space-y-4">

                <div>

                  <div className="text-sm text-gray-500">

                    Labels

                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">

                    {entity.labels?.map(

                      (label: string) => (

                        <span
                          key={label}
                          className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                        >

                          {label}

                        </span>

                      )

                    )}

                  </div>

                </div>

              </div>

            </div>

            {/* URI */}

            <div className="bg-white rounded-2xl border p-8">

              <h2 className="text-2xl font-bold mb-6 text-blue-800">

                URI Ontology

              </h2>

              <div className="text-sm text-gray-600 break-all">

                {entity.properties.uri}

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>

  )

}