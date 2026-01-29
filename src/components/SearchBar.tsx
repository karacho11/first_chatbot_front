import styles from "./SearchBar.module.css";

interface SearchBarProps {
  input: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

function SearchBar({ input, onChange, onSubmit, loading }: SearchBarProps) {
  return (
    <div className={styles.inputSection}>
      <input
        type="text"
        value={input}
        onChange={(e) => onChange(e.target.value)}
        placeholder="메시지를 입력하세요"
        disabled={loading}
        className={styles.input}
      />
      <button onClick={onSubmit} disabled={loading} className={styles.button}>
        {loading ? "로딩 중..." : "Submit"}
      </button>
    </div>
  );
}

export default SearchBar;
