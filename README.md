# BookShelf - My First Node.js App

## What it does
BookShelf is a small web app where a student keeps a list of books they have read. It has 3 pages: Home, Add book (form) and All books (list). Built with Node.js and Express. Books are saved in `data/books.json`.

## How to run
You need Node.js (LTS). Check with `node -v`.
```
npm install
npm run dev
```
Open http://localhost:3000 (use `npm start` for a normal run).

## Pages
| Page | URL |
|---|---|
| Home | `/` |
| Add book | `/add` |
| All books | `/books` |

## Input checks (done on the server)
- Title and author are required (title max 80, author max 50 characters).
- Year must be a whole number between 1000 and the current year.
- Wrong input shows a clear message under the field and keeps what the user typed. The app does not crash.
- User text is escaped before it is shown, so it cannot inject HTML.

## Screenshots
**Home**

![Home](screenshots/1-home.png)

**Form with errors**

![Errors](screenshots/2-add-errors.png)

**Book list after saving**

![List](screenshots/3-book-list.png)

## Testing I did
- Submitted the form empty, with a too-long title, with a text year and with a future year: all showed errors (status 400).
- Submitted a good book: it was saved and shown in the list.
- Restarted the server: REPLACE (what happened to the data? Because the data is in a JSON file, it stays.)

## Live link
REPLACE (optional): Render / other free host link.

## What I would improve
REPLACE: for example delete and edit buttons, search, a real database.

## What I learned
REPLACE: 2 or 3 lines in your own words. For example: why the server must check input even when the browser form looks fine.
