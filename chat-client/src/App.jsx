import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import AuthForm from "./components/AuthForm";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [user, setUser] = useState(null); // 👈 сохраняем nickname и другие данные

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<AuthForm onAuth={(res) => setUser(res)} />}
        />
        <Route
          path="/chat"
          element={
            user ? (
              <ChatWindow nickname={user.nickname} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
