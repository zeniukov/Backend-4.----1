// npm i nodemon -D // пакет для запуска сервера без перезагрузок страицы с установкой зависимости для разработки
// npm install express --save // фреймворк для ускорения
// npm i ejs // для работы с шаблонами html

const path = require("path");
// const basePath = path.join(__dirname, "pages");
const express = require("express");
const chalk = require("chalk");
const {
  addNote,
  getNotes,
  removeNote,
  updateNote,
} = require("./notes.controller");

const port = 3000;
const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.static(path.resolve(__dirname, "public")));
app.use(
  express.urlencoded({
    extended: true,
  }),
);
app.use(express.json());

app.get("/", async (req, res) => {
  // res.sendFile(path.join(basePath, "index.html")); // при установке ejs не нужно писать это
  res.render("index", {
    title: "Express App", // передаем данные вторым аргументом
    notes: await getNotes(),
    created: false,
  });
});

app.post("/", async (req, res) => {
  await addNote(req.body.title);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    created: true,
  });
});

app.delete("/:id", async (req, res) => {
  await removeNote(req.params.id);

  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    created: false,
  });
});

app.put("/:id", async (req, res) => {
  await updateNote(req.body.title, req.params.id);
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    created: false,
  });
});

app.listen(port, () => {
  console.log(chalk.green(`Server has been started on port ${port}...`));
});
