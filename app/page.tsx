'use client';

import { useState, useEffect } from 'react';

const slides = [
  {
    title: 'LDAP – Lightweight Directory Access Protocol',
    content: (
      <div style={{ textAlign: 'center', padding: '100px 50px' }}>
        <h1 style={{ fontSize: '72px', marginBottom: '80px', color: '#1a1a1a' }}>
          LDAP
        </h1>
        <h2 style={{ fontSize: '48px', marginBottom: '100px', color: '#333' }}>
          Lightweight Directory Access Protocol
        </h2>
        <p style={{ fontSize: '32px', color: '#666' }}>
          Präsentiert von [Ihre Namen]
        </p>
      </div>
    ),
  },
  {
    title: 'Was ist LDAP?',
    content: (
      <div style={{ padding: '80px' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '80px', color: '#1a1a1a', borderBottom: '4px solid #0066cc', paddingBottom: '20px' }}>
          Was ist LDAP?
        </h1>
        <div style={{ fontSize: '36px', lineHeight: '1.8', color: '#333' }}>
          <div style={{ marginBottom: '50px', display: 'flex', alignItems: 'start' }}>
            <span style={{ color: '#0066cc', marginRight: '20px', fontSize: '48px' }}>•</span>
            <p>Protokoll zur <strong>Abfrage und Verwaltung</strong> von Verzeichnisdiensten</p>
          </div>
          <div style={{ marginBottom: '50px', display: 'flex', alignItems: 'start' }}>
            <span style={{ color: '#0066cc', marginRight: '20px', fontSize: '48px' }}>•</span>
            <p>Typische Einsatzsysteme: <strong>OpenLDAP</strong>, <strong>Active Directory</strong></p>
          </div>
          <div style={{ display: 'flex', alignItems: 'start' }}>
            <span style={{ color: '#0066cc', marginRight: '20px', fontSize: '48px' }}>•</span>
            <p><strong>Hierarchische Struktur</strong> wie ein Verzeichnisbaum</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Warum LDAP?',
    content: (
      <div style={{ padding: '80px' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '80px', color: '#1a1a1a', borderBottom: '4px solid #0066cc', paddingBottom: '20px' }}>
          Warum LDAP?
        </h1>
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '44px', marginBottom: '40px', color: '#0066cc' }}>Schutzziele</h2>
          <div style={{ fontSize: '32px', lineHeight: '1.8', color: '#333', marginLeft: '40px' }}>
            <p style={{ marginBottom: '30px' }}><strong>• Verfügbarkeit:</strong> Zentrale Nutzerverwaltung für viele Systeme</p>
            <p style={{ marginBottom: '30px' }}><strong>• Integrität:</strong> Konsistente Daten, definierte Struktur</p>
            <p style={{ marginBottom: '30px' }}><strong>• Vertraulichkeit:</strong> Zugriffskontrollen, Verschlüsselung via LDAPS/TLS</p>
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: '44px', marginBottom: '40px', color: '#0066cc' }}>Notwendigkeit</h2>
          <div style={{ fontSize: '32px', lineHeight: '1.8', color: '#333', marginLeft: '40px' }}>
            <p style={{ marginBottom: '30px' }}>• Unternehmensweite Benutzerverwaltung</p>
            <p>• Skalierbare zentrale Authentifizierung</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'LDAP-Struktur',
    content: (
      <div style={{ padding: '60px' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '60px', color: '#1a1a1a', borderBottom: '4px solid #0066cc', paddingBottom: '20px' }}>
          LDAP-Struktur grafisch dargestellt
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '700px' }}>
          <svg width="1200" height="600" viewBox="0 0 1200 600">
            {/* Root */}
            <g>
              <rect x="500" y="20" width="200" height="60" fill="#0066cc" stroke="#004499" strokeWidth="2" rx="5"/>
              <text x="600" y="55" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">Root (dc=schule,dc=de)</text>
            </g>

            {/* Lines from Root */}
            <line x1="600" y1="80" x2="250" y2="150" stroke="#666" strokeWidth="3"/>
            <line x1="600" y1="80" x2="600" y2="150" stroke="#666" strokeWidth="3"/>
            <line x1="600" y1="80" x2="950" y2="150" stroke="#666" strokeWidth="3"/>

            {/* OUs */}
            <g>
              <rect x="50" y="150" width="200" height="60" fill="#0099ff" stroke="#0066cc" strokeWidth="2" rx="5"/>
              <text x="150" y="185" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">OU: Users</text>
            </g>
            <g>
              <rect x="500" y="150" width="200" height="60" fill="#0099ff" stroke="#0066cc" strokeWidth="2" rx="5"/>
              <text x="600" y="185" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">OU: Groups</text>
            </g>
            <g>
              <rect x="850" y="150" width="200" height="60" fill="#0099ff" stroke="#0066cc" strokeWidth="2" rx="5"/>
              <text x="950" y="185" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">OU: Devices</text>
            </g>

            {/* Lines from Users OU */}
            <line x1="150" y1="210" x2="100" y2="280" stroke="#666" strokeWidth="2"/>
            <line x1="150" y1="210" x2="200" y2="280" stroke="#666" strokeWidth="2"/>

            {/* User Objects */}
            <g>
              <rect x="20" y="280" width="160" height="50" fill="#66ccff" stroke="#0099ff" strokeWidth="2" rx="5"/>
              <text x="100" y="310" textAnchor="middle" fill="#333" fontSize="18" fontWeight="bold">cn=Max Muster</text>
            </g>
            <g>
              <rect x="200" y="280" width="160" height="50" fill="#66ccff" stroke="#0099ff" strokeWidth="2" rx="5"/>
              <text x="280" y="310" textAnchor="middle" fill="#333" fontSize="18" fontWeight="bold">cn=Anna Schmidt</text>
            </g>

            {/* Lines from Groups OU */}
            <line x1="600" y1="210" x2="550" y2="280" stroke="#666" strokeWidth="2"/>
            <line x1="600" y1="210" x2="650" y2="280" stroke="#666" strokeWidth="2"/>

            {/* Group Objects */}
            <g>
              <rect x="470" y="280" width="160" height="50" fill="#66ccff" stroke="#0099ff" strokeWidth="2" rx="5"/>
              <text x="550" y="310" textAnchor="middle" fill="#333" fontSize="18" fontWeight="bold">cn=Admins</text>
            </g>
            <g>
              <rect x="650" y="280" width="160" height="50" fill="#66ccff" stroke="#0099ff" strokeWidth="2" rx="5"/>
              <text x="730" y="310" textAnchor="middle" fill="#333" fontSize="18" fontWeight="bold">cn=Users</text>
            </g>

            {/* Lines from Devices OU */}
            <line x1="950" y1="210" x2="900" y2="280" stroke="#666" strokeWidth="2"/>
            <line x1="950" y1="210" x2="1000" y2="280" stroke="#666" strokeWidth="2"/>

            {/* Device Objects */}
            <g>
              <rect x="820" y="280" width="160" height="50" fill="#66ccff" stroke="#0099ff" strokeWidth="2" rx="5"/>
              <text x="900" y="310" textAnchor="middle" fill="#333" fontSize="18" fontWeight="bold">cn=Laptop01</text>
            </g>
            <g>
              <rect x="1000" y="280" width="160" height="50" fill="#66ccff" stroke="#0099ff" strokeWidth="2" rx="5"/>
              <text x="1080" y="310" textAnchor="middle" fill="#333" fontSize="18" fontWeight="bold">cn=Printer01</text>
            </g>

            {/* Example Path */}
            <g>
              <rect x="20" y="380" width="360" height="80" fill="#fff4e6" stroke="#ff9900" strokeWidth="3" rx="5"/>
              <text x="200" y="410" textAnchor="middle" fill="#333" fontSize="16" fontWeight="bold">Beispiel-Pfad:</text>
              <text x="200" y="440" textAnchor="middle" fill="#ff6600" fontSize="18" fontWeight="bold">cn=Max Muster, ou=users, dc=schule, dc=de</text>
            </g>
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: 'Wie funktioniert LDAP? (1/2)',
    content: (
      <div style={{ padding: '80px' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '80px', color: '#1a1a1a', borderBottom: '4px solid #0066cc', paddingBottom: '20px' }}>
          Wie funktioniert LDAP? (1/2)
        </h1>
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '44px', marginBottom: '40px', color: '#0066cc' }}>Client/Server-Modell</h2>
          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '10px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '80px', marginBottom: '20px' }}>💻</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold' }}>LDAP Client</div>
            </div>
            <div style={{ fontSize: '48px', color: '#0066cc' }}>⟷</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '80px', marginBottom: '20px' }}>🖥️</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold' }}>LDAP Server</div>
            </div>
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: '44px', marginBottom: '40px', color: '#0066cc' }}>Wichtige Operationen</h2>
          <div style={{ fontSize: '32px', lineHeight: '1.8', color: '#333', marginLeft: '40px' }}>
            <p style={{ marginBottom: '30px' }}><strong style={{ color: '#0066cc' }}>Bind:</strong> Authentifizierung am LDAP-Server</p>
            <p style={{ marginBottom: '30px' }}><strong style={{ color: '#0066cc' }}>Search:</strong> Abfrage von Einträgen im Verzeichnis</p>
            <p><strong style={{ color: '#0066cc' }}>Compare:</strong> Vergleich von Attributwerten</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Wie funktioniert LDAP? (2/2)',
    content: (
      <div style={{ padding: '80px' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '80px', color: '#1a1a1a', borderBottom: '4px solid #0066cc', paddingBottom: '20px' }}>
          Wie funktioniert LDAP? (2/2)
        </h1>
        <div>
          <h2 style={{ fontSize: '44px', marginBottom: '40px', color: '#0066cc' }}>Weitere Operationen</h2>
          <div style={{ fontSize: '32px', lineHeight: '1.8', color: '#333', marginLeft: '40px' }}>
            <p style={{ marginBottom: '30px' }}><strong style={{ color: '#0066cc' }}>Add:</strong> Hinzufügen neuer Einträge</p>
            <p style={{ marginBottom: '30px' }}><strong style={{ color: '#0066cc' }}>Modify:</strong> Ändern bestehender Einträge</p>
            <p style={{ marginBottom: '30px' }}><strong style={{ color: '#0066cc' }}>Delete:</strong> Löschen von Einträgen</p>
            <p><strong style={{ color: '#0066cc' }}>Unbind:</strong> Trennen der Verbindung</p>
          </div>
        </div>
        <div style={{ marginTop: '80px', padding: '40px', backgroundColor: '#e6f3ff', borderRadius: '10px', borderLeft: '6px solid #0066cc' }}>
          <p style={{ fontSize: '28px', color: '#333', margin: 0 }}>
            <strong>Hinweis:</strong> Alle Operationen laufen über das TCP/IP-Protokoll, standardmäßig auf Port 389 (LDAP) oder Port 636 (LDAPS mit SSL/TLS)
          </p>
        </div>
      </div>
    ),
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1);
      } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Main slide content */}
      <div style={{
        flex: 1,
        overflow: 'hidden',
        position: 'relative'
      }}>
        {slides[currentSlide].content}
      </div>

      {/* Navigation bar */}
      <div style={{
        height: '80px',
        backgroundColor: '#f0f0f0',
        borderTop: '2px solid #ccc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px'
      }}>
        <button
          onClick={() => currentSlide > 0 && setCurrentSlide(currentSlide - 1)}
          disabled={currentSlide === 0}
          style={{
            padding: '15px 30px',
            fontSize: '20px',
            backgroundColor: currentSlide === 0 ? '#ccc' : '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: currentSlide === 0 ? 'not-allowed' : 'pointer',
            fontWeight: 'bold'
          }}
        >
          ← Zurück
        </button>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: currentSlide === index ? '3px solid #0066cc' : '2px solid #999',
                backgroundColor: currentSlide === index ? '#0066cc' : 'white',
                color: currentSlide === index ? 'white' : '#333',
                cursor: 'pointer',
                fontSize: '20px',
                fontWeight: 'bold'
              }}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          onClick={() => currentSlide < slides.length - 1 && setCurrentSlide(currentSlide + 1)}
          disabled={currentSlide === slides.length - 1}
          style={{
            padding: '15px 30px',
            fontSize: '20px',
            backgroundColor: currentSlide === slides.length - 1 ? '#ccc' : '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: currentSlide === slides.length - 1 ? 'not-allowed' : 'pointer',
            fontWeight: 'bold'
          }}
        >
          Weiter →
        </button>
      </div>

      {/* Slide counter */}
      <div style={{
        position: 'absolute',
        bottom: '100px',
        right: '40px',
        fontSize: '24px',
        color: '#666',
        fontWeight: 'bold'
      }}>
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
}
