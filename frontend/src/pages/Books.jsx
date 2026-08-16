import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

function Books() {

const [books, setBooks] = useState([]);
const [title, setTitle] = useState("");
const [author, setAuthor] = useState("");
const [category, setCategory] = useState("");
const [stock, setStock] = useState("");
const [editingId, setEditingId] = useState(null);
``

  const fetchBooks = async () => {

    try {

      const token = localStorage.getItem("token");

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

const saveBook = async () => {

  try {

    const token = localStorage.getItem("token");

    if (editingId) {

      await api.put(
        `/books/${editingId}`,
        {
          title,
          author,
          category,
          stock
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

    } else {

      await api.post(
        "/books",
        {
          title,
          author,
          category,
          stock
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

    }

    setEditingId(null);

    setTitle("");
    setAuthor("");
    setCategory("");
    setStock("");

    fetchBooks();

  } catch (error) {

    console.log(error);

  }

};

const editBook = (book) => {

  setEditingId(book._id);

  setTitle(book.title);

  setAuthor(book.author);

  setCategory(book.category);

  setStock(book.stock);

};

const deleteBook = async (id) => {

  try {

    const token = localStorage.getItem("token");

    await api.delete(
      `/books/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchBooks();

  } catch (error) {

    console.log(error);

  }

};

  useEffect(() => {

    fetchBooks();

  }, []);

  return (
    <div>
    <Navbar />
    <div className="container mt-4">
    <h2>Tambah Buku</h2>

    <div className="card mb-4">

    <div className="card-body">

      <input className="form-control mb-2"
        placeholder="Masukkan Judul Buku"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input className="form-control mb-2"
        placeholder="Masukkan Nama Penulis"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

     <select
        className="form-control mb-2"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Pilih Kategori Buku</option>
        <option value="Novel">Novel</option>
        <option value="Sejarah">Sejarah</option>
        <option value="Keuangan">Keuangan</option>
        <option value="Psikologi">Psikologi</option>
        <option value="Pengembangan Diri">Pengembangan Diri</option>
      </select>

      <input className="form-control mb-2"
        placeholder="Masukkan Stok Buku"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <button className="btn btn-success" onClick={saveBook}>

        {editingId
          ? "Update Buku"
          : "Tambah Buku"}

      </button>

      </div>
      </div>

      <h1>Daftar Buku</h1>

        <table className="table table-bordered">

                <thead>

                  <tr>
                    <th style={{ textAlign: 'center' }}>Judul</th>
                    <th style={{ textAlign: 'center' }}>Penulis</th>
                    <th style={{ textAlign: 'center' }}>Kategori</th>
                    <th style={{ textAlign: 'center' }}>Stok</th>
                    <th style={{ textAlign: 'center' }}>Aksi</th>
                  </tr>

                </thead>

                <tbody>

                {books.map((book) => (

                      <tr key={book._id}>

                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.category}</td>
                        <td>{book.stock}</td>

                        <td style={{ textAlign: 'center' }}>

                          <button className="btn btn-warning"
                            onClick={() => editBook(book)}
                          > <FaEdit className="me-1" />
                            Edit
                          </button>

                          <button className="btn btn-danger"
                            onClick={() => deleteBook(book._id)}
                          > <FaTrash className="me-1" />
                            Hapus
                          </button>

                        </td>

                      </tr>

                    ))}

                </tbody>

                </table>

    </div>
    </div>
  );

}

export default Books;
