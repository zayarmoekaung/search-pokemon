import styles from '@/src/css/noPokeonPage.module.css';
import Image from 'next/image';
import pokeball from '@/src/img/Poke_Ball.webp';

export default function NoPokemonPage({ query }: { query?: string }) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Image
          src={pokeball}
          alt="Empty Pokéball"
          className={styles.pokeball}
          width={160}
          height={160}
          priority
        />
        <h2 className={styles.title}>No Pokémon Found</h2>
        <p className={styles.text}>
          {query ? `We couldn’t find any Pokémon named “${query}”.` : "Try searching for a different Pokémon!"}
        </p>
      </div>
    </div>
  );
}
