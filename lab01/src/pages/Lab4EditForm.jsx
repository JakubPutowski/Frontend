import { useContext } from "react";
import { useParams } from "react-router-dom";
import { Button, Container } from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import AppContext from "../data/AppContext";

export default function Lab4EditForm() {
  const { items, dispatch } = useContext(AppContext);
  const { id } = useParams();

  const person = items.find((item) => String(item.id) === String(id)) || {};

  const validationSchema = Yup.object({
    name: Yup.string()
      .required("Imię jest wymagane!")
      .max(25, "Maksimum 25 znaków!"),
    email: Yup.string()
      .email("Niepoprawny email!")
      .required("Email jest wymagany!"),
    phone: Yup.string().max(15, "Maksimum 15 znaków!"),
    url: Yup.string().url("Niepoprawny URL!").max(100, "Maksimum 100 znaków!"),
    photo: Yup.string()
      .url("Niepoprawny URL!")
      .max(100, "Maksimum 100 znaków!"),
    birthDate: Yup.string().required("Data urodzin jest wymagana!"),
    rating: Yup.number().min(1).max(5).required("Ocena jest wymagana!"),
  });

  return (
    <Container>
      <h2>Edycja osoby (Formik)</h2>
      <Formik
        initialValues={{
          id: person.id || "",
          name: person.name || "",
          email: person.email || "",
          phone: person.phone || "",
          url: person.url || "",
          photo: person.photo || "",
          birthDate: person.birthDate || "",
          rating: person.rating || 1,
        }}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          dispatch({ type: "edit", payload: values });
          setSubmitting(false);
          alert("Zmodyfikowano dane!");
          resetForm();
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <Field type="hidden" name="id" />

            <ErrorMessage name="name" component="div" className="text-danger" />
            <Field
              name="name"
              placeholder="Imię"
              className="mb-2 form-control"
            />

            <ErrorMessage
              name="email"
              component="div"
              className="text-danger"
            />
            <Field
              name="email"
              placeholder="Email"
              type="email"
              className="mb-2 form-control"
            />

            <ErrorMessage
              name="phone"
              component="div"
              className="text-danger"
            />
            <Field
              name="phone"
              placeholder="Telefon"
              className="mb-2 form-control"
            />

            <ErrorMessage name="url" component="div" className="text-danger" />
            <Field
              name="url"
              placeholder="URL strony"
              className="mb-2 form-control"
            />

            <ErrorMessage
              name="photo"
              component="div"
              className="text-danger"
            />
            <Field
              name="photo"
              placeholder="Zdjęcie (URL)"
              className="mb-2 form-control"
            />

            <ErrorMessage
              name="birthDate"
              component="div"
              className="text-danger"
            />
            <Field
              name="birthDate"
              type="date"
              placeholder="Data urodzin"
              className="mb-2 form-control"
            />

            <ErrorMessage
              name="rating"
              component="div"
              className="text-danger"
            />
            <Field
              name="rating"
              type="number"
              min="1"
              max="5"
              placeholder="Ocena"
              className="mb-2 form-control"
            />

            <Button type="submit" disabled={isSubmitting}>
              Zapisz zmiany
            </Button>
          </Form>
        )}
      </Formik>
    </Container>
  );
}
