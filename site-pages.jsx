// site-pages.jsx — All pages for the JTH Beta Club site.

// Counts from 0 to `to` with a cubic ease-out over `duration` ms
function CountUp({ to, prefix = '', suffix = '', duration = 1200 }) {
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(ease * to));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return <>{prefix}{val.toLocaleString()}{suffix}</>;
}

// Shows a real image; falls back to skeleton PhotoSlot if it fails to load
function SmartPhoto({ src, alt = '', ratio = '4/3', label, style }) {
  const [err, setErr] = React.useState(false);
  if (err) return <PhotoSlot ratio={ratio} label={label || alt} style={style} />;
  return (
    <div style={{ aspectRatio: ratio, overflow: 'hidden', width: '100%', maxWidth: '100%', position: 'relative', ...style }}>
      <img
        src={src}
        alt={alt}
        onError={() => setErr(true)}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>
  );
}

function useLoaded(delay = 200) {
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setLoaded(true), delay);
    return () => clearTimeout(t);
  }, []);
  return loaded;
}

function PageSkeleton() {
  const mobile = useMobile();
  const navy = '#04294e';
  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <div className="jth-skeleton" style={{ height: 14, width: 110, marginBottom: 22, borderRadius: 2 }} />
      <div className="jth-skeleton" style={{ height: mobile ? 58 : 96, width: '68%', marginBottom: 14, borderRadius: 2 }} />
      <div className="jth-skeleton" style={{ height: mobile ? 58 : 96, width: '48%', marginBottom: 48, borderRadius: 2 }} />
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: 0, border: `2.5px solid rgba(4,41,78,.12)` }}>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{ padding: mobile ? 20 : 28, borderRight: !mobile && i < 3 ? `2.5px solid rgba(4,41,78,.12)` : 'none' }}>
            <div className="jth-skeleton" style={{ height: mobile ? 180 : 240, borderRadius: 2 }} />
          </div>
        ))}
      </div>
    </main>
  );
}

