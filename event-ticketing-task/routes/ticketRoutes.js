const c = require("../controllers/ticketController");

module.exports = [
  { method: "GET", path: "/api/tickets", handler: c.getAllTickets },
  { method: "GET", path: "/api/tickets/:id", handler: c.getTicket },
  { method: "POST", path: "/api/tickets", handler: c.createTicket },
  { method: "PUT", path: "/api/tickets/:id", handler: c.updateTicket },
  { method: "DELETE", path: "/api/tickets/:id", handler: c.deleteTicket },
];
