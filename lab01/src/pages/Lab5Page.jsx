import { useReducer, useEffect, useState } from "react";
import useFetch from "../data/useFetch";
import TableHeader from "../components/TableHeader";
import TableRow from "../components/TableRow";
import SortDropdown from "../components/SortDropdown";
import TableDataReducer from "../data/TableDataReducer";

function Lab5Page() {
  const [posts] = useFetch("https://jsonplaceholder.typicode.com/posts");
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");
  const [comments] = useFetch("https://jsonplaceholder.typicode.com/comments");
  const [sortOrder, setSortOrder] = useState("natural");

  const tableData = posts.map((p) => {
    return {
      user: users.find((u) => u.id === p.userId),
      post: p,
      comments: comments.filter((c) => c.postId === p.id),
    };
  });

  const [sortedData, dispatch] = useReducer(TableDataReducer, tableData);

  useEffect(() => {
    if (tableData.length > 0) {
      dispatch({ type: "SORT_NATURAL", payload: tableData });
    }
  }, [posts, users, comments]);

  const handleSortChange = (newSortOrder) => {
    setSortOrder(newSortOrder);

    if (newSortOrder === "ascending") {
      dispatch({ type: "SORT_ASCENDING" });
    } else if (newSortOrder === "descending") {
      dispatch({ type: "SORT_DESCENDING" });
    } else {
      dispatch({ type: "SORT_NATURAL", payload: tableData });
    }
  };

  return (
    <div className="container mt-4">
      <h1>Lab 5 - Pobieranie danych</h1>

      <SortDropdown sortOrder={sortOrder} onSortChange={handleSortChange} />

      <table className="table table-striped table-bordered">
        <TableHeader />
        <tbody>
          {sortedData.map((item, index) => (
            <TableRow
              key={index}
              user={item.user}
              post={item.post}
              commentsCount={item.comments.length}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Lab5Page;
