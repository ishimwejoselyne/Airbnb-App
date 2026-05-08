import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { FaSearch } from "react-icons/fa";

import { useStore } from "../../../store/StoreContext";
import SavedBadge from "./SavedBadge";

import "../pages/ListingsPage.css";

type SearchBarProps = {
  savedCount: number;
  savedOnly: boolean;
  onSavedOnlyChange: (value: boolean) => void;
};

const SearchBar = ({
  savedCount,
  savedOnly,
  onSavedOnlyChange,
}: SearchBarProps) => {
  const { state, dispatch } = useStore();
  const [searchValue, setSearchValue] = useState(state.filter);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatch({
        type: "SET_FILTER",
        payload: searchValue,
      });
    }, 300);

    return () => window.clearTimeout(timer);
  }, [dispatch, searchValue]);

  return (
    <div className="searchBar">
      <div className="searchInputWrap">
        <FaSearch aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search by place, title, or category"
          value={searchValue}
          onChange={handleChange}
          className="searchInput"
        />
      </div>

      <div className="searchActions">
        <SavedBadge count={savedCount} />

        <label className="savedOnlyToggle">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(e) => onSavedOnlyChange(e.target.checked)}
          />
          <span>Saved only</span>
        </label>
      </div>
    </div>
  );
};

export default SearchBar;
