import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API  from "../services/api.js"
import { toast } from 'react-toastify';
import Layout from "../components/Layout";

const EditBrandPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    image: ''
  });
  const [preview, setPreview] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
 const API_URL = import.meta.env.VITE_API_URL;

 useEffect(() => {
    if (!id) return;
    const fetchBrandData = async () => {
      try {
        const res = await API.get(`/api/brands/${id}`);
        setForm(res.data);
        setPreview(res.data.image);
      } catch (error) {
        toast.error("Failed to fetch brand");
      } finally {
        setLoading(false);
      }
    };

    fetchBrandData();
  }, [id]);

 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const previewUrl = URL.createObjectURL(file);

  setForm((prev) => ({
    ...prev,
    image: file,
  }));

  setPreview(previewUrl);
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.warning("Please enter brand name");

    const formData = new FormData();
    formData.append('name', form.name);
    if (file) {
      formData.append('image', file);
    }

    try {
      await API.put(`/api/brands/${id}`, formData);
      toast.success('Brand updated successfully');
      navigate('/brands');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update brand';
      toast.error(msg);
    }
  };

  if (loading) return <Layout><p>Loading brand data...</p></Layout>;

  return (
    <Layout>
      <div className="container mt-5">
        <h3>Edit Brand</h3>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="mb-3">
            <label>Brand Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter brand name"
            />
          </div>

          <div className="mb-3">
            <label>Change Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="form-control"
            />
          </div>

          {preview && (
            <div className="mb-3">
              <label>Image Preview</label>
              <div>
                <img
                  src={`${API_URL}/uploads/brands/${preview}`}
                  alt="Preview"
                  style={{
                    width: "150px",
                    height: "auto",
                    borderRadius: "8px",
                    marginTop: "8px"
                  }}
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary">Update</button>
        </form>
      </div>
    </Layout>
  );
};

export default EditBrandPage;
