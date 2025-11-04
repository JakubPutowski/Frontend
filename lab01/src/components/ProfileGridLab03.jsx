import { useContext } from "react";
import AppContext from "../data/AppContext";

function ProfileGridLab03({ element: Element, columns }) {
  const { items } = useContext(AppContext);

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: "16px",
  };

  return (
    <div style={gridStyle}>
      {items.map((person) => (
        <Element key={person.id} {...person} />
      ))}
    </div>
  );
}

export default ProfileGridLab03;
