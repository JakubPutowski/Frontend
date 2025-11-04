import { useParams } from "react-router-dom";
import useFetch from "../data/useFetch";

function UserDetails() {
  const { id } = useParams();
  const [users] = useFetch("https://jsonplaceholder.typicode.com/users");

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return <div className="container mt-4">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h1>User Details</h1>
      <div className="card">
        <div className="card-body">
          <h3 className="card-title">{user.name}</h3>
          <p>
            <strong>Username:</strong> {user.username}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>
          <p>
            <strong>Website:</strong> {user.website}
          </p>
          <h5>Address:</h5>
          <p>
            {user.address.street}, {user.address.suite}
            <br />
            {user.address.city}, {user.address.zipcode}
          </p>
          <h5>Company:</h5>
          <p>
            <strong>{user.company.name}</strong>
            <br />
            {user.company.catchPhrase}
            <br />
            <em>{user.company.bs}</em>
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;
