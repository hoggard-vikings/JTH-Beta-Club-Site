// site-shell.jsx — JTH Beta Club, shell + nav + footer + shared data
// Direction B (playful & energetic). Real content sourced from
// hoggardbetaclub.weebly.com.

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'signup', label: 'Event Sign Up' },
  { id: 'volunteers', label: 'Request Volunteers' },
  { id: 'info', label: 'Info' },
  { id: 'betacon', label: 'Beta Con' },
  { id: 'contact', label: 'Contact' },
];

const STATS = [
  { value: 50, prefix: '', suffix: '+', label: 'Organizations served' },
  { value: 3000, prefix: '', suffix: '', label: 'Hours volunteered / yr' },
  { value: 4000, prefix: '$', suffix: '', label: 'Raised for charity / yr' },
];

const PILLARS = [
  { n: '01', t: 'Service', d: 'Demonstrating our motto: Let Us Lead by Serving Others.' },
  { n: '02', t: 'Leadership', d: 'Developing the leaders of tomorrow.' },
  { n: '03', t: 'Character', d: 'Preparing young people for life and empowering them to be successful.' },
  { n: '04', t: 'Achievement', d: 'Recognizing and honoring high academic achievement.' },
];

const ADVISORS = [
  { name: 'Hunter Moody', role: 'Advisor', email: 'hunter.moody@nhcs.net' },
  { name: 'Lori Roy', role: 'Advisor', email: 'lori.roy@nhcs.net' },
  { name: 'Ainsley Kovanda', role: 'Advisor', email: 'ainsley.kovanda@nhcs.net' },
];

