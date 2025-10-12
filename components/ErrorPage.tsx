import styles from '@/src/css/errorPage.module.css';
import Image from 'next/image';
import sadPikachu from '@/src/img/sad-pikachu.png';

export default function ErrorPage({ message = "An unexpected error occurred!" }) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <Image
          src={sadPikachu}
          alt="Error Pikachu"
          className={styles.pokemon}
          width={180}
          height={180}
          priority
        />
        <h1 className={styles.title}>Error</h1>
        <p className={styles.message}>{message}</p>
        <button className={styles.button} onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    </div>
  );
}
