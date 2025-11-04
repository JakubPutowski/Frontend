import useData from "../hooks/useData";

function ProfileGridLab03({ element: Element, columns }) {
  const items = useData();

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
