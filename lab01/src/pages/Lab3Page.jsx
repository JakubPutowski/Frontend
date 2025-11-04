import ProfileGridLab03 from "../components/ProfileGridLab03";
import PersonProfile from "../components/PersonProfile";

function Lab3Page() {
  return (
    <div>
      <h1>Laboratorium 3</h1>
      <ProfileGridLab03 element={PersonProfile} columns={3} />
    </div>
  );
}

export default Lab3Page;
