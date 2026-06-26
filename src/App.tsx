import style from "./App.module.css";
import { data } from "./data/data";
import { Header } from "./section/Header/Header";
import { List } from "./section/List/List";
import { useState } from "react";
import { HiViewGrid, HiViewList } from "react-icons/hi";
import { Background } from "./ui/Background/Background";
const POSTS_PER_PAGE = 8;

function App() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);
  const visiblePosts = data.slice(0, visibleCount);
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + POSTS_PER_PAGE);
  };
  const hasMore = visibleCount < data.length;
  return (
    <>
      <Header />

      <Background />

      <div className="container">
        <div className={style.viewControls}>
          <button
            className={`${style.viewBtn} ${viewMode === "grid" ? style.active : ""}`}
            onClick={() => setViewMode("grid")}
          >
            <HiViewGrid size={24} />
          </button>
          <button
            className={`${style.viewBtn} ${viewMode === "list" ? style.active : ""}`}
            onClick={() => setViewMode("list")}
          >
            <HiViewList size={24} />
          </button>
        </div>

        <List items={visiblePosts} viewMode={viewMode} />

        {hasMore && (
          <button className={style.loadMorebtn} onClick={handleLoadMore}>
            LOAD MORE
          </button>
        )}
      </div>
    </>
  );
}

export default App;
