const initialBookings = [
  { id: "b1", clientName: "\u0418\u0432\u0430\u043D \u041F\u0435\u0442\u0440\u043E\u0432", clientPhone: "+7 (999) 111-22-33", masterName: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439", service: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430", date: "2026-04-02", time: "10:00", branch: "\u0422\u0432\u0435\u0440\u0441\u043A\u0430\u044F", status: "confirmed", price: 2190 },
  { id: "b2", clientName: "\u0414\u043C\u0438\u0442\u0440\u0438\u0439 \u041A\u043E\u0437\u043B\u043E\u0432", clientPhone: "+7 (999) 444-55-66", masterName: "\u041C\u0430\u043A\u0441\u0438\u043C", service: "\u0411\u043E\u0440\u043E\u0434\u0430 + \u0441\u0442\u0440\u0438\u0436\u043A\u0430", date: "2026-04-02", time: "11:30", branch: "\u0410\u0440\u0431\u0430\u0442", status: "pending", price: 3490 },
  { id: "b3", clientName: "\u0421\u0435\u0440\u0433\u0435\u0439 \u0412\u043E\u043B\u043A\u043E\u0432", clientPhone: "+7 (999) 777-88-99", masterName: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439", service: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451", date: "2026-04-01", time: "15:00", branch: "\u0422\u0432\u0435\u0440\u0441\u043A\u0430\u044F", status: "completed", price: 2490 },
  { id: "b4", clientName: "\u0410\u043D\u0434\u0440\u0435\u0439 \u0421\u043C\u0438\u0440\u043D\u043E\u0432", clientPhone: "+7 (999) 222-33-44", masterName: "\u0414\u0435\u043D\u0438\u0441", service: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u043A\u0430\u043C\u0443\u0444\u043B\u044F\u0436", date: "2026-04-03", time: "14:00", branch: "\u041F\u0430\u0442\u0440\u0438\u043A\u0438", status: "confirmed", price: 4290 },
  { id: "b5", clientName: "\u041E\u043B\u0435\u0433 \u041D\u043E\u0432\u0438\u043A\u043E\u0432", clientPhone: "+7 (999) 555-66-77", masterName: "\u041C\u0430\u043A\u0441\u0438\u043C", service: "\u0414\u0435\u0442\u0441\u043A\u0430\u044F \u0441\u0442\u0440\u0438\u0436\u043A\u0430", date: "2026-04-01", time: "12:00", branch: "\u0410\u0440\u0431\u0430\u0442", status: "cancelled", price: 1290 }
];
function getBookings() {
  const saved = localStorage.getItem("sb_bookings");
  if (saved) return JSON.parse(saved);
  localStorage.setItem("sb_bookings", JSON.stringify(initialBookings));
  return initialBookings;
}
function saveBookings(bookings) {
  localStorage.setItem("sb_bookings", JSON.stringify(bookings));
}
function addBooking(booking) {
  const bookings = getBookings();
  const newBooking = { ...booking, id: `b${Date.now()}` };
  bookings.push(newBooking);
  saveBookings(bookings);
  return newBooking;
}
function updateBooking(id, data) {
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx !== -1) {
    bookings[idx] = { ...bookings[idx], ...data };
    saveBookings(bookings);
  }
  return bookings[idx];
}
function deleteBooking(id) {
  const bookings = getBookings().filter((b) => b.id !== id);
  saveBookings(bookings);
}
const services = ["\u0421\u0442\u0440\u0438\u0436\u043A\u0430", "\u0411\u043E\u0440\u043E\u0434\u0430", "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u0431\u043E\u0440\u043E\u0434\u0430", "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451", "\u041A\u0430\u043C\u0443\u0444\u043B\u044F\u0436 \u0441\u0435\u0434\u0438\u043D\u044B", "\u0414\u0435\u0442\u0441\u043A\u0430\u044F \u0441\u0442\u0440\u0438\u0436\u043A\u0430", "\u0423\u0445\u043E\u0434 \u0437\u0430 \u043B\u0438\u0446\u043E\u043C"];
const branches = ["\u0422\u0432\u0435\u0440\u0441\u043A\u0430\u044F", "\u0410\u0440\u0431\u0430\u0442", "\u041F\u0430\u0442\u0440\u0438\u043A\u0438", "\u0421\u043E\u043A\u043E\u043B", "\u0411\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0430\u044F"];
const masters = ["\u0410\u043B\u0435\u043A\u0441\u0435\u0439", "\u041C\u0430\u043A\u0441\u0438\u043C", "\u0414\u0435\u043D\u0438\u0441", "\u0410\u0440\u0442\u0451\u043C"];
export {
  addBooking,
  branches,
  deleteBooking,
  getBookings,
  masters,
  saveBookings,
  services,
  updateBooking
};
