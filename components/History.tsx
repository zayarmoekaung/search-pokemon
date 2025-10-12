import { useState } from "react";
import { Pokemon } from "@/types/pokemon";
import styles from "@/src/css/history.module.css";

interface SearchHistoryProps {
    history: Pokemon[];
    onView: (name: string) => void;
}

export default function SearchHistory({ history, onView }: SearchHistoryProps) {
    const [showAll, setShowAll] = useState(false);
    const visibleHistory = showAll ? history : history.slice(0, 10);
    const handleClick = (name: string) => {
        const url = `/?name=${encodeURIComponent(name)}`;
        window.history.pushState({}, '', url);
        onView(name);
    };
    return (
        <div className={styles.historyContainer}>
            <h3 className={styles.historyTitle}>Search History</h3>
            <ul className={styles.historyList}>
                {visibleHistory.map((pokemon) => (
                    <li key={pokemon.name}>
                        <button
                            className={styles.historyButton}
                            onClick={() => handleClick(pokemon.name)}
                        >
                            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                        </button>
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
