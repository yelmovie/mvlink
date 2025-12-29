'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer-text">
        MovieSSam © {currentYear}
      </p>
    </footer>
  );
}





