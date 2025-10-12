export interface Pokemon {
  id: string;
  number: string;
  name: string;
  types: string[];
  attacks: {
    fast: { name: string; type: string; damage: number }[];
    special: { name: string; type: string; damage: number }[];
  };
  evolutions: { id: string; number: string; name: string }[];
}