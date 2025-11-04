import ProfileGridLab03 from "../components/ProfileGridLab03";
import PersonProfile from "../components/PersonProfile";

function Lab4Page() {
  return (
    <div>
      <h1>Laboratorium 4</h1>
      <ProfileGridLab03 element={PersonProfile} columns={3} />
    </div>
  );
}

export default Lab4Page;
