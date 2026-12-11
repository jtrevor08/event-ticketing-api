const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "..", "db.json");
const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));

function nextId(list) {
  let biggest = 0;
  for (const item of list) {
    if (item.id > biggest) {
      biggest = item.id;
    }
  }
  return biggest + 1;
}

module.exports = { db, nextId };
