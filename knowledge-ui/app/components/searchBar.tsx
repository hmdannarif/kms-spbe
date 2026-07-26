"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import api from '../../services/api'

interface SearchResult {
  id: number;
  name: string;
  labels: string[];
}

export default function SearchBar() {

  const [query, setQuery] = useState("");

  const [results, setResults] = useState<SearchResult[]>([]);

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {

    if (!query) {
      setResults([]);
      return;
    }

    const fetchSearch = async () => {

      setLoading(true);

      try {

        const res = await api.get(
          `/search?q=${query}`
        );

        setResults(res.data);

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);
      }
    };

    const debounce = setTimeout(() => {

      fetchSearch();

    }, 300);

    return () => clearTimeout(debounce);

  }, [query]);

  return (

    <div className="w-full max-w-3xl mx-auto relative">

      <div className="flex items-center bg-white border rounded-xl shadow-sm overflow-hidden">

        <div className="px-4 text-black-400">
          <Search size={20} />
        </div>

        <input
          type="text"
          placeholder="Cari pengetahuan..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-4 outline-none"
        />

      </div>

      {results.length > 0 && (

        <div className="absolute w-full bg-white border rounded-xl mt-2 shadow-lg z-50 overflow-hidden">

          {results.map((item) => (

            <button
              key={item.id}
              onClick={() => router.push(`/entity/${item.id}`)}
              className="w-full text-left px-4 py-3 hover:bg-gray-100 border-b"
            >

              <p className="font-semibold">
                {item.name}
              </p>

              <p className="text-sm text-gray-500">
                {item.labels.join(", ")}
              </p>

            </button>

          ))}

        </div>

      )}

    </div>
  );
}