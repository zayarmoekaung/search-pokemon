'use client';

import { Suspense, useState, useEffect } from 'react';
import { useQuery } from '@apollo/client/react';
import SearchInput from '@/components/SearchInput';
import PokemonResult from '@/components/PokemonResult';
import LoadingPage from '@/components/LoadingPage';
import SearchHistory from '@/components/History';
import { GET_POKEMON } from '@/graphql/queries';
import { Pokemon } from '@/types/pokemon';
import styles from '@/src/css/pokedex.module.css';
import { pokedexFont } from '@/utils/fonts';

export default function Home() {
  const [searchName, setSearchName] = useState('');
  const [cachedPokemons, setCachedPokemons] = useState<{ [key: string]: Pokemon }>({});
  const [history, setHistory] = useState<string[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    const storedCache = JSON.parse(localStorage.getItem('cachedPokemons') || '{}');
    const storedHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    setCachedPokemons(storedCache);
    setHistory(storedHistory);
  }, []);

  const { data, loading, error } = useQuery<{ pokemon: Pokemon }>(GET_POKEMON, {
    variables: { name: searchName },
    skip: !searchName || !!cachedPokemons[searchName.toLowerCase()],
  });

  useEffect(() => {
    if (data?.pokemon) {
      const lowerName = data.pokemon.name.toLowerCase();

      setCachedPokemons((prev) => {
        const updated = { ...prev, [lowerName]: data.pokemon };
        localStorage.setItem('cachedPokemons', JSON.stringify(updated));
        return updated;
      });

      setHistory((prev) => {
        const updated = prev.includes(lowerName) ? prev : [lowerName, ...prev];
        localStorage.setItem('searchHistory', JSON.stringify(updated));
        return updated;
      });

      setSelectedPokemon(data.pokemon);
    }
  }, [data]);

  const handleSearch = (name: string) => {
    const lowerName = name.trim().toLowerCase();
    if (!lowerName) return;

    if (cachedPokemons[lowerName]) {
      setSelectedPokemon(cachedPokemons[lowerName]);
      setHistory((prev) => {
        const updated = prev.includes(lowerName) ? prev : [lowerName, ...prev];
        localStorage.setItem('searchHistory', JSON.stringify(updated));
        return updated;
      });
      return;
    }

    setSearchName(lowerName);
    setSelectedPokemon(null);
  };

  return (
    <Suspense fallback={<LoadingPage />}>
      <main className={styles.main}>
        <div className={`${styles.pokedexContainer} ${pokedexFont.className}`}>
          <div className={styles.header}>
            <div className={styles.led}></div>
            <div className={styles.title}>Pokémon Search</div>
          </div>

          <SearchInput onSearch={handleSearch} />

          {history.length > 0 && (
            <SearchHistory history={history.map((name) => cachedPokemons[name]).filter(Boolean) as Pokemon[]} onView={handleSearch} />
          )}
          <PokemonResult
            pokemon={selectedPokemon || data?.pokemon}
            loading={loading}
            error={error}
            query={searchName}
          />
        </div>
      </main>
    </Suspense>
  );
}
