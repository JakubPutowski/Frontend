export default function AppReducer(state, action) {
  switch (action.type) {
    case "delete":
      return state.filter((person) => person.id !== action.id);

    case "rate":
      return state.map((person) =>
        person.id === action.id
          ? {
              ...person,
              rating: person.rating === 10 ? 0 : person.rating + 1,
            }
          : person
      );

    case "check":
      return state.map((person) =>
        person.id === action.id ? { ...person, check: action.checked } : person
      );

    case "add":
      const newId =
        state.length > 0
          ? Math.max(...state.map((p) => Number(p.id) || 0)) + 1
          : 1;
      return [...state, { ...action.payload, id: action.payload.id || newId }];

    case "edit":
      return state.map((person) =>
        String(person.id) === String(action.payload.id)
          ? { ...person, ...action.payload }
          : person
      );

    default:
      return state;
  }
}
