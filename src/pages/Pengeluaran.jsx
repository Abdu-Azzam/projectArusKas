import { useState } from "react";
import "../styles/Pengeluaran.css";

function Pengeluaran() {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState(0);
  const [jumlah, setJumlah] = useState(1);

  const [loadingSimpan, setLoadingSimpan] = useState(false);

  const [tanggal, setTanggal] = useState(
  new Date().toISOString().split("T")[0]
);

  const simpanData = async () => {
  if (!nama) {
    alert("Isi nama bahan");
    return;
  }

  setLoadingSimpan(true);

 const data = {
  tanggal,
  nama,
  harga: Number(harga),
  jumlah: Number(jumlah),
  total: Number(harga) * Number(jumlah),
};

  try {
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    const res = await fetch(
      "http://localhost/arus-kas-api/tambah_pengeluaran.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const result = await res.json();

    alert(result.message);
setNama("");
setHarga(0);
setJumlah(1);
setTanggal(
  new Date()
    .toISOString()
    .split("T")[0]
);

  } catch (err) {
    alert("Gagal konek server");
  } finally {
    setLoadingSimpan(false);
  }
};
  return (
    <div className="container">
      <h1>Tambah Pengeluaran</h1>

      <div className="form-group">
        <label>Nama Bahan</label>
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Contoh: Terigu"
        />
      </div>

      <div className="form-group">
  <label>Tanggal</label>

  <input
    type="date"
    value={tanggal}
    onChange={(e) =>
      setTanggal(e.target.value)
    }
  />
</div>

      <div className="form-group">
        <label>Harga</label>
        <input
          type="number"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Jumlah</label>
        <input
          type="number"
          value={jumlah}
          min="1"
          onChange={(e) => setJumlah(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Total</label>
        <input value={harga * jumlah} readOnly />
      </div>

      <button
  onClick={simpanData}
  disabled={loadingSimpan}
>
  {loadingSimpan
    ? "⏳ Menyimpan..."
    : "Simpan Pengeluaran"}
</button>
    </div>
  );
}

export default Pengeluaran;