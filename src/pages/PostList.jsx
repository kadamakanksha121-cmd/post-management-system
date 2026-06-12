import { useState } from "react";
import { Link } from "react-router-dom";
import seedPosts from "../utils/seedPosts";
import { getPosts, savePosts } from "../utils/localStorage";

function PostList() {
  const [search, setSearch] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");

  const allPosts = [...seedPosts, ...getPosts()];

  const filteredPosts = allPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) &&
      (authorFilter === "" || post.author === authorFilter)
  );

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    const updatedPosts = getPosts().filter(
      (post) => post.id !== id
    );

    savePosts(updatedPosts);

    window.location.reload();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Posts</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="form-select mb-4"
        value={authorFilter}
        onChange={(e) => setAuthorFilter(e.target.value)}
      >
        <option value="">All Authors</option>
        <option value="Swapnil">Swapnil</option>
        <option value="John">John</option>
        <option value="Amit">Amit</option>
        <option value="Priya">Priya</option>
        <option value="Rahul">Rahul</option>
        <option value="Aakanksha">Aakanksha</option>
      </select>

      {filteredPosts.length === 0 ? (
        <div className="alert alert-info">
          No posts found.
        </div>
      ) : (
        <div className="row">
          {filteredPosts.map((post) => (
            <div
              className="col-md-6 mb-4"
              key={post.id}
            >
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h4>{post.title}</h4>

                  <p className="text-muted">
                    By {post.author} |{" "}
                    {post.date || post.createdAt}
                  </p>

                  <p>
                    {post.excerpt ||
                      (post.content
                        ? post.content.substring(0, 100) +
                          "..."
                        : "")}
                  </p>

                  <Link
                    to={`/posts/${post.id}`}
                    className="btn btn-primary me-2"
                  >
                    View
                  </Link>

                  <Link
                    to={`/posts/${post.id}/edit`}
                    className="btn btn-warning me-2"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      handleDelete(post.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostList;