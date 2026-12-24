import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import styles from './OrPage.module.css';
import portrait from './shoval-clinic.jpg';
import heroPortrait from '../../images/shoval.png';
import bg1 from './months/bg1.jpg';
import bg2 from './months/bg2.jpg';
import bg3 from './months/bg3.jpg';
import bg4 from './months/bg4.jpg';
import bg5 from './months/bg5.jpg';
import bg6 from './months/bg6.jpg';
import bg7 from './months/bg7.jpg';
import bg8 from './months/bg8.jpg';
import bg9 from './months/bg9.jpg';
import t1 from './tracks/t1.jpg';
import t2 from './tracks/t2.jpg';
import t3 from './tracks/t3.jpg';
import r1 from './reviews/r1.jpg';
import r2 from './reviews/r2.jpg';
import r3 from './reviews/r3.jpg';
import r4 from './reviews/r4.jpg';
import r5 from './reviews/r5.jpg';
import r6 from './reviews/r6.jpg';
import r7 from './reviews/r7.jpg';
import r8 from './reviews/r8.jpg';
import r9 from './reviews/r9.jpg';
import r10 from './reviews/r10.jpg';
import r11 from './reviews/r11.jpg';
import r12 from './reviews/r12.jpg';
import r13 from './reviews/r13.jpg';
import r14 from './reviews/r14.jpg';
import r15 from './reviews/r15.jpg';
import r16 from './reviews/r16.jpg';
import r17 from './reviews/r17.jpg';
import r18 from './reviews/r18.jpg';
import r19 from './reviews/r19.jpg';
import r20 from './reviews/r20.jpg';
import PrivacyPolicy from '../../components/privacy/Privacy';
import {
  nextWorkshop,
  business,
  hero,
  workshops,
  tracks,
  about,
  faq,
  closing,
  waLink,
} from './content';

/* Soft blurred photo behind each month card, January to December. */
const MONTH_BG = [
  { src: bg1 },
  { src: bg2 },
  { src: bg3 },
  { src: bg4 },
  { src: bg5 },
  { src: bg6 },
  { src: bg7 },
  { src: bg8 },
  { src: bg1, flip: true },
  { src: bg5, flip: true },
  { src: bg9 },
  { src: bg4, flip: true },
];

/* Photo on top of each track card, in the order of tracks.items. */
const TRACK_IMG = [
  { src: t1, pos: '50% 72%' },
  { src: t2, pos: '50% 35%' },
  { src: t3, pos: '50% 40%' },
];

/* Client messages Shoval picked, in her order. Shown as endless vertical
   ribbons with one fixed width, so the text is the same size in all of them. */
const REVIEWS = [
  { src: r1, w: 720, h: 610 },
  { src: r2, w: 720, h: 1283 },
  { src: r3, w: 720, h: 369 },
  { src: r4, w: 720, h: 371 },
  { src: r5, w: 720, h: 961 },
  { src: r6, w: 720, h: 622 },
  { src: r7, w: 720, h: 553 },
  { src: r8, w: 720, h: 790 },
  { src: r9, w: 720, h: 611 },
  { src: r10, w: 720, h: 580 },
  { src: r11, w: 720, h: 734 },
  { src: r12, w: 720, h: 368 },
  { src: r13, w: 720, h: 658 },
  { src: r14, w: 720, h: 478 },
  { src: r15, w: 720, h: 667 },
  { src: r16, w: 720, h: 601 },
  { src: r17, w: 720, h: 298 },
  { src: r18, w: 720, h: 1429 },
  { src: r19, w: 720, h: 391 },
  { src: r20, w: 720, h: 1002 },
];

/* Deals the messages into columns of similar total height. */
const splitReviews = (count) => {
  const cols = Array.from({ length: count }, () => ({ items: [], height: 0 }));
  REVIEWS.forEach((r) => {
    const shortest = cols.reduce((a, c) => (c.height < a.height ? c : a));
    shortest.items.push(r);
    shortest.height += r.h / r.w;
  });
  return cols;
};

const useColumnCount = () => {
  const pick = () => (window.innerWidth < 640 ? 1 : window.innerWidth < 1000 ? 2 : 3);
  const [count, setCount] = useState(pick);
  useEffect(() => {
    const onResize = () => setCount(pick());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
};

const ReviewColumns = () => {
  const count = useColumnCount();
  return (
    <div className={styles.reviewCols}>
      {splitReviews(count).map((col, c) => (
        <div
          key={`${count}-${c}`}
          className={`${styles.reviewTrack} ${c % 2 ? styles.reviewTrackDown : ''}`}
          style={{ animationDuration: `${Math.round(col.height * 14)}s` }}
        >
          {[...col.items, ...col.items].map((r, i) => (
            <img
              key={i}
              src={r.src}
              width={r.w}
              height={r.h}
              alt={i < col.items.length ? 'הודעה מלקוחה של שובל' : ''}
              aria-hidden={i >= col.items.length}
              loading="lazy"
            />
          ))}
        </div>
      ))}
    </div>
  );
};

/* Fades sections in as they enter the viewport. */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const nodes = root.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add(styles.shown));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.shown);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

