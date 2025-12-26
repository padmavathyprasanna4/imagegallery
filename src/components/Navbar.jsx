export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <div style={styles.brand}>Mini Project 4</div>
        <div style={styles.links}>
          <span style={styles.link}>Image Gallery</span>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    borderBottom: "1px solid #e5e7eb",
    background: "white",
  },
  inner: {
    maxWidth: 1000,
    margin: "0 auto",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  brand: { fontWeight: 800 },
  links: { display: "flex", gap: 12 },
  link: { color: "#6b7280", fontSize: 14 },
};
