# 🧛 GraphQL tutorial - Part 4 - securing the database

A tutorial to show how to add authorization to the MongoDB database. This is the last in the series.

You can find the other GraphQL tutorial blog posts here:
- Part 1 - introduction to GraphQL and how to query data - https://tapir.me.uk/?p=469
- Part 2 - how to add, update and remove data - https://tapir.me.uk/?p=503
- Part 3 - how to persist our data using MongoDB - https://tapir.me.uk/?p=511

## 🛠️ Setup your environment

First, clone the lab repository and navigate to the tutorial directory:

```bash
git clone https://github.com/jmwollny/lab.git
cd lab/graphql-tutorial-4
```

### Install the dependencies
```bash
npm install
```

This installs `jsonwebtoken` (creates and checks the login tokens) and `bcryptjs` (hashes passwords) along with the packages from part 3.

### MongoDB
You need MongoDB running, as in part 3 - https://tapir.me.uk/?p=511

If you are starting here, seed the database with the films:
```bash
node seed.js
```

🚀 Start the Apollo Server

```bash
node index.js
```

```bash
🚀 Server ready at http://localhost:4000/
```

## 🔐 What's new in part 4

- `models/User.js` - the user model. Passwords are hashed with bcrypt before they are saved.
- `auth.js` - creates and checks JWTs. Set `JWT_SECRET` in the environment outside local development.
- `index.js` - `signup` and `login` mutations, a `context` function that reads the `Authorization: Bearer <token>` header, and guards on the mutations:
  - `addFilm` and `updateWatched` need a logged-in user
  - `deleteFilm` needs a user with the `ADMIN` role

Queries are still open to everyone.

To make a user an admin, update them in the Mongo shell, then log in again to get a token with the new role:
```bash
mongosh hammer_films --eval 'db.users.updateOne({ username: "VanHelsing" }, { $set: { role: "ADMIN" } })'
```

The blog post walks through it step by step - https://tapir.me.uk/blog/graphql-part-4-let-s-build-the-authentication-layer
