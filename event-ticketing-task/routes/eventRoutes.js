const c = require("../controllers/eventController");

module.exports = [
  { method: "GET", path: "/api/events", handler: c.getAllEvents },
  { method: "GET", path: "/api/events/:id", handler: c.getEvent },
  { method: "POST", path: "/api/events", handler: c.createEvent },
  { method: "PUT", path: "/api/events/:id", handler: c.updateEvent },
  { method: "DELETE", path: "/api/events/:id", handler: c.deleteEvent },
];
