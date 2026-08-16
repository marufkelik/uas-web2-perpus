import { useState } from "react";
import api from "../services/api";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const res = await api.post(
        "/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Login berhasil!!!");

    } catch(err){

   console.log(err);

   console.log(err.response);

   alert(
      JSON.stringify(
         err.response?.data
      )
   );

}
``

  };

  return (
    <div>
      <h2>Login App Perpustakaan</h2>

      <input
        placeholder="Masukkan Email Anda"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Masukkan Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;