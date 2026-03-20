import API from "../api/axios";

//all books
export const getAllBooks = () => {
  return API.get("/books");
};

//view book
export const getBookById = (id) => {
  return API.get(`/books/${id}`);
};

// ADD BOOK
export const addBook = (data) => {
  return API.post("/books", data);
};

//UPDATE BOOK
export const updateBook = (id, data) => {
  return API.put(`/books/${id}`, data);
};

//DELETE BOOK
export const deleteBook = (id) => {
  return API.delete(`/books/${id}`);
};

//search books
export const searchBooks = (keyword) => {
  return API.get(`/books/search?keyword=${keyword}`);
};