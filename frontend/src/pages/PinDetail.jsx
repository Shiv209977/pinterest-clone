import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPin, likePin, deletePin } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/useToast";
import "./PinDetail.css";

export default function PinDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast, ToastEl } = useToast();

  const [pin, setPin] = useState(null);
  const [likes, setLikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getPin(id);
        setPin(data); setLikes(data.likes || []);
      } catch { navigate("/"); }
      finally { setLoading(false); }
    })();
  }, [id, navigate]);

  const handleLike = async () => {
    if (!user) return navigate("/login");
    try {
      const { data } = await likePin(id);
      setLikes(data.likes);
    } catch {}
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this pin permanently?")) return;
    try {
      await deletePin(id);
      navigate("/");
    } catch { showToast("Could not delete pin."); }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Link copied!");
  };

  if (loading) return <div className="page"><div className="spinner" /></div>;
  if (!pin) return null;

  const isLiked = user && likes.some((lid) => lid === user._id || lid?._id === user._id);
  const isOwner = user && (pin.userId?._id === user._id || pin.userId === user._id);
  const author = pin.userId || {};

  return (
    <div className="page detail-page">
      {ToastEl}
      <div className="detail-card">
        {/* Left — image */}
        <div className="detail-img-side">
          <img src={pin.image} alt={pin.title} />
        </div>

        {/* Right — info */}
        <div className="detail-info">
          <div className="detail-actions-row">
            <button className={`like-pill ${isLiked ? "liked" : ""}`} onClick={handleLike}>
              <HeartIcon filled={isLiked} />
              <span>{likes.length}</span>
            </button>
            <button className="action-pill" onClick={handleCopyLink} title="Copy link">
              <LinkIcon />
            </button>
            {isOwner && (
              <button className="action-pill danger" onClick={handleDelete} title="Delete">
                <TrashIcon />
              </button>
            )}
          </div>

          <h1 className="detail-title">{pin.title}</h1>

          {pin.description && <p className="detail-desc">{pin.description}</p>}

          {pin.tags?.length > 0 && (
            <div className="detail-tags">
              {pin.tags.map((tag) => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          )}

          <Link to={`/profile/${author._id}`} className="detail-author">
            {author.avatar
              ? <img src={author.avatar} alt={author.username} className="da-avatar" />
              : <div className="da-initials">{author.username?.[0]?.toUpperCase() || "?"}</div>
            }
            <div>
              <p className="da-name">{author.username || "Unknown"}</p>
              <p className="da-label">Creator</p>
            </div>
          </Link>

          <p className="detail-date">
            {new Date(pin.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>← Back to feed</button>
    </div>
  );
}

const HeartIcon = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#e60023" : "none"} stroke={filled ? "#e60023" : "currentColor"} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const LinkIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);
const TrashIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);
