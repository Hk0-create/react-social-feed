import React, { useContext, useRef } from "react";
import { PostList } from "../store/Post-list-store";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const { addPost } = useContext(PostList);
  const navigate = useNavigate();

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    
    // Extract values
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ").filter(tag => tag.length > 0); // Remove empty spaces

    // Clear form
    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";

    // Parse numbers to prevent API errors
    const reactionCount = parseInt(reactions) || 0;
    
    // Create the object structure expected by your Post.jsx component
    const newPostData = {
      title: postTitle,
      body: postBody,
      // Normalize reactions to object format manually for local state
      reactions: {
        likes: reactionCount,
        dislikes: 0
      },
      userId: parseInt(userId) || 1,
      tags: tags,
    };

    fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
         ...newPostData,
         userId: 5, // DummyJSON often requires an existing user ID, forcing 5 just in case
      }), 
    })
      .then((res) => res.json())
      .then((post) => {
        // The API returns the post, but we want to ensure our specific data structure is kept
        // strictly for the UI (especially the reactions object)
        addPost({ ...post, ...newPostData }); 
        navigate("/");
      });
  };

  return (
    <form className="create-post" onSubmit={handleSubmit} style={{maxWidth: "80%", margin: "20px auto"}}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">User Id</label>
        <input type="text" ref={userIdElement} className="form-control" id="userId" placeholder="Enter user id" />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post Title</label>
        <input type="text" ref={postTitleElement} className="form-control" id="title" placeholder="How are you feeling today..." />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">Post Content</label>
        <textarea ref={postBodyElement} rows="4" className="form-control" id="body" placeholder="Tell us more about it" />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">Number of Reactions (Likes)</label>
        <input type="text" ref={reactionsElement} className="form-control" id="reactions" placeholder="How many people reacted?" />
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Tags</label>
        <input type="text" ref={tagsElement} className="form-control" id="tags" placeholder="Enter tags separated by space" />
      </div>

      <button type="submit" className="btn btn-primary">POST</button>
    </form>
  );
};

export default CreatePost;