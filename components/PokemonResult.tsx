'use client';

import { useRouter } from 'next/navigation';
import { Pokemon } from '@/types/pokemon';
import TypeBadge from "./TypeBadge";
import LoadingPage from './LoadingPage';
import ErrorPage from './ErrorPage';
import NoPokemonPage from './NoPokemonPage';
import styles from "@/src/css/pokemonResult.module.css"

interface PokemonResultProps {
  pokemon: Pokemon | null | undefined;
  loading: boolean;
  error: any;
  query?: string;
}

export default function PokemonResult({ pokemon, loading, error, query }: PokemonResultProps) {
  const router = useRouter();

  if (loading) return <LoadingPage />;
  if (error) return <ErrorPage message={error.message} />;
  if (!pokemon) return <NoPokemonPage query={query}/>  ;

  const handleEvolutionClick = (name: string) => {
    router.push(`/?name=${encodeURIComponent(name.toLowerCase())}`);
  };

  return (
    <>
    {pokemon && (
        <div className={styles.displayPanel}>
          <h2 className={styles.pokemonName}>
            {pokemon.name} <span>#{pokemon.number}</span>
          </h2>

          <div className={styles.typeSection}>
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>

          <div className={styles.section}>
            <h3>Attacks</h3>
            <div className={styles.attackGroup}>
              <h4>Fast Attacks:</h4>
              <ul>
                {pokemon.attacks.fast.map((atk) => (
                  <li key={atk.name}>
                    {atk.name} ({atk.type}, {atk.damage} dmg)
                  </li>
                ))}
              </ul>
              <h4>Special Attacks:</h4>
              <ul>
                {pokemon.attacks.special.map((atk) => (
                  <li key={atk.name}>
                    {atk.name} ({atk.type}, {atk.damage} dmg)
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Evolutions</h3>
            <ul>
              {pokemon.evolutions?.length ? (
                pokemon.evolutions.map((evo) => (
                  <li key={evo.id}>
                    <button
                      onClick={() => handleEvolutionClick(evo.name)}
                      className={styles.evolutionButton}
                    >
                      {evo.name} (#{evo.number})
                    </button>
                  </li>
                ))
              ) : (
                <li>No evolutions</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}