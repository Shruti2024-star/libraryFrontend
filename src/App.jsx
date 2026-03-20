import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/NavBar";
import "./App.css";

import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Dashboard from "./Pages/DashBoard";
import OAuthSuccess from "./Pages/OAuthSuccess";
import ProtectedRoute from "./components/ProtectedRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BooksPage from "./Pages/BooksPage";
import AddBookPage from "./Pages/AddBookPage";
import BookDetailsPage from "./Pages/BookDetailsPage";
import UpdateBookPage from "./Pages/UpdateBookPage";
import MyBorrowedBooks from "./Pages/MyBorrowedBooks";
import AllIssueRecordsPage from "./Pages/AllIssueRecordsPage";
import MyReservationsPage from "./Pages/MyReservationsPage";
import AllReservationsPage from "./Pages/AllReservationsPage";
import AllUsersPage from "./Pages/AllUsersPage";

// IMPORT THIS
import { AuthProvider } from "./context/AuthProvider";

function App() {
  return (
    <AuthProvider> {/*MUST */}

      <BrowserRouter>

        <Navbar />

        <ToastContainer position="top-right" autoClose={3000} />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/oauth-success" element={<OAuthSuccess />} />
          <Route path="/books"
                    element={
                             <ProtectedRoute allowedRoles={["ADMIN", "LIBRARIAN","USER"]}>
                              <BooksPage />
                             </ProtectedRoute>
                     }
           />

           <Route path="/books/:id"
                      element={
                               <ProtectedRoute allowedRoles={["ADMIN", "LIBRARIAN","USER"]}>
                                 <BookDetailsPage />
                              </ProtectedRoute>
                              }
            />
            <Route path="/books/add"
                      element={
                             <ProtectedRoute allowedRoles={["ADMIN","LIBRARIAN"]}>
                                <AddBookPage />
                              </ProtectedRoute>
              }
            />
            <Route path="/books/edit/:id"
                      element={
                              <ProtectedRoute allowedRoles={["ADMIN", "LIBRARIAN"]}>
                                   <UpdateBookPage />
                               </ProtectedRoute>
                              }
             />

              <Route path="/my-books"
                       element={
                             <ProtectedRoute allowedRoles={["USER"]}>
                                <MyBorrowedBooks />
                            </ProtectedRoute>
                      }
              />
              <Route path="/all-issues"
                       element={
                            <ProtectedRoute allowedRoles={["ADMIN"]}>
                                 <AllIssueRecordsPage />
                             </ProtectedRoute>
                        }
              />

              <Route
  path="/my-reservations"
  element={
    <ProtectedRoute allowedRoles={["USER"]}>
      <MyReservationsPage />
    </ProtectedRoute>
  }
/>


<Route
  path="/all-reservations"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AllReservationsPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/all-users"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AllUsersPage />
    </ProtectedRoute>
  }
/>

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}

export default App;