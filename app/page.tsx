'use client';

import { Suspense, useState, useEffect } from 'react';
import { useQuery } from '@apollo/client/react';
import SearchInput from '@/components/SearchInput';
import PokemonResult from '@/components/PokemonResult';
import { GET_POKEMON } from '@/graphql/queries';
import { Pokemon } from '@/types/pokemon';

export default function Home() {
  const [searchName, setSearchName] = useState('');
  const { data, loading, error } = useQuery<{ pokemon: Pokemon }>(GET_POKEMON, {
    variables: { name: searchName },
    skip: !searchName,
  });

  useEffect(() => {
    if (data?.pokemon) {
      const cachedPokemons = JSON.parse(localStorage.getItem('cachedPokemons') || '{}');
      cachedPokemons[data.pokemon.name.toLowerCase()] = data.pokemon;
      localStorage.setItem('cachedPokemons', JSON.stringify(cachedPokemons));
    }
  }, [data]);

  const handleSearch = (name: string) => {
    const cachedPokemons = JSON.parse(localStorage.getItem('cachedPokemons') || '{}');
    if (cachedPokemons[name]) {
      setSearchName(name);
    } else {
      setSearchName(name);
    }
  };

  return (
    <main className="min-h-screen p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Pokémon Search</h1>
      <SearchInput onSearch={handleSearch} />
      <Suspense fallback={<p>Loading Pokémon...</p>}>
        <PokemonResult pokemon={data?.pokemon} loading={loading} error={error} />
      </Suspense>
    </main>
  );
}