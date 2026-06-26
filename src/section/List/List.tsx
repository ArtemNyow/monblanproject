import type { Post } from "../../type/Post";
import { Item } from "../../ui/Item/Item";
import styles from "./List.module.css";

interface ListProps {
  viewMode: "grid" | "list";
  items: Post[];
}

export const List = ({ viewMode, items }: ListProps) => {
  return (
    <div className={viewMode === "grid" ? styles.grid : styles.list}>
      {items.map((item) => (
        <Item key={item.id} data={item} viewMode={viewMode} />
      ))}
    </div>
  );
};
