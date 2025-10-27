import { useState } from "react";
import ProfileParagraph from "./ProfileParagraph";
import RatingBar from "./RatingBar";

function PersonProfile({
  id,
  name,
  email,
  phone,
  birthDate,
  rating,
  dispatch,
}) {
  const [checked, setChecked] = useState(false);

  const handleEdit = () => {
    alert("Przejście do edycji!");
  };

  const handleCheck = () => {
    dispatch({ type: "check", id, checked: !checked });
    setChecked((prev) => !prev);
  };

  const handleDelete = () => {
    dispatch({ type: "delete", id });
  };

  const handleRate = () => {
    dispatch({ type: "rate", id });
  };

  return (
    <div
      className="card shadow-sm text-center p-4 mb-4"
      style={{ width: "18rem" }}
    >
      <div className="card-body">
        <h4 className="card-title mb-4 text-primary">Profil osoby</h4>
        <ProfileParagraph label="Imię" title={name} />
        <ProfileParagraph label="Email" title={email} />
        <ProfileParagraph label="Telefon" title={phone} />
        <ProfileParagraph label="Data urodzin" title={birthDate} />

        <RatingBar rate={rating} />

        <div className="d-flex flex-column gap-2 mt-3">
          <button className="btn btn-outline-secondary" onClick={handleEdit}>
            Edit
          </button>
          <button className="btn btn-outline-primary" onClick={handleCheck}>
            Check {checked ? "✔️" : ""}
          </button>
          <button className="btn btn-outline-danger" onClick={handleDelete}>
            Delete
          </button>
          <button className="btn btn-outline-success" onClick={handleRate}>
            Rate
          </button>
        </div>
      </div>
    </div>
  );
}

export default PersonProfile;
