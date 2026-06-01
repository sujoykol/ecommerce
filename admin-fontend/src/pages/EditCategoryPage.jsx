import { useState, useEffect } from 'react';
import API  from "../services/api.js";
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Layout from "../components/Layout";

const EditCategoryPage = () => {
  const { id } = useParams();
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await API.get(`/api/categories/${id}`);
        setName(res.data.name);
      } catch {
        toast.error("Failed to fetch category");
      }
    };
    fetchCategory();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      await API.put(`/api/categories/${id}`, { name });
      toast.success("Category updated");
      navigate('/categories');
    } catch (err) {
       const msg = err.response?.data?.message || 'Update failed';
      toast.error(msg);
    }
  };

  return (
     <Layout>
      <h2>Edit Category</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Category Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <button className="btn btn-primary">Update</button>
      </form>
   </Layout>
  );
};

export default EditCategoryPage;
