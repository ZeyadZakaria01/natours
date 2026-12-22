# Natours

A web app for browsing guided tours, with user accounts, reviews and maps. The back end is an Express and MongoDB API; the front end is a separate React app.

I built it while following Jonas Schmedtmann's Node.js course. The Natours concept and the sample data come from the course.

**Booking is not implemented.** The "Book now", "My Bookings" and "My Reviews" links do nothing yet.

## Features

**In the web app**

- Browse all tours and the three featured ones
- Tour pages with details, guides, photos, reviews and a map of the stops
- Sign up, log in and log out
- Change your name, email, photo and password

**In the API only**

- Create, edit and delete tours; photos can be uploaded and resized when editing a tour
- Write, edit and delete reviews; a tour's average rating updates automatically
- Filter, sort, paginate (10 per page by default) and select fields on the tour, review and user lists
- Find tours within a distance of a point, or list the distance to each tour
- Tour statistics and a monthly plan
- Reset a forgotten password by email
- Four roles: user, guide, lead guide and admin

## Built with

| Part | Tools |
|---|---|
| Back end | Node.js, Express, MongoDB with Mongoose, JSON Web Tokens, Multer and Sharp for images, Nodemailer |
| Front end | React, Vite, Tailwind CSS, React Router, React Hook Form, Axios, MapTiler |
| Security | Helmet, rate limiting, bcrypt password hashing, input sanitization |

## Run it locally

You need Node.js 20.6 or later and a MongoDB database, either local or on MongoDB Atlas.

### 1. Start the API

```bash
git clone https://github.com/ZeyadZakaria01/natours.git
cd natours/backend
npm ci
mkdir -p uploads/users uploads/tours
```

Create `backend/.env`:

```ini
NODE_ENV=development
PORT=5000
DATABASE=mongodb://127.0.0.1:27017/natours
DATABASE_PASSWORD=
JWT_SECRET=replace-with-a-long-random-string
JWT_EXPIRES_IN=90d
JWT_COOKIE_EXPIRES_IN=2160
```

- `JWT_COOKIE_EXPIRES_IN` is in hours.
- For Atlas, write `<db_password>` where the password goes in `DATABASE`, and put the password in `DATABASE_PASSWORD`.
- Password reset emails also need `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USERNAME` and `EMAIL_PASSWORD`.

Load the sample data, then start the server:

```bash
node --env-file=.env src/dev-data/data/import-dev-data.js --import
node src/server.js
```

To remove the data, run the first command with `--delete` instead of `--import`. **This deletes every tour, user and review in the database.**

### 2. Start the web app

In a second terminal, from the repository root:

```bash
cd frontend
npm ci
```

Create `frontend/.env`:

```ini
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_API_UPLOAD_ENDPOINT=http://localhost:5000
VITE_MAPTILER_API_KEY=your-maptiler-key
```

Without a [MapTiler](https://www.maptiler.com/) key, the map shows only the markers.

```bash
npm run dev
```

Open <http://localhost:3000> and sign up for an account.

**If you see `Cannot find module @rollup/rollup-...`:** the lock file was made on Windows. Install the package named in the error, at version 4.24.4, and try again. For example, on x64 Linux:

```bash
npm install --no-save @rollup/rollup-linux-x64-gnu@4.24.4
```

## API

All routes start with `/api/v1`. Send the token from login as `Authorization: Bearer <token>`, or use the cookie that login sets.

For example, this lists tours under 500, cheapest first:

```bash
curl -g "http://localhost:5000/api/v1/tours?price[lt]=500&sort=price&fields=name,price"
```

| Route | Purpose | Access |
|---|---|---|
| `GET /tours` | List tours | Public |
| `GET /tours/:id`, `GET /tours/slug/:slug` | One tour with its reviews | Public |
| `POST /tours`, `PATCH /tours/:id`, `DELETE /tours/:id` | Manage tours | Admin, lead guide |
| `GET /tours/top-3-cheap`, `GET /tours/tour-stats` | Featured tours, statistics | Public |
| `GET /tours/monthly-plan/:year` | Tour starts per month | Admin, lead guide, guide |
| `GET /tours/tours-within/:distance/center/:lat,:lng/unit/:unit` | Tours near a point (`mi` or `km`) | Public |
| `GET /tours/distances/:lat,:lng/unit/:unit` | Distance to each tour | Public |
| `GET /tours/:tourId/reviews`, `POST /tours/:tourId/reviews` | Read or write a tour's reviews | Logged in (writing: user role only) |
| `GET /reviews`, `GET /reviews/:id` | Read reviews | Logged in |
| `PATCH /reviews/:id`, `DELETE /reviews/:id` | Edit or delete a review | User, admin |
| `POST /users/signup`, `POST /users/login`, `GET /users/logout` | Accounts | Public |
| `POST /users/forgotPassword`, `PATCH /users/resetPassword/:token` | Password reset | Public |
| `GET /users/me`, `PATCH /users/updateMe`, `PATCH /users/updatePassword`, `DELETE /users/deleteMe` | Your own account | Logged in |
| `GET /users`, `GET /users/:id`, `PATCH /users/:id`, `DELETE /users/:id` | Manage users | Admin |
