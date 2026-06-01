import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API  from "../services/api.js";
import { toast } from 'react-toastify';
import Layout from "../components/Layout";


const EditProductPage = () => {
  const { id } = useParams();
  const [preview, setPreview] = useState('');
  const navigate = useNavigate();
     const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '',
    price: '',
    detail: '',
    image: '',
    categoryId:''
  });

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
      const fetchCategories = async () => {
        try {
          const res = await API.get(`/api/categories`);
          setCategories(res.data.categories || []);
        } catch (err) {
          console.error("Failed to fetch categories", err);
        }
      };
  
      fetchCategories();
    }, []);

  useEffect(() => {
    if (!id) return;

    API
      .get(`/api/products/${id}`)
      .then((res) => {
        setForm(res.data);
        setPreview(res.data.image); // show existing image
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        toast.error("Failed to fetch product");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("detail", form.detail);
    formData.append("categoryId", form.categoryId);
    formData.append("image", form.image);
    try {
      await API.put(`/api/products/${id}`, formData);
      toast.success('Product updated successfully');
      navigate('/products');
    } catch (err) {
      toast.error('Failed to update product');
    }
  };
  const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file)); // preview
  }
};

  return (
    <Layout>
    <div className="container mt-5">
      <h3>Edit Product</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Product Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Price</label>
          <input name="price" value={form.price} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Description</label>
          <textarea name="detail" value={form.detail} onChange={handleChange} className="form-control"></textarea>
        </div>
        <div className="mb-3">
      <label className="form-label">Category</label>
      <select
        className="form-select"
        value={form.categoryId}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, categoryId: e.target.value }))
        }
      >
        <option value="">-- Select Category --</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
       <div className="mb-3">
  <label>Upload Image</label>
  <input 
    type="file" 
    accept="image/*" 
    onChange={handleImageChange} 
    className="form-control" 
  />
</div>

{preview && (
  <div className="mb-3">
    <img 
    src={`${API_URL}/uploads/${preview}`}
      alt="Preview" 
      style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
    />
  </div>
)}
        <button type="submit" className="btn btn-primary">Update</button>
      </form>
    </div>
    </Layout>
  );
};

export default EditProductPage;
