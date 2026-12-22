import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import upload from "../../../assets/images/upload.png";
import { Form } from "react-bootstrap";
import { Axios } from "../../../Api/axios";
import { CAT, PRODUCT } from "../../../Api/Api";
import Loading from "../../../Components/Loading";
import { useParams } from "react-router-dom";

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
  const [imagesFromServer, setImagesFromServer] = useState([]);
  const [loading, setLoading] = useState(false);
  const [idsFromServer, setIdsFromServer] = useState([]);

  const { id } = useParams();
  console.log("Product ID:", idsFromServer);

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


  // fetch product data
  useEffect(() => {
    try {
      Axios.get(`${PRODUCT}/${id}`)
        .then((data) => {
          const productData = data.data[0];
          setForm(productData);
          setImagesFromServer(
            Array.isArray(productData.images) ? productData.images : [],
          );
        })
        .catch((err) => console.log(err));
    } catch (err) {
      console.log(err);
    }
  }, [id]);

  //   Handle Edit
  async function HandleEdit(e) {
    e.preventDefault();
    setLoading(true);
    for(let i = 0; i < idsFromServer.length; i++) {
    await Axios.delete(`/product-img/${idsFromServer[i]}`).then((data) => console.log(data));
    }
    try {
      await Axios.post(`${PRODUCT}/edit/${id}`, form);
      nav("/dashboard/products");
    } catch (err) {
      setLoading(false);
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

  async function handleServerImageDelete(img) {
    setImagesFromServer((prev) => prev.filter((image) => image.id !== img.id));
    setIdsFromServer((prev) => {return [...prev, img.id]});
    try {
      await Axios.delete(`/product-img/${img.id}`);
      setImagesFromServer((prev) => prev.filter((image) => image.id !== img.id));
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
          <button type="button" onClick={() => handleImageDelete(key, img)}>
            delete
          </button>
        </div>
      </div>
    );
  });
  const imagesFromServerShow = imagesFromServer.map((img) => {
    return (
      <div
        key={img.id}
        className="image-preview-card"
      >
        <img
          src={img.image}
          alt={`Product image ${img.id}`}
          className="image-preview-thumbnail"
        />
        <button type="button" onClick={() => handleServerImageDelete(img)}>
          delete
        </button>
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
          <label htmlFor="images" className={`image-upload-prompt `}>
            <Form.Control
              className="image-upload-input"
              multiple
              onChange={handleChangeImages}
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
       
          <div className="image-preview-list">{imagesFromServerShow}</div>
       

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
