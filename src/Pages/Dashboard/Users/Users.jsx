import { useEffect, useState } from "react";
import { USER, USERS } from "../../../Api/Api";
import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import TableShow from "../../../Components/Dashboard/Table";

export default function Users() {
  // States
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState("");
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const limit = 5;
  const [page, setPage] = useState(1);

  // Get Current User
  useEffect(() => {
    Axios.get(`${USER}`).then((res) => setCurrentUser(res.data));
  }, []);

  // Get ALl Users
  useEffect(() => {
    Axios.get(`/${USERS}?limit=${limit}&page=${page}`)
      .then((data) => {
        setUsers(data?.data?.data);
      
        console.log(data?.data);
        setTotal(data?.data?.total);
        setPage(data?.data?.current_page);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [page, limit]);

  const header = [
    {
      key: "name",
      name: "Username",
    },
    {
      key: "email",
      name: "Email",
    },
    { key: "created_at", name: "created at" },
    { key: "updated_at", name: "last login" },
    {
      key: "role",
      name: "Role",
    },
  ];

  // Handle Delete
  async function handleDelete(id) {
    try {
      await Axios.delete(`${USER}/${id}`);
      setUsers((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="bg-white w-100 p-2">
      <div className="d-flex align-items-center justify-content-between">
        <h1>Users Page</h1>
        <Link className="btn btn-primary" to="/dashboard/user/add">
          Add User
        </Link>
      </div>

      <TableShow
        header={header}
        search="name"
        data={users}
        delete={handleDelete}
        limit={limit}
        page={page}
        setPage={setPage}
        currentUser={currentUser}
        total={total}
        loading={loading}
        api={USER}
      />
    </div>
  );
}
