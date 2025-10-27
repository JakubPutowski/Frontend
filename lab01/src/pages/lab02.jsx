import { useParams } from "react-router-dom";
import { people } from "../module-data";

function Lab02() {
  const { id } = useParams();

  if (!id) {
    return <h2>Brak identyfikatora osoby.</h2>;
  }

  const osoba = people.find((person) => String(person.id) === String(id));

  if (!osoba) {
    return <h2>Nie znaleziono osoby o tym identyfikatorze.</h2>;
  }

  return (
    <div>
      <h2>Profil osoby</h2>
      <div>Imię: {osoba.name}</div>
      <div>Email: {osoba.email}</div>
      <div>Telefon: {osoba.phone}</div>
      <div>Data urodzin: {osoba.birthDate}</div>
    </div>
  );
}

export default Lab02;
