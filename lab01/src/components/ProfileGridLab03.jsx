import { useReducer } from "react";
import AppReducer from "../data/AppReducer";

function ProfileGridLab03({ element: Element, data, columns }) {
  const [state, dispatch] = useReducer(AppReducer, data);

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: "16px",
  };

  return (
    <div style={gridStyle}>
      {state.map((person) => (
        <Element key={person.id} {...person} dispatch={dispatch} />
      ))}
    </div>
  );
}

export default ProfileGridLab03;
