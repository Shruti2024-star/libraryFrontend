import API from "../api/axios";

export const borrowBook = (data) => {
  return API.post(`issues/borrow`, data);
};
export const returnBook = (id) => {
  return API.post(`/issues/return/${id}`);
};

export const getMyBooks = () => {
  return API.get("/issues/my-books");
};

export const getBorrowHistory = () => {
  return API.get("/issues/history");
};

export const getAllIssues = () => {
  return API.get("/issues");
};