# A retenir

## Les 3 façons d'envoyer des données

```
POST http://localhost:3000/api/movies/4?director=Nolan&page=2
                                      │ └──────────┬────────┘
                                   params        query
Content-Type: application/json

{ "data": { "title": "Fight Club" } }   ← body
```

| Type       | Où le repérer                                 | Dans Express | Sert à                  |
| ---------- | --------------------------------------------- | ------------ | ----------------------- |
| **params** | un morceau du chemin, après un `/`            | `req.params` | cibler **une** ressource |
| **query**  | après le `?`, `clé=valeur`, séparés par `&`   | `req.query`  | filtrer, trier, paginer |
| **body**   | pas dans l'URL : dans le corps de la requête  | `req.body`   | envoyer des données (POST, PUT) |

> `req.params` et `req.query` contiennent **toujours des strings** → `Number(req.params.id)`.

## params

Déclarés dans la route avec `:`.

```js
// GET /api/movies/4  →  req.params = { id: "4" }
app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find((m) => m.id === Number(req.params.id));
  if (!movie) return res.status(404).json({ error: "Film introuvable" });
  res.json(movie);
});
```

## query

Optionnels, rien à déclarer dans la route.

```js
// GET /api/movies?director=Nolan  →  req.query = { director: "Nolan" }
app.get("/api/movies", (req, res) => {
  const { director } = req.query;
  res.json(director ? movies.filter((m) => m.director === director) : movies);
});
```

## body

Nécessite `app.use(express.json())` côté serveur et `Content-Type: application/json` côté client.

```js
// POST /api/movies  +  { "data": { "title": "...", "actors": [1, 2, 3] } }
app.post("/api/movies", (req, res) => {
  const { title } = req.body.data ?? {};
  if (!title) return res.status(400).json({ error: "Titre obligatoire" });
  const movie = { id: movies.length + 1, ...req.body.data };
  movies.push(movie);
  res.status(201).json(movie);
});
```

> Format Strapi 5 : les champs sont dans `data`, et une relation s'envoie avec les **ids** (`"actors": [1, 2, 3]`).
>
> Une route doit **toujours répondre** (`res.json`…), sinon le client reste bloqué.

## Middleware

Fonction qui s'exécute **entre la requête et la route** : elle peut lire ou modifier `req`/`res`, répondre directement, ou passer la main avec `next()`.

```
Requête → middleware 1 → middleware 2 → route → Réponse
```

```js
app.use(express.json()); // lit le body JSON et le met dans req.body

app.use((req, res, next) => {          // middleware perso : logger
  console.log(req.method, req.url);
  next();                              // sans next(), la requête est bloquée
});
```

- `app.use(...)` → s'applique à **toutes** les routes, dans l'ordre de déclaration (donc **avant** les routes).
- Usages courants : lire le body, logger, vérifier un token (auth), gérer le CORS, gérer les erreurs.

## Codes de statut

`200` OK · `201` créé · `204` supprimé · `400` requête invalide · `404` introuvable · `500` erreur serveur

## Récap

```
req.params → QUI ?     (la ressource ciblée)
req.query  → COMMENT ? (filtres, options)
req.body   → QUOI ?    (les données envoyées)
```