// =============================================================== HOME
function HomePage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ overflowX: 'hidden' }}>
      {/* HERO */}
      {window.NHS_WINTER && window.HeroFestive ? <HeroFestive fonts={fonts} setPage={setPage} /> : (
      <section style={{ position: 'relative', padding: mobile ? '48px 20px 40px' : '80px 48px 64px', borderBottom: `2px solid ${navy}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.4fr 1fr', gap: mobile ? 32 : 56, alignItems: 'start' }}>
          <div>
            <h1 style={{
              fontFamily: fonts.head, fontWeight: 900,
              fontSize: 'clamp(60px, 14vw, 156px)',
              lineHeight: .88, letterSpacing: '-.02em',
              margin: mobile ? '0 0 20px' : '0 0 32px',
              textTransform: 'uppercase',
            }}>
              Beta is<br/>
              <MarkerHighlight animate={true}>service.</MarkerHighlight>
            </h1>
            <p style={{ fontSize: mobile ? 17 : 22, lineHeight: 1.45, maxWidth: 640, margin: 0, fontWeight: 500 }}>
              We're the largest student-led organization at Hoggard. We strive to give back to the community and make the world a better place.
            </p>
          </div>

          {/* CTA RECTANGLE + STICKER */}
          <div style={{ position: 'relative', paddingTop: mobile ? 20 : 28 }}>
            {UPCOMING_EVENTS[0] && (
              <Sticker rotate={4} shadow={navy} style={{ position: 'absolute', top: -8, right: mobile ? 0 : -8, maxWidth: mobile ? 190 : 240, zIndex: 2 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: navy, marginBottom: 4, letterSpacing: '.06em' }}>✦ Up next</div>
                <div style={{ fontSize: mobile ? 12 : 14, lineHeight: 1.35, color: navy, fontWeight: 600 }}>{UPCOMING_EVENTS[0].title} · {UPCOMING_EVENTS[0].mo.charAt(0).toUpperCase() + UPCOMING_EVENTS[0].mo.slice(1).toLowerCase()} {UPCOMING_EVENTS[0].day}</div>
              </Sticker>
            )}
            <div data-snow="box" style={{
              background: yellow, border: `2.5px solid ${navy}`,
              boxShadow: `10px 10px 0 ${navy}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              textAlign: 'center',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: mobile ? 28 : 32 }}>
                <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: navy }}>Ready to volunteer?</div>
                <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: .9, letterSpacing: '-.03em', textTransform: 'uppercase', color: navy }}>
                  Sign up<br/>for an event.
                </div>
                <button onClick={() => setPage('signup')} style={{
                  all: 'unset', cursor: 'pointer',
                  background: navy, color: yellow,
                  padding: mobile ? '14px 24px' : '18px 32px',
                  fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 15 : 18,
                  textTransform: 'uppercase', letterSpacing: '.02em',
                  border: `2.5px solid ${navy}`, boxShadow: `5px 5px 0 #fff`, marginTop: 8,
                }}>
                  Event sign up →
                </button>
              </div>
              <div style={{ width: '100%', borderTop: `2.5px solid ${navy}`, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {STATS.map((s, i) => (
                  <div key={i} style={{ padding: mobile ? '18px 12px' : '24px 16px', borderRight: i < STATS.length - 1 ? `2px solid ${navy}` : 'none' }}>
                    <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 'clamp(22px, 6vw, 32px)' : 'clamp(24px, 3vw, 36px)', lineHeight: 1, letterSpacing: '-.04em', color: navy }}>
                      <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                    </div>
                    <div style={{ fontSize: 11, marginTop: 6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: navy, opacity: .75 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}


      {/* PHOTO COLLAGE */}
      <section style={{ padding: mobile ? '32px 20px' : '48px 48px', borderBottom: `2px solid ${navy}` }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: mobile ? 'repeat(3, 1fr)' : 'repeat(6, 1fr)',
          gap: mobile ? 8 : 12,
        }}>
          {[
            'https://res.cloudinary.com/dbc9mudek/image/upload/v1785864273/betacollage1_gjdkku.jpg',
            'https://res.cloudinary.com/dbc9mudek/image/upload/v1785864267/betacollage2_zwz6tx.jpg',
            'https://res.cloudinary.com/dbc9mudek/image/upload/v1785864270/betacollage3_ybrpmt.jpg',
            'https://res.cloudinary.com/dbc9mudek/image/upload/v1785864270/betacollage4_ucozr0.jpg',
            'https://res.cloudinary.com/dbc9mudek/image/upload/v1785864283/betacollage5_g4aofc.png',
            'https://res.cloudinary.com/dbc9mudek/image/upload/v1785864264/betacollage6_premrm.png',
          ].map((src, i) => (
            <SmartPhoto key={i} src={src} alt={`Beta Club photo ${i + 1}`} ratio="3/4" label={`photo ${i + 1}`} />
          ))}
        </div>
      </section>

      {/* FEATURED EVENT */}
      <section style={{ padding: mobile ? '48px 20px' : '88px 48px', borderBottom: `2px solid ${navy}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: mobile ? 20 : 32, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em' }}>Signature event</div>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy }} />}
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>April 18</div>
        </div>
        <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(36px, 7vw, 96px)', letterSpacing: '-.035em', textTransform: 'uppercase', lineHeight: .92, margin: mobile ? '0 0 20px' : '0 0 32px' }}>
          Sleep In Heavenly<br/>Peace Bed Build.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.2fr 1fr', gap: 0, border: `2.5px solid ${navy}` }}>
          <div style={{ padding: 8, borderRight: mobile ? 'none' : `2.5px solid ${navy}`, borderBottom: mobile ? `2.5px solid ${navy}` : 'none' }}>
            <SmartPhoto src="https://res.cloudinary.com/dbc9mudek/image/upload/v1785864376/SIHPBB_sm9uw5.jpg" alt="Sleep In Heavenly Peace Bed Build" ratio="4/3" label="bed build · spring '25" />
          </div>
          <div style={{ padding: mobile ? 24 : 36, background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: mobile ? 15 : 17, lineHeight: 1.55, fontWeight: 500, margin: '0 0 16px' }}>
                After raising over $5,000 in monetary and bedding donations last spring, Hoggard Beta sponsored a Bed Build with Sleep In Heavenly Peace, a local nonprofit that builds and delivers beds to kids in Wilmington who don't have one.
              </p>
              <p style={{ fontSize: mobile ? 15 : 17, lineHeight: 1.55, fontWeight: 500, margin: 0 }}>
                Hoggard Betas worked alongside community members to build <strong>25 beds for kids in our town</strong>. We're doing it again this spring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section style={{ padding: mobile ? '48px 20px' : '64px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: mobile ? 24 : 40, flexWrap: 'wrap' }}>
          <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(32px, 6vw, 72px)', margin: 0, letterSpacing: '-.03em', textTransform: 'uppercase', lineHeight: .95 }}>The four pillars</h2>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy, marginBottom: 14 }} />}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: '2.5px', background: navy, border: `2.5px solid ${navy}` }}>
          {PILLARS.map((c, i) => (
            <div key={i} style={{
              background: i % 2 === 0 ? '#fff' : yellow,
              padding: mobile ? 20 : 28,
              display: 'flex', flexDirection: 'column', gap: 10, minHeight: mobile ? 200 : 260,
            }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 28 : 40, color: navy, lineHeight: 1, letterSpacing: '-.03em' }}>{c.n}</div>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 32, letterSpacing: '-.02em', textTransform: 'uppercase', lineHeight: 1, marginTop: 'auto' }}>{c.t}</div>
              <p style={{ fontSize: 13, lineHeight: 1.5, margin: 0, fontWeight: 500 }}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

// =============================================================== ABOUT
function AboutPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  return (
    <main>
      <section style={{ padding: mobile ? '40px 20px 32px' : '64px 48px 56px', borderBottom: `2px solid ${navy}` }}>
        <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 20 }}>About the chapter</div>
        <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(56px, 10vw, 140px)', lineHeight: .9, letterSpacing: '-.04em', margin: 0, textTransform: 'uppercase' }}>
          Started in<br/><MarkerHighlight animate={true}>1991.</MarkerHighlight>{' '}Still going.
        </h1>
      </section>

      <section style={{ padding: mobile ? '40px 20px' : '64px 48px', display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1.4fr 1fr', gap: mobile ? 40 : 64, borderBottom: `2px solid ${navy}` }}>
        <div>
          <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 28 : 40, letterSpacing: '-.02em', textTransform: 'uppercase', marginBottom: 16, lineHeight: 1 }}>Who we are</div>
          <p style={{ fontSize: mobile ? 16 : 19, lineHeight: 1.55, margin: '0 0 16px', fontWeight: 500 }}>
            Welcome to the largest student-led organization at John T. Hoggard High School, and the largest student service club in Southeastern North Carolina. Our chapter of the National Beta Club was started in 1991 and is built on the core pillars of service, character, leadership, and achievement.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(4,41,78,.75)', margin: '0 0 14px' }}>
            As part of a nationwide network, we uphold the National Beta Club's mission of promoting academic achievement and community involvement. But more than that, Hoggard Beta is a student-driven club, run by a dedicated team of officers who manage events, volunteer opportunities, competitions, and this website.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'rgba(4,41,78,.75)', margin: 0 }}>
            Membership isn't just about earning service hours - it's about being an engaged leader and making a difference in both our school and community. We encourage every member to stay active, take initiative, and represent the values that define Beta.
          </p>
        </div>
        <div style={{ position: 'relative', paddingBottom: mobile ? 0 : 18 }}>
          <PhotoSlot ratio="4/5" label="officer team · 2025-26" />
          <Sticker rotate={4} shadow={navy} bg={yellow} style={{ position: 'absolute', bottom: mobile ? 8 : -18, right: mobile ? 8 : -18, fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 12 : 15, textTransform: 'uppercase' }}>
            ✦ Largest service club in SE NC
          </Sticker>
        </div>
      </section>

      <section style={{ padding: mobile ? '40px 20px' : '64px 48px', borderBottom: `2px solid ${navy}` }}>
        <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 28 : 40, letterSpacing: '-.02em', textTransform: 'uppercase', marginBottom: 8, lineHeight: 1 }}>Our mission</div>
        <p style={{ fontSize: mobile ? 18 : 22, lineHeight: 1.45, maxWidth: 880, fontWeight: 500, margin: '0 0 10px' }}>
          To promote the ideals of academic achievement, character, service, and leadership among students.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: '2.5px', background: navy, border: `2.5px solid ${navy}`, marginTop: mobile ? 28 : 40 }}>
          {PILLARS.map((c, i) => (
            <div key={i} style={{
              background: i % 2 === 0 ? '#fff' : yellow, padding: mobile ? 20 : 28,
              minHeight: mobile ? 180 : 220,
            }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 28 : 36, color: navy, lineHeight: 1, letterSpacing: '-.03em' }}>{c.n}</div>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 20 : 26, letterSpacing: '-.02em', textTransform: 'uppercase', marginTop: 10 }}>{c.t}</div>
              <p style={{ fontSize: 13, lineHeight: 1.5, margin: '8px 0 0', fontWeight: 500 }}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: navy, color: '#fff', padding: mobile ? '40px 20px' : '56px 48px', display: 'flex', alignItems: mobile ? 'flex-start' : 'center', justifyContent: 'space-between', flexDirection: mobile ? 'column' : 'row', gap: 24 }}>
        <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-.03em', textTransform: 'uppercase', lineHeight: .95 }}>Want in? Apply.</div>
        <button onClick={() => setPage('applications')} style={{ all: 'unset', cursor: 'pointer', background: yellow, color: navy, padding: '18px 28px', fontFamily: fonts.head, fontWeight: 900, fontSize: 18, textTransform: 'uppercase', border: `2.5px solid ${yellow}`, boxShadow: `5px 5px 0 #fff` }}>
          See applications →
        </button>
      </section>
    </main>
  );
}

// =============================================================== EVENT SIGN UP
function SignupPage({ fonts }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  const renderEventList = (events, isRecurring) => {
    if (events.length === 0) {
      return (
        <div style={{ border: `2.5px solid ${navy}`, padding: mobile ? '48px 24px' : '64px 48px', textAlign: 'center', background: '#fff' }}>
          <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 28, textTransform: 'uppercase', letterSpacing: '-.02em', opacity: .4 }}>No events listed yet</div>
          <p style={{ fontSize: 14, opacity: .5, marginTop: 8 }}>Check back soon.</p>
        </div>
      );
    }
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, border: `2.5px solid ${navy}` }}>
        {events.map((e, i) => (
          <div key={i} style={{
            background: '#fff',
            borderBottom: i === events.length - 1 ? 'none' : `2px solid ${navy}`,
            ...(mobile ? { padding: 20, display: 'flex', flexDirection: 'column', gap: 10 } : { display: 'grid', gridTemplateColumns: isRecurring ? '160px 1fr auto' : '120px 1fr auto', alignItems: 'center', gap: 32, padding: '28px 32px' }),
          }}>
            {isRecurring ? (
              <div style={{
                background: yellow, border: `2px solid ${navy}`,
                padding: '10px 14px', alignSelf: mobile ? 'flex-start' : 'stretch',
                display: 'flex', alignItems: 'center',
                fontFamily: fonts.head, fontWeight: 700,
                fontSize: mobile ? 13 : 14, lineHeight: 1.45, color: navy,
              }}>
                {e.dates}
              </div>
            ) : (
              <div style={mobile ? { display: 'flex', alignItems: 'baseline', gap: 10 } : {}}>
                <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 40 : 56, lineHeight: .9, letterSpacing: '-.04em', color: navy }}>{e.day}</div>
                <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 12 : 14, letterSpacing: '.04em', textTransform: 'uppercase', color: navy }}>{e.mo}</div>
              </div>
            )}
            <div>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 18 : 24, letterSpacing: '-.015em', textTransform: 'uppercase', marginBottom: 4 }}>{e.title}</div>
              <div style={{ fontSize: 14, color: navy, opacity: .8, fontWeight: 500 }}>{e.detail}</div>
              {e.dateNote && (
                <div style={{ fontSize: 12, fontWeight: 600, color: navy, opacity: .55, marginTop: 4, fontStyle: 'italic' }}>↻ {e.dateNote}</div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: mobile ? 'flex-start' : 'flex-end', gap: 8 }}>
              {e.spots && (
                <div style={{ fontSize: 13, fontWeight: 700, color: navy, textAlign: mobile ? 'left' : 'right' }}>
                  {e.spots} <span style={{ fontSize: 11, opacity: .7, textTransform: 'uppercase', letterSpacing: '.04em' }}>Slots</span>
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: mobile ? 'flex-start' : 'flex-end' }}>
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'inline-block', background: navy, color: yellow, padding: '12px 22px', fontFamily: fonts.head, fontWeight: 900, fontSize: 14, textTransform: 'uppercase', boxShadow: `3px 3px 0 ${yellow}`, whiteSpace: 'nowrap' }}>Sign up here first →</a>
                ) : !e.url2 ? (
                  <span style={{ display: 'inline-block', background: 'rgba(4,41,78,.15)', color: 'rgba(4,41,78,.4)', padding: '12px 22px', fontFamily: fonts.head, fontWeight: 900, fontSize: 14, textTransform: 'uppercase' }}>Sign up →</span>
                ) : null}
                {e.url2 && (
                  <a href={e.url2} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'inline-block', background: yellow, color: navy, padding: '10px 22px', fontFamily: fonts.head, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', border: `2px solid ${navy}`, boxShadow: `3px 3px 0 ${navy}`, whiteSpace: 'nowrap' }}>Here second →</a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>Event sign up</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(52px, 10vw, 128px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: mobile ? '0 0 16px' : '0 0 24px' }}>
        Pick an event.<br/><MarkerHighlight animate={true}>Show up.</MarkerHighlight>
      </h1>
      <p style={{ fontSize: mobile ? 16 : 19, lineHeight: 1.5, maxWidth: 760, margin: '0 0 28px', fontWeight: 500 }}>
        All Beta-sponsored events for the semester. Hours from these count toward your requirement. Sign up below, and add the events to your log within one week of the event.
      </p>

      {/* HOUR SUBMISSION FORM */}
      <div style={{ border: `2.5px solid ${navy}`, background: yellow, padding: mobile ? '20px 20px' : '24px 28px', marginBottom: mobile ? 36 : 48, display: 'flex', alignItems: mobile ? 'flex-start' : 'center', gap: 20, flexDirection: mobile ? 'column' : 'row', boxShadow: `6px 6px 0 ${navy}` }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 18 : 22, textTransform: 'uppercase', letterSpacing: '-.01em', marginBottom: 6 }}>Submit Your Hours</div>
          <p style={{ fontSize: 14, lineHeight: 1.5, margin: 0, fontWeight: 500 }}>
            After each event, use this form to submit your volunteer hours. <strong>Must be submitted within 1 week of the event</strong> — late submissions will not be counted.
          </p>
        </div>
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSdAr0aXqRAeMNiUTWmObl5WPszAWRVJYSPBhBOW3EC2kFQvPA/viewform?usp=header" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'inline-block', background: navy, color: yellow, padding: mobile ? '14px 20px' : '16px 28px', fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 14 : 16, textTransform: 'uppercase', whiteSpace: 'nowrap', boxShadow: `4px 4px 0 #fff`, flexShrink: 0 }}>
          Submit Hours →
        </a>
      </div>

      {/* ONE-TIME EVENTS */}
      <div style={{ marginBottom: mobile ? 36 : 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: mobile ? 16 : 20 }}>
          <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 30, textTransform: 'uppercase', letterSpacing: '-.02em', margin: 0, lineHeight: 1 }}>One-Time Events</h2>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy }} />}
        </div>
        {renderEventList(UPCOMING_EVENTS, false)}
      </div>

      {/* RECURRING EVENTS */}
      <div style={{ marginBottom: mobile ? 36 : 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: mobile ? 16 : 20 }}>
          <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 30, textTransform: 'uppercase', letterSpacing: '-.02em', margin: 0, lineHeight: 1 }}>Recurring Events</h2>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy }} />}
        </div>
        {renderEventList(RECURRING_EVENTS, true)}
      </div>

      {/* HOUR LOG DUE DATES */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 16, opacity: .7 }}>Hour log due dates</div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: 0, border: `2.5px solid ${navy}` }}>
          {[
            { l: 'Fall semester log', d: 'Jan 15, 2027', sub: 'All grades' },
            { l: 'Spring log · Seniors', d: 'TBD', sub: 'Earlier deadline' },
            { l: 'Spring log · Sophomores & Juniors', d: 'TBD', sub: 'Standard deadline' },
          ].map((d, i) => (
            <div key={i} style={{
              padding: '22px 24px',
              background: i === 1 ? yellow : '#fff',
              borderRight: mobile ? 'none' : (i === 2 ? 'none' : `2.5px solid ${navy}`),
              borderBottom: mobile && i < 2 ? `2.5px solid ${navy}` : 'none',
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: navy, opacity: .75 }}>{d.l}</div>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 28 : 36, lineHeight: 1, letterSpacing: '-.025em', color: navy, marginTop: 8, textTransform: 'uppercase' }}>{d.d}</div>
              <div style={{ fontSize: 13, marginTop: 8, fontWeight: 600, color: navy, opacity: .7 }}>{d.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// =============================================================== REQUEST VOLUNTEERS
function VolunteersPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>For community partners</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(52px, 10vw, 128px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: mobile ? '0 0 16px' : '0 0 24px' }}>
        Need <MarkerHighlight animate={true}>hands?</MarkerHighlight><br/>We've got 'em.
      </h1>
      <p style={{ fontSize: mobile ? 16 : 19, lineHeight: 1.5, maxWidth: 760, margin: mobile ? '0 0 36px' : '0 0 56px', fontWeight: 500 }}>
        Nonprofits, schools, and community orgs across the Wilmington area. Tell us what you need and our community outreach coordinators will be in touch within 24-72 hours.
      </p>
      <p style={{ fontSize: 13, lineHeight: 1.5, maxWidth: 760, margin: mobile ? '-20px 0 28px' : '-36px 0 40px', fontWeight: 500, opacity: .7 }}>
        This form is a Google Form. The contact and event details you enter go to our officers and advisors so we can follow up. See our <button onClick={() => setPage('privacy')} style={{ all: 'unset', cursor: 'pointer', textDecoration: 'underline' }}>privacy page</button>.
      </p>

      <div style={{ border: `2.5px solid ${navy}`, background: '#fff', boxShadow: `10px 10px 0 ${yellow}` }}>
        <div style={{ background: navy, color: '#fff', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <span style={{ width: 12, height: 12, background: yellow, display: 'inline-block', flexShrink: 0 }} />
            Volunteer Request Form
          </div>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,.6)' }}>jthbetaclub</span>
        </div>
        <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSdNhFobIJxOseW3mGw52gZggi8PM1LEhF03MDw8L286XhZnGw/viewform?embedded=true" height="3677" frameBorder="0" style={{ display: 'block', width: '100%', border: 0 }}>Loading…</iframe>
      </div>
    </main>
  );
}

