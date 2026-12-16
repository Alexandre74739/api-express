import express from "express";
import 'dotenv/config'

const app = express();
app.use(express.json());
const PORT = process.env.PORT;

const movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", releaseDate: "2010-07-16" },
  { id: 2, title: "Parasite", director: "Bong Joon-ho", releaseDate: "2019-05-30" },
];

app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur l'API movies" });
});

app.get("/api/movies", (req, res) => {
  console.log('query', req.query);
  res.json(movies);
});

app.post("/api/movies", (req, res) => {
  console.log('body', req.body);
});

app.listen(PORT, () => {
  console.log(`API prête sur http://localhost:${PORT}`);
});
