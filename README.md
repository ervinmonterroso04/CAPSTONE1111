# Forkful — Backend

Express + PostgreSQL API for Forkful, a recipe sharing app. Built from the course backend
template. The [Forkful frontend](https://github.com/ervinmonterroso04/cap) uses it.

## Setup

1. `npm install`
2. Create the database: `createdb forkful`
3. Copy `example.env` to `.env` and fill in `DATABASE_URL` and `JWT_SECRET`.
   `CORS_ORIGIN` should be the frontend's URL (default `http://localhost:5173`).
4. `npm run db:reset` creates the tables and seeds sample data, including the demo user
   (`demo` / `password`).
5. `npm run dev` starts the API on http://localhost:3000
6. `npm test` runs the API tests (needs the database from step 4).

## Database

| Table | Columns |
| --- | --- |
| users | id, username (unique), email (unique), password (bcrypt hash), bio, avatar_url, created_at |
| recipes | id, user_id → users, title, description, image_url, prep_minutes, cook_minutes, servings, created_at, updated_at |
| ingredients | id, recipe_id → recipes, position, name, quantity, unit — unique (recipe_id, position) |
| steps | id, recipe_id → recipes, step_number, instruction — unique (recipe_id, step_number) |

Deleting a user deletes their recipes, and deleting a recipe deletes its ingredients and steps.

## API

Send the token from register/login as `Authorization: Bearer <token>`.
Errors come back as plain-text messages with a 400, 401, 403 or 404 status.

| Method | Route | Access | What it does |
| --- | --- | --- | --- |
| POST | /users/register | Public | `{ username, email, password }` → token |
| POST | /users/login | Public | `{ username, password }` (username or email) → token |
| POST | /users/demo | Public | Logs in as the seeded demo user → token |
| GET | /users/me | Logged in | The current user |
| GET | /users/:id?page= | Public | Public profile plus that user's recipes |
| GET | /recipes?page= | Public | Newest recipes, 12 per page: `{ recipes, page, totalPages, total }` |
| GET | /recipes/:id | Public | Recipe with author, ordered ingredients and steps |
| POST | /recipes | Logged in | Creates a recipe with its ingredients and steps |
| PUT | /recipes/:id | Author | Replaces the recipe, ingredients and steps |
| DELETE | /recipes/:id | Author | Deletes the recipe |

Recipe body:

```json
{
  "title": "Pancakes",
  "description": "Fluffy.",
  "image_url": "",
  "prep_minutes": 10,
  "cook_minutes": 15,
  "servings": 4,
  "ingredients": [{ "quantity": 2, "unit": "cup", "name": "flour" }],
  "steps": [{ "instruction": "Whisk everything together." }]
}
```