const WhatsAppIcon = () => (
  <MessageCircle className={styles.waIcon} aria-hidden="true" strokeWidth={1.6} />
);

const Cta = ({ message, children, tone = 'dark', size }) => (
  <a
    className={`${styles.cta} ${tone === 'light' ? styles.ctaLight : ''} ${size === 'small' ? styles.ctaSmall : ''}`}
    href={waLink(message)}
    target="_blank"
    rel="noopener noreferrer"
  >
    <WhatsAppIcon />
    <span>{children}</span>
  </a>
);

function MonthRow({ item, index, open, onToggle, isNext }) {
  const panelId = `or-month-${index}`;
  const message = `היי שובל, אשמח לשריין מקום בסדנת ${item.month} - ${item.theme}`;
  return (
    <li className={`${styles.month} ${open ? styles.monthOpen : ''} ${isNext ? styles.monthIsNext : ''}`}>
      <span
        className={`${styles.monthBg} ${MONTH_BG[index].flip ? styles.monthBgFlip : ''}`}
        style={{ backgroundImage: `url(${MONTH_BG[index].src})` }}
        aria-hidden="true"
      />
      <button
        type="button"
        className={styles.monthHead}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className={styles.monthName}>{item.month}</span>
        <span className={styles.monthTheme}>{item.theme}</span>
        {isNext && (
          <span className={styles.monthNext}>הסדנה הקרובה</span>
        )}
        <span className={styles.plus} aria-hidden="true" />
      </button>
      <div id={panelId} className={styles.monthPanel} role="region" aria-label={`${item.month} - ${item.theme}`}>
        <div className={styles.monthPanelInner}>
          <p className={styles.monthText}>{item.text}</p>
          <Cta message={message} size="small">{workshops.monthly.cta}</Cta>
        </div>
      </div>
    </li>
  );
}

function FaqRow({ item, index, open, onToggle }) {
  const panelId = `or-faq-${index}`;
  return (
    <li className={`${styles.faqRow} ${open ? styles.faqOpen : ''}`}>
      <button
        type="button"
        className={styles.faqHead}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span>{item.q}</span>
        <span className={styles.plus} aria-hidden="true" />
      </button>
      <div id={panelId} className={styles.faqPanel} role="region" aria-label={item.q}>
        <p className={styles.faqText}>{item.a}</p>
      </div>
    </li>
  );
}

