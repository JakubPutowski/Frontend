function TableDataReducer(state, action) {
  switch (action.type) {
    case "SORT_ASCENDING":
      return [...state].sort((a, b) => a.comments.length - b.comments.length);

    case "SORT_DESCENDING":
      return [...state].sort((a, b) => b.comments.length - a.comments.length);

    case "SORT_NATURAL":
      return action.payload;

    default:
      return state;
  }
}

export default TableDataReducer;
