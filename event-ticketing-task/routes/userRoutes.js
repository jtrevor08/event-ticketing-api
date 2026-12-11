const c = require("../controllers/userController");

module.exports = [
  { method: "GET", path: "/api/users", handler: c.getAllUsers },
  { method: "GET", path: "/api/users/:id", handler: c.getUser },
  { method: "POST", path: "/api/users", handler: c.createUser },
  { method: "PUT", path: "/api/users/:id", handler: c.updateUser },
  { method: "DELETE", path: "/api/users/:id", handler: c.deleteUser },
];
