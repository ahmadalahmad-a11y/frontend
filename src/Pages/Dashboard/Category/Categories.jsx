import { useEffect, useState } from "react";
import { CAT, Cat } from "../../../Api/Api";
import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import TableShow from "../../../Components/Dashboard/Table";
export default function Categories() {
  // States
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  // Get ALl Categories
  useEffect(() => {
    Axios.get(`/${CAT}?limit=${5}&page=${page}`)
      .then((data) => {
        setCategories(data.data.data);
        console.log(data.data);
        setTotal(data.data.total);
        setPage(data.data.current_page);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [page]);
  const header = [
    { key: "title", name: "Title" },
    { key: "created_at", name: "created at" },
    { key: "updated_at", name: "updated at" },
    {
      key: "image",
      name: "Image",
    },
  ];

  // Handle Delete
  async function handleDelete(id) {
    try {
      await Axios.delete(`${Cat}/${id}`);
      setCategories((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="bg-white w-100 p-2">
      <div className="d-flex align-items-center justify-content-between">
        <h1>Categories Page</h1>
        <Link className="btn btn-primary" to="/dashboard/category/add">
          Add Category
        </Link>
      </div>
      {/* <Form.Control
        type="search"
        placeholder="search"
        aria-label="disabled input example"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      /> */}

      {/* <button onClick={getSearchedData}>get data</button> */}
      <TableShow
        limit={5}
        search="title"
        page={page}
        header={header}
        data={categories}
        delete={handleDelete}
        setPage={setPage}
        total={total}
        loading={loading}
        api={Cat}
      />
    </div>
  );
}
