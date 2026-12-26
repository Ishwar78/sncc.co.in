import React, { useEffect, useState } from "react";
import { ImagePlus, Upload, Trash2, Eye, EyeOff } from "lucide-react";
import "./PopupManager.css";

const API_BASE = import.meta.env.VITE_API_BASE_URI || "http://localhost:5085";

export default function PopupManager() {
  const [popups, setPopups] = useState([]);
  const [title, setTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const fetchPopups = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/popup`);
      const data = await res.json();
      if (data.success) {
        setPopups(data.popups || []);
      }
    } catch (err) {
      console.error("Error loading popups:", err);
    }
  };

  useEffect(() => {
    fetchPopups();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatusMsg({ type: "", text: "" });
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setStatusMsg({ type: "error", text: "Please select an image to upload." });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", text: "" });

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("title", title.trim());
      formData.append("linkUrl", linkUrl.trim());
      formData.append("isActive", String(isActive));

      const res = await fetch(`${API_BASE}/api/popup`, {
        method: "POST",
        body: formData
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatusMsg({ type: "error", text: data.message || "Upload failed." });
        return;
      }

      setTitle("");
      setLinkUrl("");
      setIsActive(true);
      setImageFile(null);
      setPreviewUrl("");
      setStatusMsg({ type: "success", text: "Popup uploaded & saved to server/uploads!" });
      fetchPopups();
    } catch (err) {
      setStatusMsg({ type: "error", text: "Unable to connect to server." });
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/api/popup/${id}/toggle`, {
        method: "PATCH"
      });
      const data = await res.json();
      if (data.success) {
        fetchPopups();
      }
    } catch (err) {
      console.error("Toggle error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/api/popup/${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        setPopups((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="admin-popup-page">
      <div className="admin-section-head">
        <div>
          <h2>Popup Manager</h2>
          <p>Upload a popup image to display on the website Home page</p>
        </div>
      </div>

      <div className="admin-popup-grid">
        <form className="admin-popup-form" onSubmit={handleUpload}>
          <h3>Add New Popup</h3>

          {statusMsg.text && (
            <div className={`admin-popup-alert ${statusMsg.type}`}>
              {statusMsg.text}
            </div>
          )}

          <div className="admin-popup-field">
            <label htmlFor="popup-image-input">Popup Image *</label>
            <label htmlFor="popup-image-input" className="admin-upload-dropzone">
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="admin-upload-preview" />
              ) : (
                <div className="admin-upload-placeholder">
                  <ImagePlus size={30} />
                  <span>Click to choose an image (PNG, JPG, WEBP)</span>
                </div>
              )}
              <input
                id="popup-image-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />
            </label>
          </div>

          <div className="admin-popup-field">
            <label htmlFor="popup-title">Title (Optional)</label>
            <input
              id="popup-title"
              type="text"
              placeholder="e.g., SNCC Annual Conference 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="admin-popup-field">
            <label htmlFor="popup-link">Redirect Link (Optional)</label>
            <input
              id="popup-link"
              type="text"
              placeholder="e.g., /events/annual-conferences or https://..."
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
            />
          </div>

          <label className="admin-popup-checkbox">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            <span>Show immediately on frontend (Active)</span>
          </label>

          <button type="submit" className="admin-popup-submit" disabled={loading}>
            <Upload size={16} />
            <span>{loading ? "Uploading..." : "Upload & Save Popup"}</span>
          </button>
        </form>

        <div className="admin-popup-list-card">
          <h3>Uploaded Popups</h3>

          {popups.length === 0 ? (
            <p className="admin-popup-empty">No popups uploaded yet.</p>
          ) : (
            <div className="admin-popup-list">
              {popups.map((item) => (
                <div
                  className={`admin-popup-item ${item.isActive ? "active" : ""}`}
                  key={item._id}
                >
                  <img
                    src={`${API_BASE}${item.imageUrl}`}
                    alt={item.title || "Popup"}
                    className="admin-popup-thumb"
                  />

                  <div className="admin-popup-meta">
                    <h4>{item.title || "Untitled Popup"}</h4>
                    {item.linkUrl && <p>{item.linkUrl}</p>}
                    <span
                      className={`admin-popup-status ${
                        item.isActive ? "on" : "off"
                      }`}
                    >
                      {item.isActive ? "Active on Frontend" : "Hidden"}
                    </span>
                  </div>

                  <div className="admin-popup-actions">
                    <button
                      type="button"
                      className="admin-popup-action-btn"
                      onClick={() => handleToggle(item._id)}
                      title={item.isActive ? "Hide popup" : "Show on frontend"}
                    >
                      {item.isActive ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>

                    <button
                      type="button"
                      className="admin-popup-action-btn delete"
                      onClick={() => handleDelete(item._id)}
                      title="Delete popup"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

