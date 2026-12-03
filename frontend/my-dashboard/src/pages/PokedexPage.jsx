import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { POKEMON_TYPE_COLOURS } from '../constants/pokemonTypeColours';
import Pagination from '../components/common/Pagination';


const DEFAULT_TOTAL_COUNT = 1351;
const LIMIT_STEP = 20;

export default function PokedexPage() {
  const [pokemonList, setPokemonList] = useState([]);
  const [totalCount, setTotalCount] = useState(DEFAULT_TOTAL_COUNT);
  const [limit, setLimit] = useState(20);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const hasMoreInBatch = offset + limit < totalCount;

  const handlePageChange = (newPage) => {
    const clampedPage = Math.max(1, Math.min(totalPages, newPage));
    setOffset((clampedPage - 1) * limit);
  };

  const handleLoadMore = () => {
    setLimit((prev) => Math.min(totalCount, prev + LIMIT_STEP));
  };

  const handleSurpriseMe = () => {
    if (totalPages <= 1) return;

    let randomPage = Math.floor(Math.random() * totalPages) + 1;

    // Avoid landing on the exact same page twice in a row
    if (randomPage === currentPage) {
      randomPage = (randomPage % totalPages) + 1;
    }

    setOffset((randomPage - 1) * limit);
  };

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError('');

    axios
      .get('/Pokedex/pokeapi', {
        params: { limit, offset },
        headers: { accept: '*/*' },
      })
      .then((response) => {
        if (!isMounted) return;

        const data = response.data || {};
        if (Array.isArray(data.pokemonList)) {
          setPokemonList(data.pokemonList);
        } else if (Array.isArray(data)) {
          setPokemonList(data);
        } else {
          setPokemonList([]);
        }

        if (typeof data.totalCount === 'number' && data.totalCount > 0) {
          setTotalCount(data.totalCount);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.response?.data?.message || err.message || 'Failed to load pokedex data');
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [limit, offset]);

  return (
    <div className="space-y-6">
      {/* Header & Top Pagination */}
      <div className="bg-[#1a1d3a] p-5 rounded-xl border border-slate-800/60 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">Pokedex (C# API)</h1>
          <p className="text-xs text-slate-400 mt-1">
            GET /Pokedex/pokeapi?limit={limit}&amp;offset={offset} • Page {currentPage} of {totalPages} ({totalCount} total)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={loading || totalPages <= 1}
            onClick={handleSurpriseMe}
            className="px-3.5 h-8 rounded-lg text-xs font-semibold bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-slate-950 disabled:opacity-40 transition"
          >
            Show Random Pokemon
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={offset === 0 || loading}
              onClick={() => setOffset((prev) => Math.max(0, prev - limit))}
              className="px-3 h-8 rounded-lg text-xs font-medium bg-[#23274d] text-slate-200 disabled:opacity-40 hover:bg-indigo-600 transition"
            >
              Previous
            </button>

            <button
              type="button"
              disabled={loading || offset + limit >= totalCount}
              onClick={() => setOffset((prev) => Math.min(Math.max(0, totalCount - limit), prev + limit))}
              className="px-3 h-8 rounded-lg text-xs font-medium bg-indigo-600 text-white disabled:opacity-40 hover:bg-indigo-500 transition"
            >
              Next {limit}
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="bg-[#1a1d3a] p-6 rounded-xl border border-slate-800/60 text-sm text-slate-400">
          Loading Pokémon from localhost:5096...
        </div>
      )}

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/40 text-rose-300 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pokemonList.map((poke) => (
              <div
                key={`${poke.name}-${poke.image}`}
                className="bg-[#1a1d3a] p-4 rounded-xl border border-slate-800/60 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={poke.image}
                    alt={poke.name}
                    className="w-16 h-16 object-contain bg-[#151830] rounded-lg p-1.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-white capitalize truncate">
                      {poke.name}
                    </h2>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {(poke.types || []).map((type) => {
                        const normalizedType = String(type).toLowerCase();
                        const bgColor = POKEMON_TYPE_COLOURS[normalizedType] || '#6366f1';

                        return (
                          <span
                            key={type}
                            style={{ backgroundColor: bgColor }}
                            className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-full capitalize text-white`}
                          >
                            {type}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800/70 text-xs">
                  <div className="bg-[#151830] px-3 py-2 rounded-lg">
                    <span className="text-slate-400 block">Height</span>
                    <span className="text-white font-semibold">{poke.height}</span>
                  </div>
                  <div className="bg-[#151830] px-3 py-2 rounded-lg">
                    <span className="text-slate-400 block">Weight</span>
                    <span className="text-white font-semibold">{poke.weight}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Controls: Load More (+20 limit) & Page Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              disabled={!hasMoreInBatch || loading}
              onClick={handleLoadMore}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#23274d] border border-slate-700/70 text-slate-200 disabled:opacity-40 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white transition"
            >
              {hasMoreInBatch ? `Load More Pokemon` : 'All Pokémon in range loaded'}
            </button>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              disabled={loading}
            />
          </div>
        </>
      )}
    </div>
  );
}