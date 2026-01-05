import React, { useContext } from "react";
import { PostList as PostListData } from "../store/Post-list-store"; // Import the Context object
import Post from "./Post";
import LoadingSpinner from "./LoadingSpinner"; // Assuming you have this
import WelcomeMsg from "./WelcomeMsg"; // Assuming you have this

const PostList = () => {
  // CORRECTED: extracting 'fetching', not 'fatching'
  const { postList, fetching } = useContext(PostListData);

  return (
    <>
      {fetching && <LoadingSpinner />}
      {!fetching && postList.length === 0 && <WelcomeMsg />}

      {!fetching &&
        postList.map((post) => (
          <Post key={post.id} post={post} />
        ))}
    </>
  );
};

export default PostList;