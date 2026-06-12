import { useParams, Link } from "react-router-dom";
import seedPosts from "../utils/seedPosts";
import { getPosts } from "../utils/localStorage";

function PostView() {
  const { id } = useParams();

  const allPosts = [...seedPosts, ...getPosts()];

  const post = allPosts.find(
    (p) => p.id.toString() === id
  );

  if (!post) {
    return <h2 className="text-center mt-5">Post Not Found</h2>;
  }

  return (
    <div className="container mt-4">
      <h2>{post.title}</h2>

      <p className="text-muted">
        By {post.author}
      </p>

      <div className="mb-3">
  {post.tags?.map((tag, index) => (
    <span
      key={index}
      className="badge bg-primary me-2"
    >
      {tag}
    </span>
  ))}
</div>

      <hr />

      <p>{post.content || post.excerpt}</p>

      <Link
        to="/"
        className="btn btn-secondary"
      >
        Back to List
      </Link>
    </div>
  );
}

export default PostView;