import { useState } from "react";
import Link from "next/link";
import { Pokemon } from "@/types/pokemon";
import styles from "@/src/css/history.module.css";

interface SearchHistoryProps {
  history: Pokemon[];
}

export default function SearchHistory({ history }: SearchHistoryProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleHistory = showAll ? history : history.slice(0, 10);

  return (
    <div className={styles.historyContainer}>
      <h3 className={styles.historyTitle}>Search History</h3>
      <ul className={styles.historyList}>
        {visibleHistory.map((pokemon) => (
          <li key={pokemon.name}>
            <Link
              href={`/?name=${encodeURIComponent(pokemon.name)}`}
              className={styles.historyButton}
            >
              {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
            </Link>
          </li>
        ))}
      </ul>
      {history.length > 10 && (
        <button
          className={styles.toggleButton}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "See Less" : "See All"}
        </button>
      )}
    </div>
  );
}
