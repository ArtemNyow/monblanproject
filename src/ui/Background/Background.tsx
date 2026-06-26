import styles from "./Background.module.css";

export const Background = () => {
  return (
    <div className={styles.bgContainer}>
      <div className={styles.blobTop}></div>
      <div className={styles.blobBottom}></div>
    </div>
  );
};
