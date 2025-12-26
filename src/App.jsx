import Navbar from "./components/Navbar";
import ImageGallery from "./components/ImageGallery";

export default function App() {
  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.main}>
        <ImageGallery />
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f9fafb" },
  main: { padding: "0 16px 24px" },
};
