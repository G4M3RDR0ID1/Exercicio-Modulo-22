import Link from "next/link";
import "@/styles/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link> | <Link href="/destinos">Destinos</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Portal de Viagens</footer>
      </body>
    </html>
  );
}
