import { Search } from "./fonction.js";

const findLongestWord = (words) => {
  const [...wordsList] = words;

  let wordsWithLength = wordsList.map((word) => ({
    mot: word,
    longueur: word.length,
  }));

  let longest = wordsWithLength.reduce((acc, current) => {
    return current.longueur > acc.longueur ? current : acc;
  });

  return longest;
};

const findOccurrences = (tabOfWords) => {
  let flatArray = tabOfWords.flat();

  let occurrences = flatArray.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {});

  return occurrences;
};

const calculTotalNotes = (tabOfStudents) => {
  let studentsWithBonus = tabOfStudents.map((student) => ({
    ...student,
    marks: student.marks < 50 ? student.marks + 15 : student.marks,
  }));

  let passedStudents = studentsWithBonus.filter(
    (student) => student.marks > 50,
  );

  let total = passedStudents.reduce((acc, student) => acc + student.marks, 0);

  return total;
};

let lastId = 0;

let Tab = [
  { name: "Maher", age: 25, city: "moknine" },
  { name: "Hama", age: 30, city: "sfax" },
  { name: "Ali", age: 35, city: "gafsa" },
];

Tab = Tab.map((item) => ({
  ...item,
  id: ++lastId,
}));

//nihayet l array
const addNewEntry = (entry) => {
  Tab.push({ ...entry, id: ++lastId });
};

//bidayet l array
const addNewEntryAtStart = (entry) => {
  Tab.unshift({ ...entry, id: ++lastId });
};

addNewEntry({ name: "fatma", age: 28, city: "Mestir" });
addNewEntryAtStart({ name: "ahmed", age: 22, city: "tunis" });

// tester les fonctions
console.log(findLongestWord(["apple", "banana", "cherry", "watermelon"]));

console.log(
  findOccurrences([
    ["apple", "banana"],
    ["apple", "orange"],
    ["banana", "apple"],
  ]),
);

const students = [
  { name: "Student1", marks: 45 },
  { name: "Student2", marks: 60 },
  { name: "Student3", marks: 35 },
  { name: "Student4", marks: 70 },
  { name: "Student5", marks: 48 },
];
console.log(calculTotalNotes(students));

console.log("Tab array:", Tab);

// Search men fonction.js
console.log("\n=== Search by ID ===");
console.log("Search for ID 3:", Search(Tab, 3));
console.log("Search for ID 1:", Search(Tab, 1));