// =============================================================== INFO
function InfoPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  const tileBgs = ['#fff', yellow, navy, '#fff'];
  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>Info</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(52px, 10vw, 128px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: mobile ? '0 0 12px' : '0 0 16px' }}>
        Member<br/><MarkerHighlight animate={true}>resources.</MarkerHighlight>
      </h1>
      <p style={{ fontSize: mobile ? 16 : 18, lineHeight: 1.5, maxWidth: 600, margin: mobile ? '0 0 36px' : '0 0 56px', fontWeight: 500 }}>
        Bookmark this page. Everything you need to be a member lives here.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 0, border: `2.5px solid ${navy}` }}>
        {INFO_TILES.map((t, i) => {
          const bg = tileBgs[i];
          const isDark = bg === navy;
          const isWhite = bg === '#fff';
          return (
            <a key={t.id} href="#" onClick={(e) => { e.preventDefault(); setPage(t.id); }} style={{
              textDecoration: 'none', background: bg, color: isDark ? '#fff' : navy,
              padding: mobile ? 28 : 40,
              borderRight: mobile ? 'none' : (i % 2 === 0 ? `2.5px solid ${navy}` : 'none'),
              borderBottom: mobile ? (i < INFO_TILES.length - 1 ? `2.5px solid ${navy}` : 'none') : (i < 2 ? `2.5px solid ${navy}` : 'none'),
              minHeight: mobile ? 220 : 300,
              display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ width: 56, height: 56, background: isWhite ? yellow : (isDark ? yellow : navy), color: isDark || isWhite ? navy : yellow, border: `2.5px solid ${navy}`, display: 'grid', placeItems: 'center', fontFamily: fonts.head, fontWeight: 900, fontSize: 26, marginBottom: 20, transform: 'rotate(-4deg)', boxShadow: `4px 4px 0 ${isDark ? yellow : navy}` }}>
                {t.icon}
              </div>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 28 : 36, letterSpacing: '-.02em', textTransform: 'uppercase', lineHeight: .95, marginTop: 'auto', marginBottom: 10 }}>{t.title}</div>
              <div style={{ fontSize: 14, lineHeight: 1.5, fontWeight: 500, opacity: isDark ? .85 : .75 }}>{t.sub}</div>
              {t.subItems && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {t.subItems.map((s) => (
                    <span key={s} style={{ fontSize: 11, fontWeight: 700, padding: '6px 10px', background: isDark ? 'rgba(255,255,255,.12)' : 'rgba(4,41,78,.08)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{s}</span>
                  ))}
                </div>
              )}
              <div style={{ marginTop: 16, fontFamily: fonts.head, fontWeight: 900, fontSize: 14, textTransform: 'uppercase', color: isDark ? yellow : navy }}>Open →</div>
            </a>
          );
        })}
      </div>

      {/* Quick glance requirements */}
      <section style={{ marginTop: mobile ? 40 : 64 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
          <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(28px, 4vw, 56px)', margin: 0, letterSpacing: '-.025em', textTransform: 'uppercase', lineHeight: .95 }}>Quick glance: requirements</h2>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy, marginBottom: 10 }} />}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: 0, border: `2.5px solid ${navy}` }}>
          {[
            { g: 'Sophomores', hrs: '20', events: '2', gpa: '3.6 / 3.8', logDue: 'TBD' },
            { g: 'Juniors', hrs: '20', events: '2', gpa: '3.6 / 3.8', logDue: 'TBD' },
            { g: 'Seniors', hrs: '20', events: '2', gpa: '3.6 / 3.8', logDue: 'TBD' },
          ].map((r, i) => (
            <div key={i} style={{ padding: 22, background: i % 2 === 0 ? '#fff' : yellow, borderRight: mobile ? 'none' : (i === 2 ? 'none' : `2px solid ${navy}`), borderBottom: mobile && i < 2 ? `2px solid ${navy}` : 'none' }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 20, textTransform: 'uppercase', letterSpacing: '-.01em', marginBottom: 12 }}>{r.g}</div>
              {[['Hours / yr', r.hrs], ['Events / sem', r.events], ['GPA (unwt / wt)', r.gpa], ['Spring log due', r.logDue]].map(([k, v], j) => (
                <div key={j} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: j < 3 ? '1px solid rgba(4,41,78,.15)' : 'none', fontSize: 13 }}>
                  <span style={{ opacity: .7 }}>{k}</span>
                  <span style={{ fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: 'rgba(4,41,78,.65)', marginTop: 14 }}>
          Note: Only 2 hours per semester may come from item drives (Blanket Drive, Operation Christmas Child, etc). 5 hours over the fall requirement roll over to spring.
        </p>
      </section>
    </main>
  );
}

// =============================================================== CONTACT
function ContactPage({ fonts }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>Contact</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(52px, 10vw, 128px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: mobile ? '0 0 16px' : '0 0 24px' }}>
        Say<br/><MarkerHighlight animate={true}>hello.</MarkerHighlight>
      </h1>
      <p style={{ fontSize: mobile ? 16 : 19, lineHeight: 1.5, maxWidth: 720, margin: mobile ? '0 0 32px' : '0 0 48px', fontWeight: 500 }}>
        Questions about membership, applications, or partnering on a service event? Email is the fastest way. For club issues, talk to an officer or one of our advisors directly.
      </p>

      <div style={{ marginBottom: mobile ? 32 : 48 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 18, flexWrap: 'wrap' }}>
          <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 26 : 36, margin: 0, letterSpacing: '-.02em', textTransform: 'uppercase', lineHeight: 1 }}>Our advisors</h2>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy, marginBottom: 8 }} />}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: 0, border: `2.5px solid ${navy}` }}>
          {ADVISORS.map((a, i) => (
            <div key={i} style={{ padding: mobile ? 24 : 28, background: i === 1 ? yellow : '#fff', borderRight: mobile ? 'none' : (i === 2 ? 'none' : `2.5px solid ${navy}`), borderBottom: mobile && i < 2 ? `2.5px solid ${navy}` : 'none' }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 20 : 26, letterSpacing: '-.015em', textTransform: 'uppercase' }}>{a.name}</div>
              <div style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em', marginTop: 4, opacity: .7 }}>{a.role}</div>
              <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: mobile ? 13 : 14, marginTop: 14, fontWeight: 600 }}>{a.email}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 0, border: `2.5px solid ${navy}` }}>
        <div style={{ padding: mobile ? 28 : 36, borderRight: mobile ? 'none' : `2.5px solid ${navy}`, borderBottom: mobile ? `2.5px solid ${navy}` : 'none', background: '#fff' }}>
          <div style={{ width: 52, height: 52, background: yellow, border: `2.5px solid ${navy}`, display: 'grid', placeItems: 'center', fontFamily: fonts.head, fontWeight: 900, fontSize: 22, marginBottom: 18, transform: 'rotate(-4deg)', boxShadow: `4px 4px 0 ${navy}` }}>@</div>
          <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 28, textTransform: 'uppercase', letterSpacing: '-.02em', marginBottom: 8 }}>Email the club</div>
          <p style={{ fontSize: 15, lineHeight: 1.55, margin: '0 0 16px', fontWeight: 500 }}>Officers and advisors check this together. Expect a reply within a couple school days.</p>
          <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: mobile ? 14 : 16, color: navy, fontWeight: 700, wordBreak: 'break-all' }}>jthbetaclub@gmail.com</div>
        </div>
        <div style={{ padding: mobile ? 28 : 36, background: yellow }}>
          <div style={{ width: 52, height: 52, background: '#fff', border: `2.5px solid ${navy}`, display: 'grid', placeItems: 'center', fontFamily: fonts.head, fontWeight: 900, fontSize: 22, marginBottom: 18, transform: 'rotate(4deg)', boxShadow: `4px 4px 0 ${navy}` }}>★</div>
          <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 28, textTransform: 'uppercase', letterSpacing: '-.02em', marginBottom: 8 }}>Stop by</div>
          <p style={{ fontSize: 15, lineHeight: 1.55, margin: '0 0 16px', fontWeight: 500 }}>Meetings happen during the school year. Check the Info page for the current schedule.</p>
          <div style={{ fontSize: 15, color: navy, lineHeight: 1.6, fontWeight: 600 }}>John T. Hoggard High School<br/>4305 Shipyard Blvd<br/>Wilmington, NC 28403</div>
        </div>
      </div>
    </main>
  );
}

