# Task: Event Ticketing System API (2 hours)

Using the provided JSON database (`db.json`), build a backend REST API for an Event Ticketing System with full CRUD operations for all its tables, using routes and controllers. Simulate adding, updating and deleting records, test all endpoints in Postman, and submit a GitHub repository of your code.

## Tables

| Table | Fields |
|---|---|
| users | id, name, email |
| events | id, title, venue, date, price, capacity |
| tickets | id, userId, eventId, quantity, status (booked or cancelled) |

## Endpoints

Create these five for `users`, `events` and `tickets` (15 in total).

| Method | Endpoint | Action |
|---|---|---|
| GET | /api/events | Get all |
| GET | /api/events/:id | Get one |
| POST | /api/events | Add |
| PUT | /api/events/:id | Update |
| DELETE | /api/events/:id | Delete |

## Requirements

1. Keep routes and controllers in separate files.
2. Load the data from `db.json` but do **not** write changes back to it. Restarting the server must restore the original data.
3. Validate required fields. A ticket's `userId` and `eventId` must exist.
4. Return suitable status codes: 200, 201, 400, 404.
5. Write your own routes and controllers. Do not use `json-server`.
6. Test every endpoint in Postman.





## Submit

A GitHub repository link containing your code, this README updated with run instructions, and  Do not commit `node_modules`.

## Bonus

Reject a booking if it would exceed the event's capacity.

---

# How to run my solution

## What you need
- Node.js 18 or newer (check with `node -v`)
- No `npm install` is needed. The project only uses Node's built-in modules (no Express, no json-server).

## Steps
1. Open a terminal in the project folder.
2. Start the server:
   ```
   npm start
   ```
   (or `node server.js`)
3. The API runs at `http://localhost:3000`. To use another port: `PORT=4000 node server.js`.
4. Stop it with `Ctrl + C`.

The data is loaded from `db.json` into memory when the server starts. Add, update and delete only change the copy in memory. `db.json` is never changed, so restarting the server brings back the original data.

## Project structure
```
server.js                 starts the server and finds the right route
data/store.js             loads db.json into memory
routes/                   userRoutes.js, eventRoutes.js, ticketRoutes.js
controllers/              userController.js, eventController.js, ticketController.js
Event-Ticketing-API.postman_collection.json   requests for Postman
```

## Endpoints (15)
Same five for `users`, `events` and `tickets`:

| Method | Endpoint | Success |
|---|---|---|
| GET | /api/{table} | 200 |
| GET | /api/{table}/:id | 200 |
| POST | /api/{table} | 201 |
| PUT | /api/{table}/:id | 200 |
| DELETE | /api/{table}/:id | 200 |

Example bodies (POST and PUT need all the required fields):
```json
// /api/users
{ "name": "Dan Example", "email": "dan@example.com" }

// /api/events
{ "title": "Sample Workshop", "venue": "Sample Hall", "date": "2027-04-10", "price": 800, "capacity": 30 }

// /api/tickets   (status is optional, default "booked")
{ "userId": 1, "eventId": 3, "quantity": 2, "status": "booked" }
```

## Status codes
- **200** OK (get, update, delete)
- **201** Created (add)
- **400** Bad request: missing/invalid fields, invalid JSON, id is not a number, `userId` or `eventId` does not exist, or the booking is more than the seats left (bonus)
- **404** Not found: no record with that id, or unknown route

## Validation rules
- users: `name` and `email` required (email must contain `@`)
- events: `title`, `venue`, `date`, `price` (number, 0 or more), `capacity` (whole number above 0) required
- tickets: `userId` and `eventId` must exist, `quantity` is a whole number above 0, `status` is `booked` or `cancelled`
- Bonus: a booking is rejected if `quantity` is more than the seats left. Seats left = event capacity minus the quantity of tickets with status `booked`. Cancelled tickets free their seats. This is also checked on ticket update, and an event's capacity cannot be lowered below the seats already booked.

## Testing in Postman
1. In Postman choose **Import** and select `Event-Ticketing-API.postman_collection.json`.
2. Start the server, then run the requests. The `baseUrl` variable is `http://localhost:3000`.
3. The folder `error cases` has requests that should return 400.
