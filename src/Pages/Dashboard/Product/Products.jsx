import { useEffect, useState } from "react";
import { PRODUCTS, PRODUCT } from "../../../Api/Api";
import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import TableShow from "../../../Components/Dashboard/Table";
export default function Products() {
  // States
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const limit = 5;

  // Get ALl Products
  useEffect(() => {
    Axios.get(`/${PRODUCTS}?limit=${limit}&page=${page}`)
      .then((data) => {
        setProducts(data.data.data);
        setTotal(data.data.total);
        setPage(data.data.current_page);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [limit, page]);
  const header = [
    { key: "images", name: "Images" },
    { key: "title", name: "Title" },
    { key: "price", name: "Price" },
    { key: "description", name: "Description" },
    { key: "rating", name: "Rating" },
    { key: "created_at", name: "created at" },
    { key: "updated_at", name: "updated at" },
  ];

  // Handle Delete
  async function handleDelete(id) {
    try {
      await Axios.delete(`${PRODUCT}/${id}`);
      setProducts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="bg-white w-100 p-2">
      <div className="d-flex align-items-center justify-content-between">
        <h1>Products Page</h1>
        <Link className="btn btn-primary" to="/dashboard/product/add">
          Add Product
        </Link>
      </div>

      <TableShow
        header={header}
        search="title"
        data={products}
        delete={handleDelete}
        limit={limit}
        page={page}
        setPage={setPage}
        total={total}
        loading={loading}
        api={PRODUCT}
      />
    </div>
  );
}