// =============================================================== LEADERSHIP
function LeadershipPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  const cols = mobile ? 2 : 4;
  const totalRows = Math.ceil(OFFICERS.length / cols);
  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <BackButton label="Info" to="info" setPage={setPage} yellow={yellow} />

      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>2025-26</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(52px, 10vw, 128px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: '0 0 48px' }}>
        Current<br/><MarkerHighlight animate={true}>Leadership.</MarkerHighlight>
      </h1>

      {/* Officer grid */}
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', border: `2.5px solid ${navy}` }}>
        {OFFICERS.map((o, i) => {
          const row = Math.floor(i / cols);
          const col = i % cols;
          const isRowEnd = col === cols - 1 || i === OFFICERS.length - 1;
          const isLastRow = row === totalRows - 1;
          const bg = (row + col) % 2 === 0 ? '#fff' : yellow;

          return (
            <div key={i} style={{
              background: bg,
              padding: mobile ? '20px 16px' : 28,
              borderRight: isRowEnd ? 'none' : `2.5px solid ${navy}`,
              borderBottom: isLastRow ? 'none' : `2.5px solid ${navy}`,
              display: 'flex', flexDirection: 'column',
            }}>
              <SmartPhoto src={o.photo} alt={o.name} ratio="3/4" label={o.name.split(' ')[0].toLowerCase()} style={{ marginBottom: 14 }} />
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 14 : 17, textTransform: 'uppercase', letterSpacing: '-.01em', lineHeight: 1.1, marginBottom: 4 }}>
                {o.name}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: navy, opacity: .6 }}>
                {o.title}
              </div>
            </div>
          );
        })}
      </div>

      {/* Advisors */}
      <section style={{ marginTop: mobile ? 48 : 72 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
          <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 26 : 36, margin: 0, letterSpacing: '-.02em', textTransform: 'uppercase' }}>Faculty Advisors</h2>
          {!mobile && <div style={{ flex: 1, height: 2, background: navy }} />}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', border: `2.5px solid ${navy}` }}>
          {ADVISORS.map((a, i) => (
            <div key={i} style={{ padding: mobile ? 20 : 28, background: i === 1 ? yellow : '#fff', borderRight: mobile ? 'none' : (i === 2 ? 'none' : `2.5px solid ${navy}`), borderBottom: mobile && i < 2 ? `2.5px solid ${navy}` : 'none' }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 20 : 24, textTransform: 'uppercase', letterSpacing: '-.01em' }}>{a.name}</div>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', marginTop: 4, opacity: .6 }}>{a.role}</div>
              <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 13, marginTop: 12, fontWeight: 600 }}>{a.email}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

