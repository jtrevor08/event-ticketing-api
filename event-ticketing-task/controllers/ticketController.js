const { db, nextId } = require("../data/store");

function seatsTaken(eventId, ignoreTicketId) {
  let total = 0;
  for (const t of db.tickets) {
    if (
      t.eventId === eventId &&
      t.status === "booked" &&
      t.id !== ignoreTicketId
    ) {
      total += t.quantity;
    }
  }
  return total;
}

function checkTicket(body, ignoreTicketId) {
  if (!body || !Number.isInteger(body.userId)) {
    return { status: 400, error: "userId is required and must be a number" };
  }
  if (!Number.isInteger(body.eventId)) {
    return { status: 400, error: "eventId is required and must be a number" };
  }
  if (!Number.isInteger(body.quantity) || body.quantity <= 0) {
    return {
      status: 400,
      error: "quantity is required and must be a whole number above 0",
    };
  }
  if (
    body.status !== undefined &&
    body.status !== "booked" &&
    body.status !== "cancelled"
  ) {
    return { status: 400, error: 'status must be "booked" or "cancelled"' };
  }

  const user = db.users.find((u) => u.id === body.userId);
  if (!user) {
    return { status: 400, error: "userId " + body.userId + " does not exist" };
  }
  const event = db.events.find((e) => e.id === body.eventId);
  if (!event) {
    return {
      status: 400,
      error: "eventId " + body.eventId + " does not exist",
    };
  }

  const status = body.status || "booked";
  if (status === "booked") {
    const left = event.capacity - seatsTaken(event.id, ignoreTicketId);
    if (body.quantity > left) {
      return {
        status: 400,
        error: "Not enough seats. Only " + left + " left for this event",
      };
    }
  }
  return null;
}

function getAllTickets(req, res) {
  res.send(200, db.tickets);
}

function getTicket(req, res) {
  const ticket = db.tickets.find((t) => t.id === req.params.id);
  if (!ticket) {
    return res.send(404, { error: "Ticket not found" });
  }
  res.send(200, ticket);
}

function createTicket(req, res) {
  const problem = checkTicket(req.body, null);
  if (problem) {
    return res.send(problem.status, { error: problem.error });
  }
  const newTicket = {
    id: nextId(db.tickets),
    userId: req.body.userId,
    eventId: req.body.eventId,
    quantity: req.body.quantity,
    status: req.body.status || "booked",
  };
  db.tickets.push(newTicket);
  res.send(201, newTicket);
}

function updateTicket(req, res) {
  const ticket = db.tickets.find((t) => t.id === req.params.id);
  if (!ticket) {
    return res.send(404, { error: "Ticket not found" });
  }
  const problem = checkTicket(req.body, ticket.id);
  if (problem) {
    return res.send(problem.status, { error: problem.error });
  }
  ticket.userId = req.body.userId;
  ticket.eventId = req.body.eventId;
  ticket.quantity = req.body.quantity;
  ticket.status = req.body.status || ticket.status;
  res.send(200, ticket);
}

function deleteTicket(req, res) {
  const index = db.tickets.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.send(404, { error: "Ticket not found" });
  }
  const removed = db.tickets.splice(index, 1)[0];
  res.send(200, { message: "Ticket deleted", ticket: removed });
}

module.exports = {
  getAllTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
};
