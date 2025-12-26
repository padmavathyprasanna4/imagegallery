import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export default function ImageGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchImages = async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.get("/photos", { params: { _limit: 24 } });
      setImages(res.data || []);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to fetch images. Please try again.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  if (loading) {
    return (
      <div style={styles.card}>
        <p style={styles.muted}>Loading gallery...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div style={styles.card}>
        <p style={{ ...styles.muted, color: "#b00020" }}>{errorMsg}</p>
        <button onClick={fetchImages} style={styles.button}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.headerRow}>
        <h2 style={styles.title}>Image Gallery</h2>
        <button onClick={fetchImages} style={styles.button}>
          Refresh
        </button>
      </div>

      {images.length === 0 ? (
        <div style={styles.card}>
          <p style={styles.muted}>No images found.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {images.map((img) => (
            <div key={img.id} style={styles.tile}>
              <img
                src={img.thumbnailUrl}
                alt={img.title}
                loading="lazy"
                style={styles.image}
              />
              <div style={styles.caption} title={img.title}>
                {img.title}
              </div>
              <a
                href={img.url}
                target="_blank"
                rel="noreferrer"
                style={styles.link}
              >
                Open full image
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: { maxWidth: 1000, margin: "24px auto", padding: 16 },
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 12,
  },
  title: { margin: 0 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 12,
  },
  tile: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    background: "white",
    overflow: "hidden",
    padding: 10,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  image: {
    width: "100%",
    height: 160,
    objectFit: "cover",
    borderRadius: 10,
    background: "#f3f4f6",
  },
  caption: {
    fontSize: 13,
    color: "#111827",
    fontWeight: 600,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  link: {
    fontSize: 13,
    color: "#2563eb",
    textDecoration: "none",
  },
  card: {
    maxWidth: 1000,
    margin: "24px auto",
    padding: 16,
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    background: "white",
  },
  muted: { margin: 0, color: "#6b7280" },
  button: {
    padding: "8px 12px",
    borderRadius: 10,
    border: "1px solid #111827",
    background: "#111827",
    color: "white",
    cursor: "pointer",
  },
};
