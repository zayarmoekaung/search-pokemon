'use client';

import { useRouter } from 'next/navigation';
import { Pokemon } from '@/types/pokemon';

interface PokemonResultProps {
  pokemon: Pokemon | null | undefined;
  loading: boolean;
  error: any;
}

export default function PokemonResult({ pokemon, loading, error }: PokemonResultProps) {
  const router = useRouter();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!pokemon) return <p>No Pokémon found.</p>;

  const handleEvolutionClick = (name: string) => {
    router.push(`/?name=${encodeURIComponent(name.toLowerCase())}`);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 border rounded shadow">
      <h2 className="text-2xl font-bold">{pokemon.name} (#{pokemon.number})</h2>
      <p><strong>Types:</strong> {pokemon.types.join(', ')}</p>
      <h3 className="text-xl font-semibold mt-4">Attacks</h3>
      <div className="ml-4">
        <h4 className="font-medium">Fast Attacks:</h4>
        <ul className="list-disc ml-6">
          {pokemon.attacks.fast.map((attack) => (
            <li key={attack.name}>
              {attack.name} ({attack.type}, {attack.damage} damage)
            </li>
          ))}
        </ul>
        <h4 className="font-medium mt-2">Special Attacks:</h4>
        <ul className="list-disc ml-6">
          {pokemon.attacks.special.map((attack) => (
            <li key={attack.name}>
              {attack.name} ({attack.type}, {attack.damage} damage)
            </li>
          ))}
        </ul>
      </div>
      <h3 className="text-xl font-semibold mt-4">Evolutions</h3>
    {pokemon.evolutions ? (
              <ul className="list-disc ml-6">
        {pokemon.evolutions.length > 0 ? (
          pokemon.evolutions.map((evolution) => (
            <li key={evolution.id}>
              <button
                onClick={() => handleEvolutionClick(evolution.name)}
                className="text-blue-500 hover:underline"
              >
                {evolution.name} (#{evolution.number})
              </button>
            </li>
          ))
        ) : (
          <li>No evolutions</li>
        )}
      </ul>
    ) :(
        <p>No evolutions</p>
    )

    }
    </div>
  );
}