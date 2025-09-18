import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 добавь это
import api from "../services/api";
import "./AuthForm.scss";

export default function AuthForm({ onAuth = () => {} }) {
  const [isLogin, setIsLogin] = useState(true);
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // 👈 инициализируй навигатор

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      let res;
      if (isLogin) {
        res = await api.login(nickname, password);
      } else {
        await api.register(nickname, password);
        res = await api.login(nickname, password);
      }

      onAuth(res); // можно оставить, если используешь в родителе
      navigate("/chat"); // 👈 перенаправление после успешного входа
    } catch (err) {
      setError(err?.message || "Ошибка авторизации");
    }
  };

  return (
    <div className="auth-form">
      <div className="chat-header">
        <h1>Chat name</h1>
      </div>

      <div className="form-wrapper">
        <form className="form-body" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Login"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
          <p onClick={() => setIsLogin(!isLogin)} className="switch">
            {isLogin ? "No account? Register" : "Already registered? Login"}
          </p>
        </form>
      </div>
    </div>
  );
}
