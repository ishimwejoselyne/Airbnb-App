import { useEffect } from "react";

import { listingsdata } from "../../../data/listings";
import { useStore } from "../../../store/StoreContext";

const useListings = () => {
  const { state, dispatch } = useStore();

  useEffect(() => {
    if (state.listings.length > 0) return;

    dispatch({
      type: "SET_LOADING",
      payload: true,
    });

    const timer = setTimeout(() => {
      dispatch({
        type: "SET_LISTINGS",
        payload: listingsdata,
      });

      dispatch({
        type: "SET_LOADING",
        payload: false,
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [dispatch, state.listings.length]);

  return {
    listings: state.listings,
    loading: state.loading,
  };
};

export default useListings;
