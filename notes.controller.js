const fs = require("fs/promises");
const path = require("path");
const chalk = require("chalk");

const notesPath = path.join(__dirname, "db.json");
// __dirname глобальаня константа для NodeJS нашего проекта
// второй аргумент весь путь для нужного файла
// console.log(notesPath); // node notes.controller.js // C:\Users\User\Desktop\Lesson\backend\Новая папка\Вводный\Вводный проект\db.json

async function addNote(title) {
  //   const notes = require("./db.json");
  const notes = await getNotes();

  const note = {
    title,
    id: Date.now().toString(),
  };

  notes.push(note);

  await fs.writeFile(notesPath, JSON.stringify(notes));

  console.log(chalk.bgGreen("Note was added"));
}

async function getNotes() {
  //   return require(notesPath);

  //   const buffer = await fs.readFile(notesPath);
  //   console.log(notes); // node notes.controller.js // <Buffer 5b 7b 22 74 69 74 6c 65 22 3a 22 48 65 6c 6c 6f 22 2c 22 69 64 22 3a 22 31 37 37 34 33 34 32 37 37 30 31 32 30 22 7d 2c 7b 22 74 69 74 6c 65 22 3a 22 ... 35 more bytes>
  //   const notes = Buffer.from(buffer).toString("utf-8");
  // const notes = await fs.readFile(notesPath, { encoding: "utf-8" });
  // console.log(JSON.parse(notes)); // [ { title: 'Hello', id: '1774342770120' }, { title: 'FromConsole', id: '1774342791758' } ]
  //   или можно сразу написать:
  const notes = await fs.readFile(notesPath, { encoding: "utf-8" });
  return Array.isArray(JSON.parse(notes)) ? JSON.parse(notes) : [];
}

async function printNotes() {
  const notes = await getNotes();

  console.log(chalk.bgBlue("Here is the list of notes:"));
  notes.forEach((note) => {
    console.log(chalk.blue(note.id, note.title));
  });
}

async function removeNote(filterId) {
  const notes = await getNotes();

  const filteredNotes = notes.filter((note) => note.id !== filterId);

  await fs.writeFile(notesPath, JSON.stringify(filteredNotes));

  console.log(chalk.bgRed("Note was removed"));
}

async function updateNote(newTitle, noteId) {
  const notes = await getNotes();
  const serverNoteId = notes.findIndex((note) => note.id === noteId);
  notes[serverNoteId] = { title: newTitle, id: noteId };

  await fs.writeFile(notesPath, JSON.stringify(notes));

  console.log(notes, chalk.bgGreen("Note was updated"));
}

module.exports = {
  getNotes,
  addNote,
  printNotes,
  removeNote,
  updateNote,
};
