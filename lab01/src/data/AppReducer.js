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

    default:
      return state;
  }
}
