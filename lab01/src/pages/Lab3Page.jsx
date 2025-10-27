import ProfileGridLab03 from "../components/ProfileGridLab03";
import PersonProfile from "../components/PersonProfile";

const people = [
  {
    id: 1,
    name: "Ala",
    email: "ala@example.com",
    phone: "111-111-111",
    birthDate: "1990-01-01",
    rating: 0,
  },
  {
    id: 2,
    name: "Ela",
    email: "ela@example.com",
    phone: "222-222-222",
    birthDate: "1991-02-02",
    rating: 0,
  },
  {
    id: 3,
    name: "Karol",
    email: "karol@example.com",
    phone: "333-333-333",
    birthDate: "1992-03-03",
    rating: 0,
  },
  {
    id: 4,
    name: "Ola",
    email: "ola@example.com",
    phone: "444-444-444",
    birthDate: "1993-04-04",
    rating: 0,
  },
  {
    id: 5,
    name: "Monika",
    email: "monika@example.com",
    phone: "555-555-555",
    birthDate: "1994-05-05",
    rating: 0,
  },
  {
    id: 6,
    name: "Robert",
    email: "robert@example.com",
    phone: "666-666-666",
    birthDate: "1995-06-06",
    rating: 0,
  },
];

function Lab3Page() {
  return (
    <div>
      <h1>Laboratorium 3</h1>
      <ProfileGridLab03 element={PersonProfile} data={people} columns={3} />
    </div>
  );
}

export default Lab3Page;
