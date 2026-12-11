const { db, nextId } = require("../data/store");
function checkEvent(body) {
  if (!body || typeof body.title !== "string" || body.title.trim() === "") {
    return "title is required";
  }
  if (typeof body.venue !== "string" || body.venue.trim() === "") {
    return "venue is required";
  }
  if (typeof body.date !== "string" || isNaN(Date.parse(body.date))) {
    return "date is required and must look like 2027-02-20";
  }
  if (typeof body.price !== "number" || body.price < 0) {
    return "price is required and must be a number (0 or more)";
  }
  if (!Number.isInteger(body.capacity) || body.capacity <= 0) {
    return "capacity is required and must be a whole number above 0";
  }
  return null;
}

function getAllEvents(req, res) {
  res.send(200, db.events);
}

function getEvent(req, res) {
  const event = db.events.find((e) => e.id === req.params.id);
  if (!event) {
    return res.send(404, { error: "Event not found" });
  }
  res.send(200, event);
}

function createEvent(req, res) {
  const problem = checkEvent(req.body);
  if (problem) {
    return res.send(400, { error: problem });
  }
  const newEvent = {
    id: nextId(db.events),
    title: req.body.title.trim(),
    venue: req.body.venue.trim(),
    date: req.body.date,
    price: req.body.price,
    capacity: req.body.capacity,
  };
  db.events.push(newEvent);
  res.send(201, newEvent);
}

function updateEvent(req, res) {
  const event = db.events.find((e) => e.id === req.params.id);
  if (!event) {
    return res.send(404, { error: "Event not found" });
  }
  const problem = checkEvent(req.body);
  if (problem) {
    return res.send(400, { error: problem });
  }

  let alreadyBooked = 0;
  for (const t of db.tickets) {
    if (t.eventId === event.id && t.status === "booked") {
      alreadyBooked += t.quantity;
    }
  }
  if (req.body.capacity < alreadyBooked) {
    return res.send(400, {
      error:
        "capacity cannot be less than the " +
        alreadyBooked +
        " tickets already booked",
    });
  }

  event.title = req.body.title.trim();
  event.venue = req.body.venue.trim();
  event.date = req.body.date;
  event.price = req.body.price;
  event.capacity = req.body.capacity;
  res.send(200, event);
}

function deleteEvent(req, res) {
  const index = db.events.findIndex((e) => e.id === req.params.id);
  if (index === -1) {
    return res.send(404, { error: "Event not found" });
  }
  const removed = db.events.splice(index, 1)[0];
  res.send(200, { message: "Event deleted", event: removed });
}

module.exports = {
  getAllEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
};
