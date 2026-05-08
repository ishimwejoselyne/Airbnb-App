import { useStore } from "../../../store/StoreContext";
import toast from "react-hot-toast";

const useFavorites = () => {
  const { state, dispatch } = useStore();

  const toggle = (id: string, title: string) => {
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
  };

  const isSaved = (id: string) => {
    return state.saved.includes(id);
  };

  return {
    saved: state.saved,
    count: state.saved.length,
    toggle,
    isSaved,
  };
};

export default useFavorites;