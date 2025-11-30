/*
  AddItem.jsx
  - Controlled form: title, description, location, contact, type (lost/found), file input
  - Validates title & contact required
  - On submit: creates Firestore doc, uploads image to Storage if provided, updates doc with imageUrl
*/

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db, ts } from '../firebase';

function AddItem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    contact: '',
    type: 'lost'
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Check file size (max 500KB for Firestore)
      if (selectedFile.size > 500 * 1024) {
        alert('Image too large. Please select an image under 500KB.');
        e.target.value = '';
        return;
      }
      setFile(selectedFile);
    }
  };

  // Convert file to Base64 string
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!form.title.trim() || !form.contact.trim()) {
      alert('Title and Contact are required.');
      return;
    }

    setLoading(true);

    // Timeout promise to prevent indefinite loading
    const timeout = (ms) => new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Request timed out. Please check your Firebase configuration.')), ms)
    );

    try {
      // Convert image to Base64 if provided
      let imageUrl = '';
      if (file) {
        imageUrl = await fileToBase64(file);
      }

      // Create document in Firestore with timeout
      await Promise.race([
        addDoc(collection(db, 'items'), {
          title: form.title.trim(),
          description: form.description.trim(),
          location: form.location.trim(),
          contact: form.contact.trim(),
          type: form.type,
          imageUrl: imageUrl,
          createdAt: ts(),
          status: 'open'
        }),
        timeout(10000) // 10 second timeout
      ]);

      // Navigate to home on success
      navigate('/');
    } catch (error) {
      console.error('Error adding item:', error);
      alert(error.message || 'Failed to add item. Please check your Firebase configuration and try again.');
      setLoading(false);
    }
  };

  return (
    <div className="add-item">
      <h1>Add Lost or Found Item</h1>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g., Blue Backpack"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the item..."
            rows={4}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g., Library 2nd Floor"
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact *</label>
          <input
            type="text"
            id="contact"
            name="contact"
            value={form.contact}
            onChange={handleChange}
            placeholder="e.g., email or phone"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="type">Type</label>
          <select
            id="type"
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="image">Image (optional, max 500KB)</label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleFileChange}
          />
          <small className="hint">Tip: Use smaller images for faster loading</small>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Item'}
        </button>
      </form>
    </div>
  );
}

export default AddItem;
