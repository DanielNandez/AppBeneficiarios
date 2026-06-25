import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <nav style={{
          display: 'flex',
          gap: '10px',
          padding: '15px 20px',
          backgroundColor: '#0070f3',
          flexWrap: 'wrap'
        }}>
          <Link href="/" style={linkStyle}>🏠 Inicio</Link>
          <Link href="/localidades" style={linkStyle}>Localidades</Link>
          <Link href="/sexo" style={linkStyle}>Sexo</Link>
          <Link href="/edad" style={linkStyle}>Edad</Link>
          <Link href="/convocatoria" style={linkStyle}>Convocatoria</Link>
          <Link href="/institucion" style={linkStyle}>Institución</Link>
          <Link href="/sisben" style={linkStyle}>Sisben</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '6px 12px',
  backgroundColor: 'rgba(255,255,255,0.2)',
  borderRadius: '4px',
  fontFamily: 'Arial, sans-serif',
  fontSize: '14px'
};