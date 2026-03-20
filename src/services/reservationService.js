import API from "../api/axios";

// RESERVE BOOK
export const reserveBook = (data) => {
  return API.post("/reservations/reserve", data);
};

// GET USER RESERVATIONS
export const getUserReservations = (userId) => {
  return API.get(`/reservations/user/${userId}`);
};

// CANCEL RESERVATION
export const cancelReservation = (id) => {
  return API.put(`/reservations/cancel/${id}`);
};

// ADMIN - GET ALL RESERVATIONS
export const getAllReservations = () => {
  return API.get("/reservations");
};