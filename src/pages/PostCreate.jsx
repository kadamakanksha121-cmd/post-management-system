import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPosts, savePosts } from "../utils/localStorage";

function PostCreate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    content: "",
    tags: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.author ||
      !formData.content
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (formData.content.length < 10) {
      alert("Content must be at least 10 characters");
      return;
    }

    const newPost = {
      id: Date.now(),
      title: formData.title,
      author: formData.author,
      content: formData.content,
      tags: formData.tags
        ? formData.tags.split(",")
        : [],
      createdAt: new Date().toLocaleString(),
    };

    const existingPosts = getPosts();

    savePosts([...existingPosts, newPost]);

    alert("Post Created Successfully!");

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Create New Post</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">
            Title
          </label>

          <input
            type="text"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Author
          </label>

          <input
            type="text"
            name="author"
            className="form-control"
            value={formData.author}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Content
          </label>

          <textarea
            name="content"
            rows="5"
            className="form-control"
            value={formData.content}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Tags
          </label>

          <input
            type="text"
            name="tags"
            className="form-control"
            placeholder="react,javascript,css"
            value={formData.tags}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-success"
        >
          Create Post
        </button>
      </form>
    </div>
  );
}

export default PostCreate;