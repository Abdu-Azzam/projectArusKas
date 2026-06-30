import { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

function Dashboard() {
  const [data, setData] = useState({
    pemasukan: 0,
    pengeluaran: 0,
    saldo: 0,
    grafik: [],
  });

  const [tanggalAwal, setTanggalAwal] = useState("");
  const [tanggalAkhir, setTanggalAkhir] = useState("");

  const loadDashboard = () => {
    let url = "http://localhost/arus-kas-api/dashboard.php";

    if (tanggalAwal && tanggalAkhir) {
      url += `?awal=${tanggalAwal}&akhir=${tanggalAkhir}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="dashboard">

      <h1>Dashboard Keuangan</h1>

      {/* CARD SUMMARY */}
      <div className="cards">
        <div className="card pemasukan">
          <h3>Pemasukan</h3>
          <h2>Rp {Number(data.pemasukan).toLocaleString("id-ID")}</h2>
        </div>

        <div className="card pengeluaran">
          <h3>Pengeluaran</h3>
          <h2>Rp {Number(data.pengeluaran).toLocaleString("id-ID")}</h2>
        </div>

        <div className="card keuntungan">
          <h3>Saldo</h3>
          <h2>Rp {Number(data.saldo).toLocaleString("id-ID")}</h2>
        </div>
      </div>

      {/* LEFT FILTER + RIGHT CHART */}
      <div className="dashboard-layout">

        {/* FILTER */}
        <div className="left-panel">
          <div className="filter-card">
            <h4 className="filter-title">Filter Tanggal</h4>

            <div className="filter-row">
              <div className="filter-item">
                <label>Dari</label>
                <input
                  type="date"
                  value={tanggalAwal}
                  onChange={(e) => setTanggalAwal(e.target.value)}
                />
              </div>

              <div className="filter-item">
                <label>Sampai</label>
                <input
                  type="date"
                  value={tanggalAkhir}
                  onChange={(e) => setTanggalAkhir(e.target.value)}
                />
              </div>

              <button onClick={loadDashboard}>
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* CHART */}
        <div className="right-panel">
          <div className="chart-container">
            <h3>Perbandingan Pemasukan & Pengeluaran</h3>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart
  data={data.grafik}
  margin={{ top: 20, right: 30, left: 60, bottom: 5 }}
>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tanggal" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="pemasukan"
                  stroke="#16a34a"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="pengeluaran"
                  stroke="#dc2626"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;