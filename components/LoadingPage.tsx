import styles from '@/src/css/loadingPage.module.css';
import Image from 'next/image';
import pokeball from '@/src/img/Poke_Ball.webp';

export default function LoadingPage() {
  return (
    <div className={styles.container}>
      <div className={styles.loaderCard}>
        <Image
          src={pokeball}
          alt="Loading Pokéball"
          className={styles.pokemon}
          width={180}
          height={180}
          priority
        />
        <p className={styles.text}>Loading Pokédex...</p>
      </div>
    </div>
  );
}
