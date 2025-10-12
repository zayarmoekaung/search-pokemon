import styles from "@/src/css/typeBadge.module.css";

export default function TypeBadge({ type }: { type: string }) {
  const colorClass = styles[type.toLowerCase()] || styles.default;
  return <span className={`${styles.badge} ${colorClass}`}>{type}</span>;
}
