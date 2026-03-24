import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUser, getUserPins, deletePin, updateProfile } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/useToast";
import PinCard from "../components/PinCard";
import "./Profile.css";

export default function Profile() {
  const { id } = useParams();
  const { user: currentUser, refreshUser } = useAuth();
  const navigate = useNavigate();
  const { showToast, ToastEl } = useToast();

  const [profile, setProfile]   = useState(null);
  const [pins, setPins]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [editing, setEditing]   = useState(false);
  const [editForm, setEditForm] = useState({ username: "", bio: "" });
  const [saving, setSaving]     = useState(false);

  const isOwner = currentUser && currentUser._id === id;

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [uRes, pRes] = await Promise.all([getUser(id), getUserPins(id)]);
        setProfile(uRes.data);
        setPins(pRes.data);
        setEditForm({ username: uRes.data.username, bio: uRes.data.bio || "" });
      } catch { navigate("/"); }
      finally { setLoading(false); }
    })();
  }, [id, navigate]);

  const handleDelete = async (pinId) => {
    try {
      await deletePin(pinId);
      setPins((prev) => prev.filter((p) => p._id !== pinId));
      showToast("Pin deleted");
    } catch { showToast("Could not delete."); }
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await updateProfile(editForm);
      setProfile(data);
      refreshUser(data);
      setEditing(false);
      showToast("Profile updated!");
    } catch { showToast("Could not save changes."); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="page"><div className="spinner" /></div>;
  if (!profile) return null;

  const initials = profile.username?.[0]?.toUpperCase();
  const joined = new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="page profile-page">
      {ToastEl}

      <div className="profile-header">
        {profile.avatar
          ? <img src={profile.avatar} alt={profile.username} className="profile-avatar" />
          : <div className="profile-avatar profile-initials">{initials}</div>
        }

        {editing ? (
          <form className="edit-form" onSubmit={saveProfile}>
            <input
              className="edit-input"
              value={editForm.username}
              onChange={(e) => setEditForm((p) => ({ ...p, username: e.target.value }))}
              placeholder="Username"
              required
            />
            <textarea
              className="edit-input"
              value={editForm.bio}
              onChange={(e) => setEditForm((p) => ({ ...p, bio: e.target.value }))}
              placeholder="Short bio…"
              rows={2}
              maxLength={200}
            />
            <div className="edit-actions">
              <button type="button" className="btn-outline" onClick={() => setEditing(false)}>Cancel</button>
              <button type="submit" className="btn-red" disabled={saving}>{saving ? "Saving…" : "Save"}</button>
            </div>
          </form>
        ) : (
          <>
            <h1 className="profile-username">{profile.username}</h1>
            {profile.bio && <p className="profile-bio">{profile.bio}</p>}
            <p className="profile-meta">{pins.length} {pins.length === 1 ? "pin" : "pins"} · Joined {joined}</p>
            {isOwner && (
              <div className="profile-owner-actions">
                <button className="btn-outline profile-action-btn" onClick={() => setEditing(true)}>Edit profile</button>
                <button className="btn-red profile-action-btn" onClick={() => navigate("/create")}>+ Create Pin</button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Pins grid */}
      <div className="profile-pins">
        {pins.length === 0 ? (
          <div className="profile-empty">
            <p style={{ fontSize: 40, marginBottom: 12 }}>📌</p>
            <p>{isOwner ? "You haven't created any pins yet." : "No pins yet."}</p>
            {isOwner && (
              <button className="btn-red" style={{ marginTop: 16, padding: "10px 24px" }} onClick={() => navigate("/create")}>
                Create your first Pin
              </button>
            )}
          </div>
        ) : (
          <div className="pin-masonry">
            {pins.map((pin) => (
              <PinCard key={pin._id} pin={pin} onDelete={isOwner ? handleDelete : undefined} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