export default function OrPage() {
  const pageRef = useReveal();
  const nextIndex = Math.min(Math.max((nextWorkshop.month || 1) - 1, 0), 11);
  const [openMonth, setOpenMonth] = useState(nextIndex);
  const [openFaq, setOpenFaq] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    const prevBg = document.body.style.background;
    document.title = `${business.name} | ${business.owner}`;
    document.body.style.background = '#fbfafc';
    return () => {
      document.title = prevTitle;
      document.body.style.background = prevBg;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const next = workshops.months[nextIndex];

  return (
    <div className={styles.page} dir="rtl" lang="he" ref={pageRef}>
      <header className={`${styles.bar} ${scrolled ? styles.barSolid : ''}`}>
        <a className={styles.brand} href="#top">{business.name}</a>
        <nav className={styles.nav} aria-label="ניווט ראשי">
          <a href="#workshops">סדנאות</a>
          <a href="#tracks">מסלולים</a>
          <a href="#reviews">המלצות</a>
          <a href="#about">עליי</a>
          <a href="#faq">שאלות נפוצות</a>
        </nav>
        <a
          className={styles.barCta}
          href={waLink(hero.message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {hero.cta}
        </a>
      </header>

      <main>
        <section className={styles.hero} id="top">
          <div className={styles.heroInner}>
            <img
              className={styles.heroPortrait}
              src={heroPortrait}
              alt="שובל דעבול"
              width="415"
              height="403"
            />
            <h1 className={styles.heroTitle}>
              <span className={styles.heroLead}>{hero.title[0]}</span>
              <span className={styles.heroRest}>{hero.title[1]}</span>
            </h1>
            <p className={styles.heroText}>{hero.text}</p>
            <div className={styles.heroCta}>
              <Cta message={hero.message}>{hero.cta}</Cta>
              <a className={styles.ghost} href="#workshops">לסדנאות הקרובות</a>
            </div>
          </div>
        </section>

        <section className={styles.section} id="workshops">
          <div className={styles.wrap}>
            <div className={styles.intro} data-reveal>
              <h2 className={styles.h2}>
                {workshops.title[0]}
                <br />
                {workshops.title[1]}
              </h2>
              <p className={styles.lead}>{workshops.text}</p>
            </div>

            <div className={styles.monthly} data-reveal>
              <div className={styles.monthlyHead}>
                <div>
                  <h3 className={styles.h3}>{workshops.monthly.name}</h3>
                  <p className={styles.facts}>{workshops.monthly.facts.join(' · ')}</p>
                </div>
                <p className={styles.price}>
                  {workshops.monthly.price}
                  <span> ש"ח</span>
                </p>
              </div>

              <p className={styles.nextLine}>
                הסדנה הקרובה: {next.month}, {next.theme}
                {nextWorkshop.date ? ` · ${nextWorkshop.date}` : ''}
                {nextWorkshop.date && nextWorkshop.time ? ` · ${nextWorkshop.time}` : ''}
              </p>

              <ul className={styles.months}>
                {workshops.months.map((item, i) => (
                  <MonthRow
                    key={item.month}
                    item={item}
                    index={i}
                    isNext={i === nextIndex}
                    open={openMonth === i}
                    onToggle={() => setOpenMonth(openMonth === i ? -1 : i)}
                  />
                ))}
              </ul>
            </div>

            <div className={styles.sound} data-reveal>
              <div className={styles.soundInner}>
                <div className={styles.soundMain}>
                  <h3 className={styles.soundTitle}>{workshops.sound.title}</h3>
                  <p className={styles.soundName}>{workshops.sound.name}</p>
                  <p className={styles.soundText}>{workshops.sound.text}</p>
                  <p className={styles.soundScarcity}>{workshops.sound.scarcity}</p>
                </div>
                <div className={styles.soundSide}>
                  <div className={styles.seats} aria-hidden="true">
                    <span /><span /><span /><span /><span />
                  </div>
                  <ul className={styles.soundFacts}>
                    {workshops.sound.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className={`${styles.price} ${styles.priceLight}`}>
                    {workshops.sound.price}
                    <span> ש"ח {workshops.sound.priceNote}</span>
                  </p>
                  <Cta message={workshops.sound.message} tone="light">{workshops.sound.cta}</Cta>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sand}`} id="tracks">
          <div className={styles.wrap}>
            <div className={styles.intro} data-reveal>
              <h2 className={styles.h2}>{tracks.title}</h2>
            </div>
            <div className={styles.tracks}>
              {tracks.items.map((t, i) => (
                <article
                  className={styles.track}
                  key={t.name}
                  data-reveal
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <div className={styles.trackPhoto}>
                    <img
                      src={TRACK_IMG[i].src}
                      alt=""
                      loading="lazy"
                      style={{ objectPosition: TRACK_IMG[i].pos }}
                    />
                  </div>
                  <h3 className={styles.trackName}>{t.name}</h3>
                  <p className={styles.trackHook}>{t.hook}</p>
                  <p className={styles.trackText}>{t.text}</p>
                  <ul className={styles.includes}>
                    {t.includes.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <div className={styles.trackFoot}>
                    <p className={styles.price}>
                      {t.price}
                      <span> ש"ח</span>
                    </p>
                    <Cta message={t.message}>{t.cta}</Cta>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.reviews}`} id="reviews">
          <div className={styles.intro} data-reveal>
            <h2 className={styles.h2}>לקוחות ממליצות</h2>
          </div>
          <div data-reveal>
            <ReviewColumns />
          </div>
        </section>

        <section className={styles.section} id="about">
          <div className={`${styles.wrap} ${styles.about}`}>
            <div className={styles.aboutPhoto} data-reveal>
              <img src={portrait} alt="שובל דעבול בקליניקה" loading="lazy" width="946" height="1640" />
            </div>
            <div className={styles.aboutBody} data-reveal>
              <h2 className={styles.h2}>{about.title}</h2>
              {about.paragraphs.map((p) => (
                <p className={styles.aboutText} key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sand}`} id="faq">
          <div className={`${styles.wrap} ${styles.narrow}`}>
            <div className={styles.intro} data-reveal>
              <h2 className={styles.h2}>{faq.title}</h2>
            </div>
            <ul className={styles.faq} data-reveal>
              {faq.items.map((item, i) => (
                <FaqRow
                  key={item.q}
                  item={item}
                  index={i}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.closing}>
          <div className={styles.closingInner} data-reveal>
            <h2 className={styles.closingTitle}>{closing.title}</h2>
            <p className={styles.closingText}>{closing.text}</p>
            <Cta message={closing.message}>{closing.cta}</Cta>
          </div>
        </section>
      </main>

      <a
        className={styles.float}
        href={waLink(hero.message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="שליחת הודעה לשובל בוואטסאפ"
      >
        <MessageCircle aria-hidden="true" strokeWidth={1.7} />
      </a>

      <footer className={styles.footer}>
        <p className={styles.footerBrand}>{business.name}</p>
        <p className={styles.footerLine}>{business.owner} · {business.address}</p>
        <div className={styles.footerPrivacy}>
          <PrivacyPolicy
            ownerName="שובל דעבול"
            email="Shovalda595@gmail.com"
            phone="050-979-6362"
            domain="https://shovaldabol.co.il/"
          />
        </div>
        <p className={styles.footerCredit}>
          נבנה על ידי{' '}
          <a href="https://danielrozenblat.co.il/" target="_blank" rel="noopener noreferrer">
            דניאל רוזנבלט
          </a>
        </p>
      </footer>
    </div>
  );
}
