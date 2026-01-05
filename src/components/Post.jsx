import React, { useContext } from "react";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { PostList } from "../store/Post-list-store";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  // Safety check
  if (!post) return null;

  return (
    <div className="card post-card" style={{ width: "30rem", margin: "15px 0" }}>
      <div className="card-body">
        <h5 className="card-title">
          {post.title || "Untitled Post"}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => deletePost(post.id)}
            style={{ cursor: "pointer" }}
          >
            <RiDeleteBin6Fill />
          </span>
        </h5>

        <p className="card-text">{post.body || "No content"}</p>

        {Array.isArray(post.tags) &&
          post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-primary hashtag" style={{marginRight: "5px"}}>
              #{tag}
            </span>
          ))}

        <div className="alert alert-success reactions" role="alert" style={{marginTop: "15px"}}>
          {/* Use Optional Chaining (?.) and Nullish Coalescing (??) */}
          👍 {post.reactions?.likes ?? 0} | 👎 {post.reactions?.dislikes ?? 0}
        </div>
      </div>
    </div>
  );
};

export default Post;