const OFFICERS = [
  { name: 'Perry Thompson', title: 'President', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164737/perry_kr79wa.png' },
  { name: 'Greyson Clymer', title: 'Vice-President', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164741/greyson_yxfwwh.png' },
  { name: 'Cassidy Freeman', title: 'Secretary', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164743/cass_yhfwsc.png' },
  { name: 'Meghan Zylich', title: 'Event Coordinator', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164738/meghan_kirrwi.png' },
  { name: 'Laura Beth Jenkins', title: 'Event Coordinator', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164740/laura_bbhzxc.png' },
  { name: 'Liza Bullock', title: 'Event Coordinator', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164868/liza_x2b74m.png' },
  { name: 'Lily Danielsen', title: 'Social Media Coordinator', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164739/lily_ciidbs.png' },
  { name: 'Eve Berger', title: 'Upper-Classmen Representative', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164741/eve_iyqrrz.png' },
  { name: 'Cambell Nay', title: 'Lower-Classmen Representative', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164743/cambell_j6ibdb.png' },
  { name: 'Stella McCorcle', title: 'Community Outreach Coordinator', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164737/stella_vhfxst.png' },
  { name: 'Bodey Thompson', title: 'Community Outreach Coordinator', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164745/bodey_yix3sj.png' },
  { name: 'Cailyn Freeman', title: 'Historian', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164744/cailyn_siodoj.png' },
  { name: "Aubree O'Rourke", title: 'Historian', photo: 'https://res.cloudinary.com/dbc9mudek/image/upload/v1787164746/aubree_wefy4y.png' },
];

const INFO_TILES = [
  {
    id: 'leadership',
    icon: '★',
    title: 'Current Leadership',
    sub: 'Meet your officers, committee chairs, and advisors for 2025-26.',
  },
  {
    id: 'requirements',
    icon: '✓',
    title: 'Member Requirements',
    sub: 'GPA, hours, events, and log deadlines - by grade level.',
  },
  {
    id: 'slides',
    icon: '▶',
    title: 'Meeting Presentations',
    sub: 'Slides from every meeting. Missed one? Catch up here.',
  },
  {
    id: 'applications',
    icon: '↗',
    title: 'Applications',
    sub: 'General membership and officer applications.',
    subItems: ['General Application', 'Officer Application'],
  },
];


// ------- helpers
function PhotoSlot({ ratio = '4 / 3', label = 'photo', style }) {
  return (
    <div
      className="jth-skeleton"
      style={{
        aspectRatio: ratio,
        width: '100%',
        border: '1.5px dashed rgba(4,41,78,.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'rgba(4,41,78,.35)',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        fontSize: 12,
        letterSpacing: '.04em',
        textTransform: 'uppercase',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
    </div>
  );
}

// animate=true: yellow highlight sweeps left→right on mount (jthSweep keyframe from Shell)
function MarkerHighlight({ children, rotate = -1.5, color, animate = false }) {
  const yellow = color || '#FFD140';
  return (
    <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: '8% -2% 14% -2%',
          background: yellow,
          zIndex: 0,
          ...(animate ? {
            transformOrigin: 'left center',
            animation: 'jthSweep 0.55s cubic-bezier(.25,.46,.45,.94) both',
          } : {
            transform: `rotate(${rotate}deg)`,
          }),
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
}

function Sticker({ children, rotate = 4, bg = '#fff', shadow = '#04294e', style }) {
  return (
    <div style={{
      background: bg,
      border: '2.5px solid #04294e',
      padding: '12px 18px',
      transform: `rotate(${rotate}deg)`,
      boxShadow: `5px 5px 0 ${shadow}`,
      display: 'inline-block',
      ...style,
    }}>
      {children}
    </div>
  );
}

// ------- mobile detection
function useIsMobile(bp = 768) {
  const [m, setM] = React.useState(() => window.innerWidth < bp);
  React.useEffect(() => {
    const h = () => setM(window.innerWidth < bp);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, [bp]);
  return m;
}

const MobileCtx = React.createContext(false);
function useMobile() { return React.useContext(MobileCtx); }

// Back button shared by sub-pages
function BackButton({ label, to, setPage, yellow = '#FFD140' }) {
  const navy = '#04294e';
  return (
    <button
      onClick={() => setPage(to)}
      style={{
        all: 'unset', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 8,
        fontSize: 13, fontWeight: 700, textTransform: 'uppercase',
        letterSpacing: '.06em', color: navy,
        padding: '10px 16px', border: `2px solid ${navy}`,
        background: yellow, boxShadow: `3px 3px 0 ${navy}`,
        marginBottom: 40,
      }}
    >
      ← {label}
    </button>
  );
}

// ------- shell
function Shell({ children, page, setPage, fonts, yellow = '#FFD140' }) {
  const navy = '#04294e';
  const mobile = useIsMobile();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [logoErr, setLogoErr] = React.useState(false);
  const [cwdErr, setCwdErr] = React.useState(false);

  // Inject animation CSS once
  React.useEffect(() => {
    if (document.getElementById('jth-anim')) return;
    const s = document.createElement('style');
    s.id = 'jth-anim';
    s.textContent = `
      html, body { overflow-x: hidden; }
      @keyframes jthSweep {
        from { transform: rotate(-1.5deg) scaleX(0); }
        to   { transform: rotate(-1.5deg) scaleX(1); }
      }
      @keyframes jthShimmer {
        0%   { background-position: -200% 0; }
        100% { background-position:  200% 0; }
      }
      .jth-skeleton {
        background: linear-gradient(90deg, rgba(4,41,78,.06) 25%, rgba(4,41,78,.13) 50%, rgba(4,41,78,.06) 75%);
        background-size: 200% 100%;
        animation: jthShimmer 1.6s ease-in-out infinite;
      }
      .jth-nav-hl { transform-origin: left center; }
      .jth-nav-btn:not(.jth-nav-active):hover .jth-nav-hl {
        animation: jthSweep 0.25s cubic-bezier(.25,.46,.45,.94) forwards;
      }
      nav:has(.jth-nav-btn:not(.jth-nav-active):hover) .jth-nav-active .jth-nav-hl {
        transform: rotate(-1.5deg) scaleX(0) !important;
        transition: transform 0.15s ease;
      }
    `;
    document.head.appendChild(s);
  }, []);

  React.useEffect(() => { setMenuOpen(false); }, [page]);

  return (
    <MobileCtx.Provider value={mobile}>
      <div style={{ fontFamily: fonts.body, color: navy, background: 'var(--bg)', minHeight: '100vh', position: 'relative' }}>

        {/* ---- HEADER ---- */}
        <header style={{
          padding: mobile ? '14px 20px' : '24px 48px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: `2px solid ${navy}`,
          position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 50,
        }}>
          <button data-snow="logo" onClick={() => setPage('home')} style={{ all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
            {!logoErr ? (
              <img
                src="https://res.cloudinary.com/dbc9mudek/image/upload/v1785864285/betaclublogo_gvd8f8.png"
                alt=""
                onError={() => setLogoErr(true)}
                style={{ height: mobile ? 40 : 52, width: 'auto' }}
              />
            ) : (
              <span style={{
                width: mobile ? 40 : 52, height: mobile ? 40 : 52,
                background: yellow, border: `2.5px solid ${navy}`,
                transform: 'rotate(-6deg)', display: 'grid', placeItems: 'center',
                fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 30,
                lineHeight: 1, boxShadow: `4px 4px 0 ${navy}`, flexShrink: 0,
              }}>β</span>
            )}
            <span style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 16 : 22, letterSpacing: '-.02em', textTransform: 'uppercase' }}>
              JTH Beta Club
            </span>
          </button>

          {/* Desktop nav */}
          {!mobile && (
            <nav style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setPage(n.id)}
                  className={`jth-nav-btn${page === n.id ? ' jth-nav-active' : ''}`}
                  style={{
                    all: 'unset', cursor: 'pointer',
                    padding: '10px 14px', fontSize: 14, fontWeight: 700,
                    color: navy, textTransform: 'uppercase', letterSpacing: '.02em',
                    position: 'relative',
                  }}
                >
                  <span
                    aria-hidden
                    className="jth-nav-hl"
                    style={{
                      position: 'absolute', inset: '6px -2px',
                      background: yellow, zIndex: -1,
                      transform: `rotate(-1.5deg) scaleX(${page === n.id ? 1 : 0})`,
                    }}
                  />
                  {n.label}
                </button>
              ))}
            </nav>
          )}

          {/* Mobile hamburger */}
          {mobile && (
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              style={{
                all: 'unset', cursor: 'pointer',
                width: 44, height: 44,
                background: menuOpen ? navy : yellow,
                border: `2.5px solid ${navy}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `3px 3px 0 ${navy}`, flexShrink: 0,
              }}
            >
              {menuOpen ? (
                <span style={{ fontSize: 18, lineHeight: 1, color: yellow, fontWeight: 900, userSelect: 'none' }}>✕</span>
              ) : (
                <span style={{ display: 'flex', flexDirection: 'column', gap: 5, width: 20, pointerEvents: 'none' }}>
                  <span style={{ display: 'block', height: 2.5, background: navy }} />
                  <span style={{ display: 'block', height: 2.5, background: navy }} />
                  <span style={{ display: 'block', height: 2.5, background: navy, width: '70%' }} />
                </span>
              )}
            </button>
          )}
        </header>

        {/* Mobile full-screen nav overlay */}
        {mobile && menuOpen && (
          <div style={{
            position: 'fixed', inset: 0, background: navy,
            zIndex: 45, display: 'flex', flexDirection: 'column',
            padding: '88px 28px 40px', overflowY: 'auto',
          }}>
            {NAV.map((n, i) => (
              <button
                key={n.id}
                onClick={() => { setPage(n.id); setMenuOpen(false); }}
                style={{
                  all: 'unset', cursor: 'pointer',
                  fontFamily: fonts.head, fontWeight: 900,
                  fontSize: 'clamp(28px, 8vw, 44px)',
                  textTransform: 'uppercase',
                  color: page === n.id ? yellow : '#fff',
                  letterSpacing: '-.025em',
                  padding: '16px 0',
                  borderBottom: i < NAV.length - 1 ? '1px solid rgba(255,255,255,.15)' : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}
              >
                {n.label}
                {page === n.id && <span style={{ color: yellow, fontSize: 18 }}>★</span>}
              </button>
            ))}
            <div style={{ marginTop: 'auto', paddingTop: 32, fontSize: 13, color: 'rgba(255,255,255,.4)', fontStyle: 'italic' }}>
              "Let Us Lead by Serving Others."
            </div>
          </div>
        )}

        {children}

        {/* ---- FOOTER ---- */}
        <footer data-snow="footer" style={{
          marginTop: mobile ? 64 : 96,
          background: navy, color: '#fff',
          padding: mobile ? '40px 20px 24px' : '56px 48px 32px',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: mobile ? '1fr 1fr' : 'repeat(4, 1fr)',
            gap: mobile ? 20 : 32,
            borderTop: '1px solid rgba(255,255,255,.18)',
            paddingTop: 32,
          }}>
            <div style={{ gridColumn: mobile ? 'span 2' : 'span 1' }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 16, textTransform: 'uppercase', marginBottom: 10 }}>JTH Beta Club</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.7)', lineHeight: 1.55, margin: 0, maxWidth: 280 }}>
                The largest student-led organization at John T. Hoggard High School. Chartered 1991.
              </p>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: yellow, marginBottom: 10 }}>Pages</div>
              {NAV.slice(0, 3).map((n) => (
                <button key={n.id} onClick={() => setPage(n.id)} style={{ all: 'unset', display: 'block', cursor: 'pointer', fontSize: 13, padding: '3px 0', color: 'rgba(255,255,255,.85)' }}>{n.label}</button>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: yellow, marginBottom: 10 }}>More</div>
              {NAV.slice(3).map((n) => (
                <button key={n.id} onClick={() => setPage(n.id)} style={{ all: 'unset', display: 'block', cursor: 'pointer', fontSize: 13, padding: '3px 0', color: 'rgba(255,255,255,.85)' }}>{n.label}</button>
              ))}
            </div>
            <div style={{ gridColumn: mobile ? 'span 2' : 'span 1' }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: yellow, marginBottom: 10 }}>Find us</div>
              <div style={{ fontSize: 13, lineHeight: 1.7, color: 'rgba(255,255,255,.85)' }}>
                Hoggard High School<br/>
                4305 Shipyard Blvd<br/>
                Wilmington, NC 28403
              </div>
            </div>
          </div>
          <div style={{
            marginTop: 32, paddingTop: 20,
            borderTop: '1px solid rgba(255,255,255,.12)',
            display: 'flex', flexDirection: mobile ? 'column' : 'row',
            gap: mobile ? 6 : 0,
            justifyContent: 'space-between',
            fontSize: 12, color: 'rgba(255,255,255,.5)',
          }}>
            <span>© {new Date().getFullYear()} JTH Beta Club · National Beta Chapter · <button onClick={() => setPage('privacy')} style={{ all: 'unset', cursor: 'pointer', textDecoration: 'underline' }}>Privacy</button></span>
            {cwdErr ? (
              <a href="https://clymerwebdesign.com" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,.5)', textDecoration: 'none', fontSize: 12 }}>Climer Web Design</a>
            ) : (
              <a href="https://clymerwebdesign.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <img src="https://res.cloudinary.com/dbc9mudek/image/upload/v1785864296/CWD_transparent_mbuhj4.png" alt="Climer Web Design" onError={() => setCwdErr(true)} style={{ height: 28, width: 'auto', opacity: .5, filter: 'grayscale(1) brightness(10)' }} />
              </a>
            )}
          </div>
        </footer>
      </div>
    </MobileCtx.Provider>
  );
}

Object.assign(window, {
  NAV, STATS, PILLARS, ADVISORS, OFFICERS, INFO_TILES,
  PhotoSlot, MarkerHighlight, Sticker, BackButton, Shell, useMobile,
});
