"use strict";

function slugify(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, "-");
}

module.exports = { slugify };