// =============================================================== MEMBER REQUIREMENTS
function RequirementsPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();

  const grades = [
    { g: 'Sophomores', hrs: '20', events: '2 / semester', gpa: '3.6 unweighted\n3.8 weighted', fallDue: 'Jan 15, 2027', springDue: 'TBD' },
    { g: 'Juniors', hrs: '20', events: '2 / semester', gpa: '3.6 unweighted\n3.8 weighted', fallDue: 'Jan 15, 2027', springDue: 'TBD' },
    { g: 'Seniors', hrs: '20', events: '2 / semester', gpa: '3.6 unweighted\n3.8 weighted', fallDue: 'Jan 15, 2027', springDue: 'TBD' },
  ];

  const notes = [
    { icon: '⏱', title: 'Item Drive Hours', body: 'Only 2 hours per semester may come from item drives (Blanket Drive, Operation Christmas Child, etc.). These events are valuable, but can\'t be the majority of your hours.' },
    { icon: '→', title: 'Hour Rollover', body: 'If you earn more than 10 hours in the fall semester, up to 5 extra hours carry over to your spring requirement. Complete your log on time to take advantage of this.' },
    { icon: '✓', title: 'Attendance', body: 'You must attend at least 2 Beta-sponsored service events per semester. Only hours from Beta-sponsored events count toward your total, and outside volunteer hours are not accepted.' },
    { icon: '!', title: 'Log Completion', body: 'Complete your hour log by the deadline for your grade. Late logs may not be accepted. Contact an advisor if you have an extenuating circumstance before the deadline.' },
  ];

  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <BackButton label="Info" to="info" setPage={setPage} yellow={yellow} />

      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>2025-26</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(44px, 9vw, 120px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: '0 0 20px' }}>
        Member<br/><MarkerHighlight animate={true}>Requirements.</MarkerHighlight>
      </h1>
      <p style={{ fontSize: mobile ? 15 : 18, lineHeight: 1.5, maxWidth: 720, margin: mobile ? '0 0 36px' : '0 0 56px', fontWeight: 500 }}>
        To remain an active member in good standing, you must meet the following requirements each school year. Check your grade level below.
      </p>

      {/* Grade table */}
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(3, 1fr)', gap: 0, border: `2.5px solid ${navy}`, marginBottom: mobile ? 36 : 56 }}>
        {grades.map((r, i) => (
          <div key={i} style={{ padding: mobile ? 24 : 28, background: i === 1 ? yellow : '#fff', borderRight: mobile ? 'none' : (i === 2 ? 'none' : `2px solid ${navy}`), borderBottom: mobile && i < 2 ? `2px solid ${navy}` : 'none' }}>
            <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 22 : 26, textTransform: 'uppercase', letterSpacing: '-.01em', marginBottom: 18, paddingBottom: 12, borderBottom: `2px solid ${navy}` }}>{r.g}</div>
            {[
              ['Annual hours', r.hrs],
              ['Events', r.events],
              ['GPA', r.gpa],
              ['Fall log due', r.fallDue],
              ['Spring log due', r.springDue],
            ].map(([k, v], j) => (
              <div key={j} style={{ padding: '8px 0', borderBottom: j < 4 ? '1px solid rgba(4,41,78,.12)' : 'none' }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', opacity: .6, marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'pre-line' }}>{v}</div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Notes grid */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <h2 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 26 : 36, margin: 0, letterSpacing: '-.02em', textTransform: 'uppercase' }}>Important notes</h2>
        {!mobile && <div style={{ flex: 1, height: 2, background: navy }} />}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : 'repeat(2, 1fr)', gap: 0, border: `2.5px solid ${navy}` }}>
        {notes.map((n, i) => {
          const row = Math.floor(i / 2);
          const col = i % 2;
          const isLastRow = row === Math.ceil(notes.length / 2) - 1;
          return (
            <div key={i} style={{
              padding: mobile ? 24 : 32,
              background: (mobile ? i % 2 : (row + col) % 2) === 0 ? '#fff' : yellow,
              borderRight: mobile ? 'none' : (col === 0 ? `2.5px solid ${navy}` : 'none'),
              borderBottom: mobile ? (i < notes.length - 1 ? `2.5px solid ${navy}` : 'none') : (isLastRow ? 'none' : `2.5px solid ${navy}`),
            }}>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 28, marginBottom: 10 }}>{n.icon}</div>
              <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 20, textTransform: 'uppercase', letterSpacing: '-.01em', marginBottom: 8 }}>{n.title}</div>
              <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0, fontWeight: 500 }}>{n.body}</p>
            </div>
          );
        })}
      </div>
    </main>
  );
}

