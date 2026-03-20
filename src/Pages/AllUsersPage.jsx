import { useEffect, useState } from "react";
import { getAllUsers } from "../services/UserService";
import { toast } from "react-toastify";

function AllUsersPage() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const loadUsers = async () => {

      try {

        const res = await getAllUsers();
        setUsers(res.data);

      } catch (error) {
        toast.error(error|| "Failed to load users");
      }

    };

    loadUsers();

  }, []);

  return (

    <div className="container mt-4">

      <h2 className="text-center mb-4">All Users</h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>

            </thead>

            <tbody>

              {users.length === 0 ? (

                <tr>
                  <td colSpan="4" className="text-center">
                    No users found
                  </td>
                </tr>

              ) : (

                users.map((user) => (

                  <tr key={user.id}>

                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>

                    <td>
                      {user.role === "ADMIN" && (
                        <span className="badge bg-danger">ADMIN</span>
                      )}
                      {user.role === "LIBRARIAN" && (
                        <span className="badge bg-warning text-dark">LIBRARIAN</span>
                      )}
                      {user.role === "USER" && (
                        <span className="badge bg-primary">USER</span>
                      )}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default AllUsersPage;