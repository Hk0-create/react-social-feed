import { createContext, useReducer, useState, useEffect, useCallback } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
  fetching: false,
});

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_INITIAL":
      return action.payload;
    case "ADD":
      return [action.payload, ...state];
    case "DELETE":
      return state.filter((p) => p.id !== action.payload);
    default:
      return state;
  }
};

const PostListProvider = ({ children }) => {
  const [postList, dispatch] = useReducer(reducer, []);
  const [fetching, setFetching] = useState(false);

  const addPost = (post) => dispatch({ type: "ADD", payload: post });
  
  const deletePost = useCallback(
    (id) => dispatch({ type: "DELETE", payload: id }),
    []
  );

  useEffect(() => {
    setFetching(true);
    const controller = new AbortController();
    const signal = controller.signal;

    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((data) => {
        // Normalize data to ensure consistent structure
        const normalized = data.posts.map((p) => ({
          id: p.id,
          title: p.title,
          body: p.body,
          tags: p.tags || [],
          // Handle API variations where reactions might be a number or object
          reactions: typeof p.reactions === 'object' 
            ? p.reactions 
            : { likes: p.reactions, dislikes: 0 },
          userId: p.userId,
        }));
        dispatch({ type: "ADD_INITIAL", payload: normalized });
        setFetching(false);
      })
      .catch((err) => {
        // Handle fetch abort or errors silently
        if (err.name !== "AbortError") {
            console.error("Failed to fetch posts", err);
            setFetching(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <PostList.Provider value={{ postList, fetching, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;