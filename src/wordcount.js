function countWords(value) {
  if (value == null) {
    return 0;
  }
  const text = String(value).trim();
  if (text === '') {
    return 0;
  }
  return text.split(/\s+/).length;
}

module.exports = { countWords };
