import { useState } from "react";
import css from "./Header.module.css";
import { DateFilter } from "../../ui/DateFilter/DateFilter";

export const Header = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <header className={css.header}>
      <a href="/" className={css.logo}>
        <svg width="100%" height="100%" viewBox="0 0 138 138">
          <use href="/logo.svg"></use>
        </svg>
      </a>

      <div className={css.wrapContent}>
        <div className={css.profileInfo}>
          <div className={css.titleWrap}>
            <h1>monblanproject</h1>
            <button className={css.startDateBtn}>Start on 17-02-2016</button>
          </div>
          <div className={css.statsRow}>
            <p>
              870<span> posts</span>
            </p>
            <p>
              11,787<span> followers</span>
            </p>
            <p>
              112<span> following</span>
            </p>
          </div>
        </div>
        <div className={css.filterSection}>
          <DateFilter
            startDate={startDate}
            endDate={endDate}
            setStartDate={setStartDate}
            setEndDate={setEndDate}
          />
        </div>
      </div>
    </header>
  );
};
