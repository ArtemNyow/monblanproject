import type { Post } from "../../type/Post";
import styles from "./Item.module.css";
import { HiHeart, HiChat } from "react-icons/hi";
interface ItemProps {
  data: Post;
  viewMode: "grid" | "list";
}

export const Item = ({ data, viewMode }: ItemProps) => {
  return (
    <div
      className={`${styles.card} ${viewMode === "list" ? styles.cardList : ""}`}
    >
      <img src={data.imageUrl} alt="post" className={styles.image} />

      <div className={styles.content}>
        <div className={styles.statsRow}>
          <div className={styles.statGroup}>
            <p className={styles.label}>Today</p>
            <div className={styles.wrap}>
              <div className={styles.iconText}>
                <HiHeart /> {data.likes}
              </div>
              <div className={styles.iconText}>
                <HiChat /> {data.comments}
              </div>
            </div>
          </div>

          <div className={styles.statGroup}>
            <p className={styles.label}>{data.date}</p>
            <div className={styles.wrap}>
              <div className={styles.iconText}>
                <HiHeart /> {data.likes}
              </div>
              <div className={styles.iconText}>
                <HiChat /> {data.comments}
              </div>
            </div>
          </div>
        </div>
        <p className={styles.footer}>
          Image upload <span>{data.date}</span>
        </p>
      </div>
    </div>
  );
};
