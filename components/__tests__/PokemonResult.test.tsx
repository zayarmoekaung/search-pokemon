import { render, screen } from '@testing-library/react';
import PokemonResult from '@/components/PokemonResult';
import { Pokemon } from '@/types/pokemon';

const mockBulbasaur: Pokemon = {
  id: '1',
  number: '001',
  name: 'Bulbasaur',
  types: ['Grass', 'Poison'],
  attacks: { fast: [], special: [] },
  evolutions: [],
};

const mockCharmander: Pokemon = {
  id: '2',
  number: '004',
  name: 'Charmander',
  types: ['Fire'],
  attacks: { fast: [], special: [] },
  evolutions: [],
};

const mockSquirtle: Pokemon = {
  id: '3',
  number: '007',
  name: 'Squirtle',
  types: ['Water'],
  attacks: { fast: [], special: [] },
  evolutions: [],
};

describe('PokemonResult', () => {
  test('renders Bulbasaur with Grass type', () => {
    render(<PokemonResult pokemon={mockBulbasaur} loading={false} error={null} />);
    expect(screen.getByText(/Bulbasaur/)).toBeInTheDocument();
    expect(screen.getByText(/Grass, Poison/)).toBeInTheDocument();
  });

  test('renders Charmander with Fire type', () => {
    render(<PokemonResult pokemon={mockCharmander} loading={false} error={null} />);
    expect(screen.getByText(/Charmander/)).toBeInTheDocument();
    expect(screen.getByText(/Fire/)).toBeInTheDocument();
  });

  test('renders Squirtle with Water type', () => {
    render(<PokemonResult pokemon={mockSquirtle} loading={false} error={null} />);
    expect(screen.getByText(/Squirtle/)).toBeInTheDocument();
    expect(screen.getByText(/Water/)).toBeInTheDocument();
  });

  test('displays no Pokémon found message when pokemon is null', () => {
    render(<PokemonResult pokemon={null} loading={false} error={null} />);
    expect(screen.getByText(/No Pokémon found/)).toBeInTheDocument();
  });
});