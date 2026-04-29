import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <h1>
          🍳 Kelola Resepmu <span>Lebih Mudah</span>
        </h1>
        <p>
          Simpan, edit, dan temukan resep masakan favoritmu dalam satu aplikasi sederhana dan elegan.
        </p>

        <div className="hero-buttons">
          <Link to="/recipes">
            <button className="btn btn-primary">Mulai Sekarang</button>
          </Link>

          <Link to="/about">
            <button className="btn btn-outline">Pelajari Lebih</button>
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card">
          <h3>📝 Tambah Resep</h3>
          <p>Catat resep makanan favoritmu dengan mudah dan cepat.</p>
        </div>

        <div className="feature-card">
          <h3>✏️ Edit & Kelola</h3>
          <p>Ubah dan atur resep kapan saja sesuai kebutuhan.</p>
        </div>

        <div className="feature-card">
          <h3>📸 Upload Gambar</h3>
          <p>Tambahkan gambar makanan agar lebih menarik.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Mulai simpan resepmu sekarang 🚀</h2>
        <Link to="/recipes">
          <button className="btn btn-primary">Buka Aplikasi</button>
        </Link>
      </section>
    </div>
  );
}

export default Home;