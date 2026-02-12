import { Routes, Route } from "react-router-dom";
import Layout from "../Layout/Layout";

// pages
import RegisterPage from "../pages/RegisterPage";

export default function AppRouter() {
  return (
    <Routes>
      {/* Все страницы с общим layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<div>Главная</div>} />
        <Route path="/catalog" element={<div>Каталог</div>} />
        <Route path="/cart" element={<div>Корзина</div>} />
        <Route path="/profile" element={<div>Личный кабинет</div>} />
      </Route>

      {/* Страницы без header/footer */}
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}
