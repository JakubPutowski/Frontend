import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";

function PostComments() {
  const { id } = useParams();
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [comments] = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}/comments`
  );

  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return <div className="container mt-4">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h1>Post Comments</h1>

      <div className="card mb-4">
        <div className="card-body">
          <h3 className="card-title">{post.title}</h3>
          <p className="card-text">{post.body}</p>
        </div>
      </div>

      <h3>Comments ({comments.length})</h3>

      {comments.map((comment) => (
        <div key={comment.id} className="card mb-3">
          <div className="card-body">
            <h5 className="card-title">{comment.name}</h5>
            <h6 className="card-subtitle mb-2 text-muted">{comment.email}</h6>
            <p className="card-text">{comment.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostComments;
