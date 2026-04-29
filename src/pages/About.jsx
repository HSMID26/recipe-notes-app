function About() {
  return (
    <div className="container">
      <div className="card">
        <h1>📖 About</h1>
        <p>
          Recipe Notes App adalah aplikasi berbasis React untuk mencatat dan
          mengelola resep masakan secara sederhana.
        </p>

        <p>
          Aplikasi ini dibuat sebagai bagian dari tugas Frontend Development
          dengan implementasi React Router dan state management.
        </p>

        <ul>
          <li>Tambah resep</li>
          <li>Melihat daftar resep</li>
          <li>Detail resep (dynamic route)</li>
          <li>Menghapus resep</li>
        </ul>
      </div>
    </div>
  );
}

export default About;