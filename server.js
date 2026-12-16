import express from "express";
import 'dotenv/config'

const app = express();
app.use(express.json());
const PORT = process.env.PORT;

const movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", releaseDate: "2010-07-16" },
  { id: 2, title: "Parasite", director: "Bong Joon-ho", releaseDate: "2019-05-30" },
];

const actors = [
  { id: 1, name: "Leonardo DiCaprio", birthDate: "1974-11-11" },
  { id: 2, name: "Song Kang-ho", birthDate: "1967-01-17" },
];

app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur l'API movies" });
});

app.get("/api/actors", (req, res) => {
  console.log('query', req.query);
  res.json(actors);
});

app.post("/api/actors", (req, res) => {
  console.log('body', req.body);
});

app.get("/api/movies", (req, res) => {
  console.log('query', req.query);
  res.json(movies);
});

app.post("/api/movies", (req, res) => {
  console.log('body', req.body);
});

app.put("/api/movies/:id", (req, res) => {
  console.log('params', req.params);
  console.log('query', req.query);
  console.log('body', req.body);
  res.json({ params: req.params, query: req.query, body: req.body });
});

app.listen(PORT, () => {
  console.log(`API prête sur http://localhost:${PORT}`);
});
