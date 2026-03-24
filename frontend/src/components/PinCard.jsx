import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { likePin } from "../api/api";
import "./PinCard.css";

export default function PinCard({ pin, onDelete }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [likes, setLikes] = useState(pin.likes || []);
  const [hovered, setHovered] = useState(false);

  const isLiked  = user && likes.some((id) => id === user._id || id?._id === user._id);
  const isOwner  = user && (pin.userId?._id === user._id || pin.userId === user._id);

  const handleLike = async (e) => {
    e.stopPropagation();
    if (!user) return navigate("/login");
    try {
      const { data } = await likePin(pin._id);
      setLikes(data.likes);
    } catch {}
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (onDelete) onDelete(pin._id);
  };

  return (
    <div
      className="pin-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/pin/${pin._id}`)}
    >
      <div className="pin-img-wrap">
        <img src={pin.image} alt={pin.title} loading="lazy" />
        {hovered && (
          <div className="pin-overlay">
            <div className="pin-overlay-top">
              {isOwner
                ? <button className="pin-delete-btn" onClick={handleDelete}>Delete</button>
                : <button className="pin-save-btn">Save</button>
              }
            </div>
            <div className="pin-overlay-bottom">
              <button className={`pin-like-btn ${isLiked ? "liked" : ""}`} onClick={handleLike}>
                <HeartIcon filled={isLiked} />
                {likes.length > 0 && <span>{likes.length}</span>}
              </button>
            </div>
          </div>
        )}
      </div>
      {pin.title && (
        <div className="pin-meta">
          <p className="pin-title">{pin.title}</p>
          {pin.userId?.username && (
            <div className="pin-author">
              <div className="pin-author-dot">{pin.userId.username[0].toUpperCase()}</div>
              <span>{pin.userId.username}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const HeartIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 24 24"
    fill={filled ? "#e60023" : "none"}
    stroke={filled ? "#e60023" : "currentColor"}
    strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
