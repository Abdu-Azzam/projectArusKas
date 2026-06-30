import { useEffect, useState } from "react";
import "../styles/Riwayat.css";

function Riwayat() {
  const [data, setData] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  const [tanggalAwal, setTanggalAwal] = useState("");
  const [tanggalAkhir, setTanggalAkhir] = useState("");

  const loadData = () => {
    fetch("http://localhost/arus-kas-api/riwayat.php")
      .then(res => res.json())
      .then(result => setData(result.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

 const handleDelete = (id, type) => {
  if (!window.confirm("Yakin ingin menghapus data? (Data yang sudah dihapus akan hilang permanen)")) {
    return;
  }

  setDeletingId(id);

  setTimeout(() => {
    fetch(`http://localhost/arus-kas-api/hapus.php?id=${id}&type=${type}`)
      .then(res => res.json())
      .then(() => {
        loadData();
        setDeletingId(null);
      })
      .catch(err => {
        console.log(err);
        setDeletingId(null);
      });
  }, 1500);
};

  // 🔥 GROUP BY TANGGAL
  const filteredData = data.filter((item) => {
  if (!tanggalAwal && !tanggalAkhir) return true;

  const tanggalItem = new Date(item.tanggal);

  if (
    tanggalAwal &&
    tanggalItem < new Date(tanggalAwal)
  ) {
    return false;
  }

  if (
    tanggalAkhir &&
    tanggalItem > new Date(tanggalAkhir)
  ) {
    return false;
  }

  return true;
});

const groupedData = filteredData.reduce(
  (acc, item) => {
    if (!acc[item.tanggal]) {
      acc[item.tanggal] = [];
    }

    acc[item.tanggal].push(item);

    return acc;
  },
  {}
);

  return (
    <div className="history">
      <h1>Riwayat Keuangan</h1>

      <div className="filter-container">

  <div className="filter-item">
    <label>Dari Tanggal</label>
    <input
      type="date"
      value={tanggalAwal}
      onChange={(e) =>
        setTanggalAwal(e.target.value)
      }
    />
  </div>

  <div className="filter-item">
    <label>Sampai Tanggal</label>
    <input
      type="date"
      value={tanggalAkhir}
      onChange={(e) =>
        setTanggalAkhir(e.target.value)
      }
    />
  </div>

  <button
    className="reset-filter"
    onClick={() => {
      setTanggalAwal("");
      setTanggalAkhir("");
    }}
  >
    Reset
  </button>

</div>

      {Object.keys(groupedData).length === 0 ? (
        <p className="empty">Belum ada data</p>
      ) : (
        Object.keys(groupedData).map((tanggal) => (
          <div key={tanggal} className="date-group">

            {/* HEADER TANGGAL */}
            <h2 className="date-title">{tanggal}</h2>

            {groupedData[tanggal].map((item) => (
              <div key={item.id} className={`history-card ${item.type}`}>

                <div className="info">
                  <h3>{item.nama}</h3>

                  <p className="line">
                    {item.jumlah} x Rp {Number(item.harga).toLocaleString("id-ID")}
                  </p>

                  <p className="line">
                    {item.type === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
                  </p>
                </div>

                <div className="right">
                  <span className="amount">
                    {item.type === "pemasukan" ? "+" : "-"} Rp{" "}
                    {Number(item.total).toLocaleString("id-ID")}
                  </span>

                  <button
                    onClick={() => handleDelete(item.id, item.type)}
                    disabled={deletingId === item.id}
                  >
                    {deletingId === item.id ? "⏳ Deleting..." : "Delete"}
                  </button>
                </div>

              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Riwayat;