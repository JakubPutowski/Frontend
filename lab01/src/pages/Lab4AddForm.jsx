import { useState, useContext } from "react";
import { Button, Container, Form, FormControl } from "react-bootstrap";
import AppContext from "../data/AppContext";

export default function Lab4AddForm() {
  const { dispatch } = useContext(AppContext);
  const [errors, setErrors] = useState([]);
  const [isSending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    const data = new FormData(e.target);

    if (!data.get("name") || !data.get("email")) {
      setErrors(["Imię i email są wymagane!"]);
      return;
    }

    setSending(true);
    await new Promise((res) => setTimeout(res, 500));
    dispatch({
      type: "add",
      payload: {
        name: data.get("name"),
        email: data.get("email"),
        phone: data.get("phone"),
        birthDate: data.get("birthDate"),
        rating: Number(data.get("rating") || 1),
        url: data.get("url"),
        photo: data.get("photo"),
      },
    });

    setSending(false);
    e.target.reset();
  };

  return (
    <Container>
      <h2>Dodaj osobę</h2>
      <div className="text-danger">
        {errors.map((e, i) => (
          <div key={i}>{e}</div>
        ))}
      </div>
      <Form onSubmit={handleSubmit}>
        <FormControl name="name" placeholder="Imię" required className="mb-2" />
        <FormControl
          name="email"
          placeholder="Email"
          type="email"
          required
          className="mb-2"
        />
        <FormControl name="phone" placeholder="Telefon" className="mb-2" />
        <FormControl
          name="birthDate"
          placeholder="Data urodzin"
          type="date"
          className="mb-2"
        />
        <FormControl
          name="rating"
          placeholder="Ocena"
          type="number"
          min="1"
          max="5"
          className="mb-2"
        />
        <FormControl name="url" placeholder="URL" className="mb-2" />
        <FormControl name="photo" placeholder="Photo URL" className="mb-2" />
        <Button type="submit" disabled={isSending}>
          Dodaj
        </Button>
      </Form>
    </Container>
  );
}
