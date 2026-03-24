import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { createPin } from "../api/api";
import "./CreatePin.css";

export default function CreatePin() {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tags: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const pickFile = (f) => {
    if (!f || !f.type.startsWith("image/")) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const onDrop = (e) => {
    e.preventDefault(); setDragging(false);
    pickFile(e.dataTransfer.files[0]);
  };

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Please upload an image.");
    if (!form.title.trim()) return setError("Title is required.");
    setError(""); setLoading(true);
    const fd = new FormData();
    fd.append("image", file);
    fd.append("title", form.title);
    fd.append("description", form.description);
    fd.append("tags", form.tags);
    try {
      const { data } = await createPin(fd);
      navigate(`/pin/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create pin.");
    } finally { setLoading(false); }
  };

  return (
    <div className="page create-page">
      <div className="create-container">
        <h1 className="create-heading">Create Pin</h1>
        <div className="create-body">

          {/* Image upload */}
          <div
            className={`upload-zone ${preview ? "has-preview" : ""} ${dragging ? "drag-over" : ""}`}
            onClick={() => !preview && fileRef.current.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            {preview ? (
              <>
                <img src={preview} alt="preview" className="upload-preview" />
                <button
                  className="change-btn"
                  onClick={(e) => { e.stopPropagation(); fileRef.current.click(); }}
                >Change image</button>
              </>
            ) : (
              <div className="upload-placeholder">
                <div className="upload-icon">
                  <svg width="28" height="28" fill="none" stroke="#999" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="upload-label">Drag and drop or</p>
                <p className="upload-cta">click to upload</p>
                <p className="upload-hint">PNG, JPG, GIF up to 20 MB</p>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => pickFile(e.target.files[0])} />
          </div>

          {/* Form */}
          <form className="create-form" onSubmit={submit}>
            {error && <div className="create-error">{error}</div>}

            <div className="field">
              <label>Title <span className="required">*</span></label>
              <input type="text" name="title" value={form.title} onChange={handle} placeholder="Add a title" maxLength={100} />
            </div>

            <div className="field">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handle} placeholder="Tell everyone what your Pin is about" rows={4} />
            </div>

            <div className="field">
              <label>Tags <span className="field-hint">(comma separated)</span></label>
              <input type="text" name="tags" value={form.tags} onChange={handle} placeholder="e.g. travel, nature, food" />
            </div>

            <div className="create-actions">
              <button type="button" className="btn-outline" onClick={() => navigate("/")}>Discard</button>
              <button type="submit" className="btn-red" disabled={loading}>
                {loading ? "Publishing…" : "Publish Pin"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
