// Search function to find an object by ID in an array
export const Search = (array, id) => {
  return array.find((item) => item.id === id);
};
