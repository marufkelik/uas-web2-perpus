import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Loans() {

  const [loans, setLoans] = useState([]);
  const [books, setBooks] = useState([]);

  const [borrowerName, setBorrowerName] = useState("");
  const [bookId, setBookId] = useState("");

  const token = localStorage.getItem("token");

  const fetchLoans = async () => {

    try {

      const res = await api.get(
        "/loans",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setLoans(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const fetchBooks = async () => {

    try {

      const res = await api.get(
        "/books",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBooks(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const createLoan = async () => {

    try {

      await api.post(
        "/loans",
        {
          borrowerName,
          bookId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBorrowerName("");
      setBookId("");

      fetchLoans();

    } catch (error) {

      console.log(error);

    }

  };

  const returnBook = async (id) => {

    try {

      await api.put(
        `/loans/${id}/return`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchLoans();

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchLoans();
    fetchBooks();

  }, []);

  return (

    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="mb-4">
          Manajemen Peminjaman Buku
        </h2>

        <div className="card mb-4">

          <div className="card-body">

            <h5>Tambah Peminjaman</h5>

            <input
              className="form-control mb-2"
              placeholder="Nama Peminjam"
              value={borrowerName}
              onChange={(e) =>
                setBorrowerName(e.target.value)
              }
            />

            <select
              className="form-select mb-3"
              value={bookId}
              onChange={(e) =>
                setBookId(e.target.value)
              }
            >

              <option value="">
                Pilih Buku
              </option>

              {books.map((book) => (

                <option
                  key={book._id}
                  value={book._id}
                >

                  {book.title}

                </option>

              ))}

            </select>

            <button
              className="btn btn-primary"
              onClick={createLoan}
            >
              Simpan Peminjaman
            </button>

          </div>

        </div>

        <table className="table table-bordered table-striped">

          <thead>

            <tr>

              <th>No</th>
              <th>Nama Peminjam</th>
              <th>Buku</th>
              <th>Status</th>
              <th>Tanggal Pinjam</th>
              <th>Aksi</th>

            </tr>

          </thead>

          <tbody>

            {loans.map((loan, index) => (

              <tr key={loan._id}>

                <td>{index + 1}</td>

                <td>
                  {loan.borrowerName}
                </td>

                <td>
                  {loan.bookId?.title}
                </td>

                <td>
                  {loan.status}
                </td>

                <td>
                  {new Date(
                    loan.loanDate
                  ).toLocaleDateString()}
                </td>

                <td>

                  {loan.status === "Dipinjam" && (

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() =>
                        returnBook(loan._id)
                      }
                    >

                      Kembalikan

                    </button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </>

  );

}

export default Loans;