import { forwardRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HiCalendar, HiX } from "react-icons/hi";
import styles from "./DateFilter.module.css";

interface CustomInputProps {
  value?: string;
  onClick?: () => void;
  onClear: () => void;
  placeholder?: string;
}

const CustomInput = forwardRef<HTMLDivElement, CustomInputProps>(
  ({ value, onClick, onClear, placeholder }, ref) => (
    <div className={styles.dateWrapper} ref={ref}>
      <input
        className={styles.inputField}
        onClick={onClick}
        value={value || ""}
        placeholder={placeholder}
        readOnly
      />
      <div className={styles.iconGroup}>
        {value && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
          >
            <HiX size={16} />
          </button>
        )}
        <HiCalendar size={20} className={styles.calendarIcon} />
      </div>
    </div>
  ),
);

interface DateFilterProps {
  startDate: Date | null;
  endDate: Date | null;
  setStartDate: (date: Date | null) => void;
  setEndDate: (date: Date | null) => void;
}

export const DateFilter = ({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
}: DateFilterProps) => {
  return (
    <div className={styles.dateFilterContainer}>
      <p className={styles.dateText}>Date</p>
      <div className={styles.dateGroup}>
        <DatePicker
          selected={startDate}
          onChange={(date: Date | null) => setStartDate(date)}
          customInput={<CustomInput onClear={() => setStartDate(null)} />}
          placeholderText="from"
          selectsStart
          startDate={startDate ?? undefined}
          endDate={endDate ?? undefined}
          dateFormat="dd-MM-yyyy"
        />
        <DatePicker
          selected={endDate}
          onChange={(date: Date | null) => setEndDate(date)}
          customInput={<CustomInput onClear={() => setEndDate(null)} />}
          selectsEnd
          placeholderText="to"
          startDate={startDate ?? undefined}
          endDate={endDate ?? undefined}
          minDate={startDate ?? undefined}
          dateFormat="dd-MM-yyyy"
        />
      </div>
    </div>
  );
};
