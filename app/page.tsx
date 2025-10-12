'use client';

import { Suspense, useState, useEffect } from 'react';
import { useQuery } from '@apollo/client/react';
import SearchInput from '@/components/SearchInput';
import PokemonResult from '@/components/PokemonResult';
import LoadingPage from '@/components/LoadingPage';
import { GET_POKEMON } from '@/graphql/queries';
import { Pokemon } from '@/types/pokemon';
import styles from '@/src/css/pokedex.module.css';
import { pokedexFont } from '@/utils/fonts';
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
    <Suspense fallback={<LoadingPage />}>
      <main className={styles.main}>
        <div className={`${styles.pokedexContainer} ${pokedexFont.className}`}>
          <div className={styles.header}>
            <div className={styles.led}></div>
            <div className={styles.title}>Pokémon Search</div>
          </div>
          <SearchInput onSearch={handleSearch} />
          <PokemonResult pokemon={data?.pokemon} loading={loading} error={error} query={searchName} />
        </div>
      </main>
    </Suspense>
  );
}