export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ textAlign: "center", padding: "1rem", background: "#666666" }}>
      © {currentYear} MTG. Все права защищены.
    </footer>
  );
}
