import { useCallback } from "react";
import { useStore } from "../../../store";
import toast from "react-hot-toast";

const useFavorites = () => {
  const { state, dispatch } = useStore();

  const toggle = useCallback(
    (id: string, title: string) => {
      const alreadySaved = state.saved.includes(id);

      dispatch({
        type: "TOGGLE_FAVORITE",
        payload: id,
      });

      if (alreadySaved) {
        toast(`Removed: ${title}`);
      } else {
        toast.success(`Saved: ${title}`);
      }
    },
    [dispatch, state.saved]
  );

  const isSaved = useCallback(
    (id: string) => {
      return state.saved.includes(id);
    },
    [state.saved]
  );

  return {
    saved: state.saved,
    count: state.saved.length,
    toggle,
    isSaved,
  };
};

export default useFavorites;
