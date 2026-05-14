import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { FaSearch } from "react-icons/fa";
import debounce from "lodash/debounce";

import { useStore } from "../../../store";
import SavedBadge from "./SavedBadge";

import "../screens/ListingsScreen.css";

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

  const debouncedSetFilter = useMemo(
    () =>
      debounce((value: string) => {
        dispatch({
          type: "SET_FILTER",
          payload: value,
        });
      }, 300),
    [dispatch]
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;

    setSearchValue(nextValue);
    debouncedSetFilter(nextValue);
  };

  useEffect(() => {
    return () => {
      debouncedSetFilter.cancel();
    };
  }, [debouncedSetFilter]);

  return (
    <div className="searchBar">
      <div className="searchInputWrap">
        <FaSearch aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search by place, title, host, or category"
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
