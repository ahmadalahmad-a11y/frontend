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
  const dummyForm = {
    category: null,
    title: "dummy",
    price: 222,
    description: "dummy",
    discount: 0,
    About: "dummy",
  };
  const [categories, setCategories] = useState([]);
  const [sent, setSent] = useState(false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState(null);

  // Ref
  const focus = useRef("");
  const progress = useRef([]);
  const imgsId = useRef([]);

  // nav
  const nav = useNavigate();

  // Handle Focus
  useEffect(() => {
    if (focus.current) {
      focus.current.focus();
    }
  }, []);

  // Fetch Categories
  useEffect(() => {
    Axios.get(`/${CAT}`)
      .then((data) => setCategories(data.data))
      .catch((err) => console.log(err));
  }, []);

  //   Handle Edit
  async function HandleEdit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await Axios.post(`${PRODUCT}/edit/${id}`, form);
      nav("/dashboard/products");
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  }

  // handle submit form
  async function handleSubmitForm() {
    try {
      const res = await Axios.post(`${PRODUCT}/add`, dummyForm);
      const createdId = res.data.id;
      setId(createdId);
    } catch (err) {
      console.log(err);
    }
  }


  // Format file size
  function formatFileSize(bytes) {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  // handle change
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setSent(true);
    sent !== true && handleSubmitForm();
  }
  const j = useRef(-1);
  // handle change images
  async function handleChangeImages(e) {
    const imagesAsFiles = Array.from(e.target.files);
    setImages((prev) => [...prev, ...imagesAsFiles]);

    for (let i = 0; i < imagesAsFiles.length; i++) {
      const formData = new FormData();
      formData.append("image", imagesAsFiles[i]);
      formData.append("product_id", id);
      const imageIndex = ++j.current;
      try {
        const res = await Axios.post(`/product-img/add`, formData, {
          onUploadProgress: (progressEvent) => {
            const { loaded, total } = progressEvent;
            if (!total) return;

            const percent = Math.floor((loaded * 100) / total);
            const progressElement = progress.current[imageIndex];
            if (!progressElement) return;

            progressElement.querySelector(".image-progress-value").textContent =
              `${percent}%`;
            progressElement.querySelector(".image-progress-fill").style.width =
              `${percent}%`;
          },
        });
        imgsId.current.push(res.data.id);
      } catch (err) {
        console.log(err);
      }
    }
  }
  // handle delete image
  async function handleImageDelete(index, img) {
    const imageId = imgsId.current[index];
    try {
      await Axios.delete(`/product-img/${imageId}`);
      setImages((prev) => prev.filter((image) => image !== img));
      imgsId.current = imgsId.current.filter((id) => id !== imageId);
      j.current--;
    } catch (err) {
      console.log(err);
    }
  }

  // mapping
  const categoriesShow = categories.map((item, key) => (
    <option key={key} value={item.id}>
      {item.title}
    </option>
  ));

  const imagesShow = images.map((img, key) => {
    return (
      <div
        key={`${img.name}-${img.lastModified}-${key}`}
        className="image-preview-card"
      >
        <img
          src={URL.createObjectURL(img)}
          alt={img.name}
          className="image-preview-thumbnail"
        />
        <div className="min-w-0 flex-1">
          <p className="image-preview-name">{img.name}</p>
          <p className="image-preview-size">{formatFileSize(img.size)}</p>
          <div
            ref={(element) => (progress.current[key] = element)}
            className="image-progress-wrapper"
          >
            <div className="image-progress-meta">
              <span className="image-progress-label">Uploading </span>
              <span className="image-progress-value">0%</span>
            </div>
            <div className="image-progress-track">
              <div className="image-progress-fill" style={{ width: "0%" }} />
            </div>
          </div>
          <button type="button" onClick={() => handleImageDelete(key, img)}>delete</button>
        </div>
      </div>
    );
  });

  return (
    <>
      {loading && <Loading />}
      <Form className="bg-white w-100 mx-2 p-3" onSubmit={HandleEdit}>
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
            disabled={!sent}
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
            disabled={!sent}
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
            disabled={!sent}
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
            disabled={!sent}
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
            disabled={!sent}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="images">
          <Form.Label>Images</Form.Label>
          <label
            htmlFor="images"
            className={`image-upload-prompt ${!sent ? "image-upload-prompt-disabled" : ""}`}
          >
            <Form.Control
              className="image-upload-input"
              multiple
              onChange={handleChangeImages}
              type="file"
              // accept="image/*"
              hidden
              disabled={!sent}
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
