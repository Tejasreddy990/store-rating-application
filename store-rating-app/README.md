# Store Rating App

A simple store rating application with three account roles: admin, normal user and store owner.

## Requirements

- Node.js
- MySQL Server
- npm

## Start backend

Open a terminal inside the backend folder and run:

npm install
npm run seed-admin
npm run dev

Backend runs at `http://localhost:5000`.


## Start frontend

Open another terminal inside the frontend folder and run:


npm install
npm run dev


Open the Vite address shown in the terminal, normally `http://localhost:5173`.

## Roles

- Admin: manages users and stores, sees counts and ratings.
- User: registers, searches stores and submits or edits ratings.
- Owner: sees their store rating and the list of users who rated it.

## Password rules

Passwords must contain 8 to 16 characters, at least one uppercase letter and at least one special character.

## Name rule

Names must contain 20 to 60 characters, as required by the challenge.
