import {
  useEffect,
  useState,
  type FormEvent,
} from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { useStore } from "../../../store";

type AirbnbSearchPillProps = {
  /** Wider pill and typography for the home hero */
  variant?: "navbar" | "hero";
};

const AirbnbSearchPill = ({ variant = "navbar" }: AirbnbSearchPillProps) => {
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const [where, setWhere] = useState(state.filter);

  useEffect(() => {
    setWhere(state.filter);
  }, [state.filter]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch({ type: "SET_FILTER", payload: where.trim() });
    navigate("/listings");
  };

  const rootClass =
    variant === "hero" ? "airSearchPill airSearchPillHero" : "airSearchPill";

  return (
    <form className={rootClass} onSubmit={handleSubmit} role="search">
      <label className="airSearchSegment airSearchSegmentGrow">
        <span className="airSearchLabel">Where</span>
        <input
          type="search"
          name="where"
          className="airSearchInput"
          placeholder="Search destinations"
          value={where}
          onChange={(e) => setWhere(e.target.value)}
          autoComplete="off"
        />
      </label>
      <span className="airSearchDivider" aria-hidden="true" />
      <div className="airSearchSegment airSearchSegmentStatic">
        <span className="airSearchLabel">When</span>
        <span className="airSearchValue">Add dates</span>
      </div>
      <span className="airSearchDivider" aria-hidden="true" />
      <div className="airSearchSegment airSearchSegmentStatic">
        <span className="airSearchLabel">Who</span>
        <span className="airSearchValue">Add guests</span>
      </div>
      <button type="submit" className="airSearchSubmit" aria-label="Search listings">
        <FaSearch aria-hidden="true" />
      </button>
    </form>
  );
};

export default AirbnbSearchPill;