// =============================================================== MEETING PRESENTATIONS
function SlidesPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <BackButton label="Info" to="info" setPage={setPage} yellow={yellow} />

      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>2025-26</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(44px, 9vw, 120px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: '0 0 20px' }}>
        Meeting<br/><MarkerHighlight animate={true}>Presentations.</MarkerHighlight>
      </h1>
      <p style={{ fontSize: mobile ? 15 : 18, lineHeight: 1.5, maxWidth: 720, margin: mobile ? '0 0 36px' : '0 0 56px', fontWeight: 500 }}>
        Presentations from our meetings will be posted here when available.
      </p>

      {[
        { title: 'Fall 2026 Meeting Presentation', id: '13KYCoaCFYQHcrOlKRKovwuK9Rlbt_EXQBmWmkGyTIKg' },
      ].map((slide, i) => (
        <div key={i} style={{ border: `2.5px solid ${navy}`, background: '#fff', marginBottom: mobile ? 24 : 32, boxShadow: `8px 8px 0 ${yellow}` }}>
          <div style={{ background: navy, color: '#fff', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 28, height: 28, background: yellow, display: 'grid', placeItems: 'center', fontFamily: fonts.head, fontWeight: 900, fontSize: 13, color: navy, flexShrink: 0 }}>{'▶'}</div>
              <span style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 15 : 17, textTransform: 'uppercase', letterSpacing: '-.01em' }}>{slide.title}</span>
            </div>
            <a href={'https://docs.google.com/presentation/d/' + slide.id + '/edit'} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', textDecoration: 'none', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em' }}>{'Open in Slides ↗'}</a>
          </div>
          <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
            <iframe
              src={'https://docs.google.com/presentation/d/' + slide.id + '/embed?start=false&loop=false&delayms=3000'}
              frameBorder="0"
              allowFullScreen={true}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, display: 'block' }}
            />
          </div>
        </div>
      ))}
    </main>
  );
}

