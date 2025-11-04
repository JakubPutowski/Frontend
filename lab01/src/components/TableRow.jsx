import { Link } from "react-router-dom";
import { useState } from "react";

function TableRow({ user, post, commentsCount }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <tr>
        <td>
          <Link to={`/lab5/users/${user?.id}`}>{user?.name || "Unknown"}</Link>
        </td>
        <td>
          <button
            className="btn btn-link text-start p-0 w-100 text-decoration-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {post.title}
          </button>
        </td>
        <td>
          <Link to={`/lab5/posts/${post.id}/comments`}>{commentsCount}</Link>
        </td>
      </tr>
      {isOpen && (
        <tr>
          <td colSpan="3" className="bg-light">
            <div className="p-3">
              <strong>Post content:</strong>
              <p>{post.body}</p>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default TableRow;
