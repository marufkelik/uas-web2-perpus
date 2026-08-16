import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {

  const [summary, setSummary] = useState({});
  const [chartData, setChartData] = useState([]);

  useEffect(() => {

    const getData = async () => {

      try {

        const token = localStorage.getItem("token");

        const summaryRes = await api.get(
          "/dashboard/summary",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setSummary(summaryRes.data);

        const categoryRes = await api.get(
          "/dashboard/categories",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        console.log(categoryRes.data);

setChartData(categoryRes.data);

      } catch (error) {

        console.log(error);

      }

    };

    getData();

  }, []);

  const categoryChartData = {
    labels: chartData.map(item => item._id),

    datasets: [
      {
        label: "Jumlah Buku",

        data: chartData.map(item => item.total),

        backgroundColor: [
          "#0d6efd",
          "#198754",
          "#ffc107",
          "#dc3545",
          "#6f42c1",
          "#20c997"
        ]
      }
    ]
  };

  return (
    <div>

      <Navbar />

      <div className="container mt-4">

        <h1 className="mb-4">
          Dashboard Perpustakaan
        </h1>

        <div className="row">

          <div className="col-md-3 mb-3">

            <div className="card text-white bg-primary">

              <div className="card-body">

                <h5>Total Buku</h5>

                <h1>{summary.totalBooks}</h1>

              </div>

            </div>

          </div>

          <div className="col-md-3 mb-3">

            <div className="card text-white bg-warning">

              <div className="card-body">

                <h5>Total Peminjaman</h5>

                <h1>{summary.totalLoans}</h1>

              </div>

            </div>

          </div>

          <div className="col-md-3 mb-3">

            <div className="card text-white bg-danger">

              <div className="card-body">

                <h5>Buku Dipinjam</h5>

                <h1>{summary.borrowedBooks}</h1>

              </div>

            </div>

          </div>

          <div className="col-md-3 mb-3">

            <div className="card text-white bg-success">

              <div className="card-body">

                <h5>Buku Dikembalikan</h5>

                <h1>{summary.returnedBooks}</h1>

              </div>

            </div>

          </div>

        </div>

        <div className="card mt-4">

          <div className="card-body">

            <h4>Jumlah Buku per Kategori</h4>

            <Bar data={categoryChartData} />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;