// =============================================================== APPLICATIONS
function ApplicationsPage({ fonts, setPage }) {
  const navy = '#04294e';
  const yellow = '#FFD140';
  const mobile = useMobile();
  const loaded = useLoaded();
  if (!loaded) return <PageSkeleton />;

  const apps = [
    {
      key: 'general',
      icon: '✓',
      title: 'General Membership Application',
      sub: 'For students interested in joining JTH Beta Club. Acceptance is based on GPA, teacher recommendations, and a brief essay.',
      badge: 'New members',
      bg: '#fff',
    },
    {
      key: 'officer',
      icon: '★',
      title: 'Officer Application',
      sub: 'For current members who want to run for a leadership position. Open to Sophomores, Juniors, and Seniors in good standing.',
      badge: 'Current members',
      bg: yellow,
    },
  ];

  return (
    <main style={{ padding: mobile ? '40px 20px' : '64px 48px' }}>
      <BackButton label="Info" to="info" setPage={setPage} yellow={yellow} />

      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 16 }}>2025-26</div>
      <h1 style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 'clamp(44px, 9vw, 120px)', letterSpacing: '-.04em', textTransform: 'uppercase', lineHeight: .9, margin: '0 0 20px' }}>
        <MarkerHighlight animate={true}>Applications.</MarkerHighlight>
      </h1>

      <div style={{ border: `2.5px solid ${navy}`, background: yellow, padding: mobile ? '24px 24px' : '28px 36px', marginBottom: mobile ? 36 : 56, display: 'flex', alignItems: mobile ? 'flex-start' : 'center', gap: 16, flexDirection: mobile ? 'column' : 'row', boxShadow: `6px 6px 0 ${navy}` }}>
        <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: 28, lineHeight: 1, flexShrink: 0 }}>✕</div>
        <div>
          <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 20 : 24, textTransform: 'uppercase', letterSpacing: '-.01em', lineHeight: 1, marginBottom: 6 }}>Applications open in January for 2026-2027</div>
          <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0, fontWeight: 500 }}>New membership applications for the 2026-2027 school year will open in January. Please check back here after winter break!</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: mobile ? 32 : 48, opacity: .45, pointerEvents: 'none' }}>
        {apps.map((a) => (
          <div key={a.key} style={{ border: `2.5px solid ${navy}`, boxShadow: `8px 8px 0 ${a.bg === '#fff' ? yellow : navy}` }}>
            <div style={{ background: navy, color: '#fff', padding: mobile ? '20px 24px' : '24px 32px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ width: 48, height: 48, background: yellow, border: `2px solid rgba(255,255,255,.2)`, display: 'grid', placeItems: 'center', fontFamily: fonts.head, fontWeight: 900, fontSize: 22, flexShrink: 0 }}>
                {a.icon}
              </div>
              <div>
                <div style={{ fontFamily: fonts.head, fontWeight: 900, fontSize: mobile ? 20 : 24, textTransform: 'uppercase', letterSpacing: '-.01em' }}>{a.title}</div>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', color: yellow, marginTop: 2 }}>{a.badge}</div>
              </div>
            </div>
            <div style={{ padding: mobile ? '20px 24px' : '24px 32px', background: a.bg }}>
              <p style={{ fontSize: 15, lineHeight: 1.6, margin: 0, fontWeight: 500 }}>{a.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

Object.assign(window, {
  SmartPhoto,
  HomePage, AboutPage, SignupPage, VolunteersPage, InfoPage, ContactPage,
  LeadershipPage, RequirementsPage, SlidesPage, ApplicationsPage,
});
