import React, { useEffect, useState } from "react";
import API  from "../services/api.js";
import Layout from "../components/Layout";
import { toast } from 'react-toastify';

const Settings = () => {
  const [formData, setFormData] = useState({
    site_name: "",
    email: "",
    contact_number: "",
    logo: null,
  });

  const [preview, setPreview] = useState(null);
  const API_URL = import.meta.env.VITE_API_URL;

  // 🔹 Load existing settings
  useEffect(() => {
    API.get(`/api/settings`)
      .then(res => {
        if (res.data) {
          setFormData({
            site_name: res.data.site_name || "",
            email: res.data.email || "",
            contact_number: res.data.contact_number || "",
            logo: null
          });

          if (res.data.logo) {
            setPreview(`${API_URL}/uploads/sitesetting/${res.data.logo}`);
          }
        }
      })
      .catch(err => console.error(err));
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Handle file change
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      logo: e.target.files[0],
    });
    setPreview(URL.createObjectURL(e.target.files[0]));
  };

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("site_name", formData.site_name);
    data.append("email", formData.email);
    data.append("contact_number", formData.contact_number);

    if (formData.logo) {
      data.append("logo", formData.logo);
    }

    try {
      await API.post(`/api/settings`, data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      toast.success('Settings Updated Successfully');
      //alert("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>Site Settings</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="site_name"
          className="form-control"
          placeholder="Site Name"
          value={formData.site_name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          className="form-control"
          placeholder="Email"
          
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="contact_number"
          className="form-control"
          placeholder="Contact Number"
          value={formData.contact_number}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="file" className="form-control"
          onChange={handleFileChange}
        />

        <br /><br />

        {preview && (
          <img src={preview} alt="Logo Preview" width="120" />
        )}

        <br /><br />

        <button type="submit" className="btn btn-success mt-3">Save Settings</button>
      </form>
    </div>
    </Layout>
  );
};

export default Settings;
