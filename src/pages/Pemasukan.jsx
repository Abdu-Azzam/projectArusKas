import { useEffect, useState } from "react";
import "../styles/Pemasukan.css";
import "../styles/Tambahmenu.css";

function Pemasukan() {
  const [daftarMakanan, setDaftarMakanan] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [namaBaru, setNamaBaru] = useState("");
  const [hargaBaru, setHargaBaru] = useState("");

  const [makanan, setMakanan] = useState("");
  const [harga, setHarga] = useState(0);
  const [jumlah, setJumlah] = useState(1);

  const [loadingSimpan, setLoadingSimpan] = useState(false);

  const [tanggal, setTanggal] = useState(
  new Date().toISOString().split("T")[0]
);

  const loadMenu = () => {
    fetch("http://localhost/arus-kas-api/get_menu.php")
      .then((res) => res.json())
      .then((data) => setDaftarMakanan(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const handleMakanan = (e) => {
    const selected = daftarMakanan.find(
      (item) => item.nama === e.target.value
    );

    if (selected) {
      setMakanan(selected.nama);
      setHarga(Number(selected.harga));
    }
  };

  const simpanData = async () => {
  if (!makanan) {
    alert("Pilih makanan terlebih dahulu");
    return;
  }

  setLoadingSimpan(true);

  const data = {
  tanggal: tanggal,
  nama: makanan,
  harga: harga,
  jumlah: jumlah,
  total: harga * jumlah,
};

  try {
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    const response = await fetch(
      "http://localhost/arus-kas-api/tambah_pemasukan.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const result = await response.json();

    alert(result.message);

    if (result.status) {
      setMakanan("");
      setHarga(0);
      setJumlah(1);
    }
  } catch (error) {
    console.error(error);
    alert("Gagal menyimpan pemasukan");
  } finally {
    setLoadingSimpan(false);
  }
};

 const tambahMenu = async () => {
  if (!namaBaru.trim()) {
    alert("Nama menu wajib diisi");
    return;
  }

  if (!hargaBaru || Number(hargaBaru) <= 0) {
    alert("Harga wajib diisi");
    return;
  }

  const response = await fetch(
    "http://localhost/arus-kas-api/tambah_menu.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nama: namaBaru,
        harga: parseInt(hargaBaru),
      }),
    }
  );

  const result = await response.json();

  alert(result.message);

  if (result.status) {
    setNamaBaru("");
    setHargaBaru("");
    loadMenu();
  }
};

  const hapusMenu = async (id) => {
    if (!window.confirm("Yakin ingin menghapus menu ini?")) {
      return;
    }

    try {
      await fetch(
        `http://localhost/arus-kas-api/hapus_menu.php?id=${id}`
      );

      loadMenu();
    } catch (error) {
      console.error(error);
    }
  };

 

  return (
    <div className="container">
      <h1>Tambah Pemasukan</h1>

      <div className="top-action">
        <button
          className="kelola-menu-btn"
          onClick={() => setShowModal(true)}
        >
        Kelola Menu
        </button>
      </div>

      <div className="form-group">
        <label>Pancong</label>

        <select
          value={makanan}
          onChange={handleMakanan}
        >
          <option value="">
            Pilih Pancong
          </option>

          {daftarMakanan.map((item) => (
            <option
              key={item.id}
              value={item.nama}
            >
              {item.nama}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
  <label>Tanggal Transaksi</label>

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
          type="text"
          value={`Rp ${harga.toLocaleString("id-ID")}`}
          readOnly
        />
      </div>

      <div className="form-group">
        <label>Jumlah</label>

        <input
          type="number"
          min="1"
          value={jumlah}
          onChange={(e) =>
            setJumlah(Number(e.target.value))
          }
        />
      </div>

      <div className="form-group">
        <label>Total</label>

        <input
          type="text"
          value={`Rp ${(harga * jumlah).toLocaleString("id-ID")}`}
          readOnly
        />
      </div>

      <button
  className="save-btn"
  onClick={simpanData}
  disabled={loadingSimpan}
>
  {loadingSimpan
    ? "⏳ Menyimpan..."
    : "Simpan Pemasukan"}
</button>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Kelola Menu</h2>

            <div className="menu-list">
              {daftarMakanan.map((item) => (
                <div
                  className="menu-row"
                  key={item.id}
                >
                  <span>
                    {item.nama} - Rp{" "}
                    {Number(item.harga).toLocaleString(
                      "id-ID"
                    )}
                  </span>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      hapusMenu(item.id)
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>

            <input
              placeholder="Nama Menu"
              value={namaBaru}
              onChange={(e) =>
                setNamaBaru(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Harga"
              value={hargaBaru}
              onChange={(e) =>
                setHargaBaru(e.target.value)
              }
            />

            <button
              className="add-menu-btn"
              onClick={tambahMenu}
            >
              Tambah Menu
            </button>

            <button
              className="close-btn"
              onClick={() =>
                setShowModal(false)
              }
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pemasukan;