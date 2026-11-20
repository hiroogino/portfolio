import styles from "./PagePlaceholder.module.css";

export default function PagePlaceholder({ title }: { title: string }) {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.note}>準備中 / Coming soon</p>
    </div>
  );
}
