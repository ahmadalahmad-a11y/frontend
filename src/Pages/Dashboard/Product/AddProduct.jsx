import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import upload from "../../../assets/images/upload.png";
import { Form } from "react-bootstrap";
import { Axios } from "../../../Api/axios";
import { CAT, PRODUCT } from "../../../Api/Api";
import Loading from "../../../Components/Loading";



export default function AddProduct() {
  const [form, setForm] = useState({
    category: "",
    title: "",
    price: "",
    description: "",
    discount: "",
    About: "",
  });
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  console.log(images);
  const [loading, setLoading] = useState(false);

  // Ref
  const focus = useRef("");

  // nav
  const nav = useNavigate();

  // Handle Focus
  useEffect(() => {
    if (focus.current) {
      focus.current.focus();
    }
  }, []);

  useEffect(() => {
    Axios.get(`/${CAT}`)
      .then((data) => setCategories(data.data))
      .catch((err) => console.log(err));
  }, []);

  //   Handle SubmitP
  async function HandleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("category", form.category);
      data.append("title", form.title);
      data.append("price", form.price);
      data.append("description", form.description);
      data.append("discount", form.discount);
      data.append("About", form.About);
      for (let i = 0; i < images.length; i++) {
        data.append("images[]", images[i]);
      }
      await Axios.post(`${PRODUCT}/add`, data);
      nav("/dashboard/products");
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  }

  // Format file size
  function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
  // handle change
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // mapping
  const categoriesShow = categories.map((item, key) => (
    <option key={key} value={item.id}>
      {item.title}
    </option>
  ));

  const imagesShow = images.map((img, key) => (
    <div
      key={`${img.name}-${img.lastModified}-${key}`}
      className="image-preview-card"
    >
      <img
        src={URL.createObjectURL(img)}
        alt={img.name}
        className="image-preview-thumbnail"
      />
      <div className="min-w-0">
        <p className="image-preview-name">{img.name}</p>
        <p className="image-preview-size">{formatFileSize(img.size)}</p>
      </div>
    </div>
  ));

  return (
    <>
      {loading && <Loading />}
      <Form className="bg-white w-100 mx-2 p-3" onSubmit={HandleSubmit}>
        <Form.Group className="mb-3" controlId="category">
          <Form.Label>category</Form.Label>
          <Form.Select
            ref={focus}
            value={form.category}
            name="category"
            onChange={handleChange}
            placeholder="Category..."
          >
            <option disabled selected value="">
              Select a category
            </option>
            {categoriesShow}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control
            value={form.title}
            required
            name="title"
            onChange={handleChange}
            type="text"
            placeholder="Title..."
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="price">
          <Form.Label>Price</Form.Label>
          <Form.Control
            value={form.price}
            required
            name="price"
            onChange={handleChange}
            type="text"
            placeholder="Price..."
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="description">
          <Form.Label>Description</Form.Label>
          <Form.Control
            value={form.description}
            required
            name="description"
            onChange={handleChange}
            type="text"
            placeholder="Description..."
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="about">
          <Form.Label>About</Form.Label>
          <Form.Control
            value={form.about}
            required
            name="About"
            onChange={handleChange}
            type="text"
            placeholder="About..."
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="discount">
          <Form.Label>discount</Form.Label>
          <Form.Control
            value={form.discount}
            required
            name="discount"
            onChange={handleChange}
            type="text"
            placeholder="Discount..."
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="images">
          <Form.Label>Images</Form.Label>
          <label htmlFor="images" className="image-upload-prompt">
            <Form.Control
              className="image-upload-input"
              multiple
              onChange={(e) => setImages([...e.target.files])}
              type="file"
              // accept="image/*"
              hidden
            />
            <img src={upload} alt="" className="image-upload-prompt-icon" />
            <span className="image-upload-prompt-title">
              Click to upload images
            </span>
            <span className="image-upload-prompt-description">
              Choose one or more images from your device
            </span>
          </label>
        </Form.Group>

        {images.length > 0 && (
          <div className="image-preview-list">{imagesShow}</div>
        )}

        <button
          disabled={form.title.length > 1 ? false : true}
          className="btn btn-primary"
        >
          Save
        </button>
      </Form>
    </>
  );
}
