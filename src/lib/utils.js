function timeFormat(time) {
  return new Date(time).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export { timeFormat };
