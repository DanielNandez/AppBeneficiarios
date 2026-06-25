import Link from 'next/link';

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f7fa',
      fontFamily: 'Arial, sans-serif',
      padding: '40px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', color: '#0070f3', marginBottom: '8px' }}>
            App Beneficiarios
          </h1>
          <p style={{ color: '#666', fontSize: '16px' }}>
            Sistema de gestión de beneficiarios
          </p>
        </div>

        <h2 style={{ color: '#333', marginBottom: '15px', borderLeft: '4px solid #0070f3', paddingLeft: '10px' }}>
          Gestión CRUD
        </h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '40px' }}>
          <Link href="/localidades" style={cardStyle('#0070f3')}>
            <div style={iconStyle}>📍</div>
            <strong>Localidades</strong>
            <p style={descStyle}>Crear, editar y eliminar localidades</p>
          </Link>
          <Link href="/sexo" style={cardStyle('#7928ca')}>
            <div style={iconStyle}>👤</div>
            <strong>Sexo</strong>
            <p style={descStyle}>Crear, editar y eliminar sexo</p>
          </Link>
          <Link href="/edad" style={cardStyle('#ff4d4f')}>
            <div style={iconStyle}>🎂</div>
            <strong>Edad</strong>
            <p style={descStyle}>Crear, editar y eliminar edad</p>
          </Link>
        </div>

        <h2 style={{ color: '#333', marginBottom: '15px', borderLeft: '4px solid #00b894', paddingLeft: '10px' }}>
          Consultas
        </h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link href="/convocatoria" style={cardStyle('#00b894')}>
            <div style={iconStyle}>📋</div>
            <strong>Convocatoria</strong>
            <p style={descStyle}>Consultar convocatorias</p>
          </Link>
          <Link href="/institucion" style={cardStyle('#f39c12')}>
            <div style={iconStyle}>🏫</div>
            <strong>Institución</strong>
            <p style={descStyle}>Consultar instituciones</p>
          </Link>
          <Link href="/sisben" style={cardStyle('#e17055')}>
            <div style={iconStyle}>📊</div>
            <strong>Sisben</strong>
            <p style={descStyle}>Consultar sisben</p>
          </Link>
        </div>

      </div>
    </div>
  );
}

const cardStyle = (color) => ({
  display: 'block',
  padding: '25px 20px',
  border: `2px solid ${color}`,
  borderRadius: '12px',
  textDecoration: 'none',
  color: '#000',
  width: '180px',
  backgroundColor: 'white',
  boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
  transition: 'transform 0.2s',
  textAlign: 'center'
});

const iconStyle = {
  fontSize: '32px',
  marginBottom: '10px'
};

const descStyle = {
  color: '#666',
  fontSize: '13px',
  marginTop: '6px'
};