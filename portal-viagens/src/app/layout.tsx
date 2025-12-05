import Link from "next/link";
import "@/styles/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="layout">
          <header className="header">
            <div className="header-inner">
              <Link href="/" className="logo">Portal de Viagens</Link>
              <nav className="nav">
                <Link href="/">Home</Link>
                <Link href="/destinos">Destinos</Link>
              </nav>
            </div>
          </header>

          <main className="main-content">{children}</main>

          <footer className="footer">
            © 2025 Portal de Viagens
          </footer>
        </div>
      </body>
    </html>
  );
}
