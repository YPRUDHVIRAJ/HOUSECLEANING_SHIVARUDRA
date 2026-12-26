import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import frontpageImage from "../images/frontpage image.png";
import livingRoomImage from "../images/living room.jpg";
import kitchenCleaningImage from "../images/kichen cleaning.jpg";
import bathroomCleaningImage from "../images/bathroom cleaning.jpg";

const services = [
  {
    slug: "kitchen-deep-cleaning",
    icon: "kitchen",
    title: "Kitchen deep cleaning",
    text: "A thorough clean for counters, cabinets, tiles and those hard-to-reach corners.",
    intro: "Bring a fresh feeling back to the heart of your home with focused care for kitchen surfaces and everyday buildup.",
    overview: "Kitchen deep cleaning gives extra attention to the places used for preparing meals, from worktops and cabinet fronts to splashbacks and floors.",
    included: ["Counters and work surfaces", "Cabinet fronts and handles", "Tiles, splashbacks and reachable fixtures", "Kitchen floor and visible buildup"],
    process: ["Discuss your kitchen and cleaning priorities", "Work through reachable surfaces and high-use areas", "Finish with a tidy floor and a final check"],
    benefits: ["Focused attention on grease-prone areas", "A cleaner-feeling food preparation space", "Service arranged around your kitchen’s needs"],
  },
  {
    slug: "bathroom-cleaning",
    icon: "bath",
    title: "Bathroom cleaning",
    text: "A fresh, detailed clean for bathroom surfaces, fittings and floor tiles.",
    intro: "Refresh your bathroom with attentive cleaning for the surfaces and fixtures used every day.",
    overview: "Bathroom cleaning focuses on visible dirt and buildup across bathroom fixtures, tile surfaces and floors, with care given to the details.",
    included: ["Sink, counter and reachable fittings", "Toilet exterior and surrounding surfaces", "Mirrors and reachable tile surfaces", "Bathroom floor and corners"],
    process: ["Review the bathroom and any priority areas", "Clean fixtures and surfaces from top to bottom", "Complete the floor and check the finished space"],
    benefits: ["A more comfortable room for everyday routines", "Extra attention to corners and fixtures", "A practical clean tailored to your bathroom"],
  },
  {
    slug: "bedroom-cleaning",
    icon: "bed",
    title: "Bedroom cleaning",
    text: "Dusting, surface care and a thoughtful refresh for your personal spaces.",
    intro: "Make your personal space feel calmer with a considered clean of bedroom surfaces and floors.",
    overview: "Bedroom cleaning refreshes the areas where dust and everyday clutter gather, helping make the room feel cared for and ready to relax in.",
    included: ["Reachable furniture and surface dusting", "Bedside tables and commonly used areas", "Visible marks on reachable surfaces", "Floor cleaning around accessible furniture"],
    process: ["Identify priority surfaces and room access", "Dust and clean reachable furnishings", "Finish with floors and a room check"],
    benefits: ["A fresher-feeling place to unwind", "Care for commonly touched surfaces", "Cleaning arranged to suit your room"],
  },
  {
    slug: "sofa-furniture-cleaning",
    icon: "sofa",
    title: "Sofa & furniture",
    text: "Careful cleaning for the furniture your family uses every day.",
    intro: "Give your everyday seating and furniture a careful refresh, with a service arranged for the material and item.",
    overview: "Sofa and furniture cleaning focuses on the visible surfaces of your chosen pieces. Cleaning methods are discussed based on the furniture material and condition.",
    included: ["Selected sofa and furniture surfaces", "Reachable seams and edges", "Cushion surfaces where suitable", "A final check of the cleaned pieces"],
    process: ["Review the furniture material and your priorities", "Agree on the pieces and suitable cleaning approach", "Clean selected surfaces and check the result"],
    benefits: ["Attention focused on your chosen furniture", "A refresh for frequently used pieces", "Care considered for the item’s material"],
  },
  {
    slug: "floor-tile-cleaning",
    icon: "floor",
    title: "Floor & tile cleaning",
    text: "Bring floors and tiles back to a clean, welcoming finish.",
    intro: "Refresh the floors you walk on every day with focused care for tile and other suitable floor surfaces.",
    overview: "Floor and tile cleaning concentrates on everyday dirt, visible marks and buildup across the floor areas you want refreshed.",
    included: ["Accessible floor areas", "Tile surfaces and reachable edges", "Visible marks and everyday dirt", "Corners and floor edges where accessible"],
    process: ["Review the floor type and areas to be cleaned", "Clear loose dirt and clean the agreed surfaces", "Check the floor and leave the area tidy"],
    benefits: ["Focused cleaning for high-use floors", "Attention to edges and corners", "A cleaner, more welcoming finish"],
  },
  {
    slug: "windows-doors-cleaning",
    icon: "window",
    title: "Windows & doors",
    text: "A careful clean for windows, frames, doors and frequently touched areas.",
    intro: "Let more light into your day with a considered clean of accessible windows, doors and their frames.",
    overview: "This service refreshes reachable glass and the surrounding frames, sills and doors, with access and scope agreed before cleaning.",
    included: ["Reachable window glass", "Frames and sills", "Door surfaces and handles", "Visible dust around accessible edges"],
    process: ["Confirm which windows and doors are in scope", "Clean reachable glass, frames and surfaces", "Review the selected areas together"],
    benefits: ["Care for the details around glass", "Cleaner-feeling entrances and touchpoints", "Scope tailored to reachable areas"],
  },
  {
    slug: "balcony-cleaning",
    icon: "balcony",
    title: "Balcony cleaning",
    text: "Clear away dust and everyday buildup from your outdoor space.",
    intro: "Make your balcony more inviting with a practical clean of accessible floors and surfaces.",
    overview: "Balcony cleaning tackles everyday dust and dirt in your outdoor area, with the work planned around the layout and access.",
    included: ["Balcony floor and accessible corners", "Reachable railings and ledges", "Visible dust and everyday buildup", "A final tidy of the cleaned area"],
    process: ["Review access, layout and priority spots", "Clean reachable surfaces and floor areas", "Check the balcony and tidy the work area"],
    benefits: ["A more comfortable outdoor corner", "Attention to floor edges and ledges", "Cleaning planned for your balcony layout"],
  },
  {
    slug: "pooja-room-cleaning",
    icon: "prayer",
    title: "Pooja room cleaning",
    text: "Respectful, attentive cleaning for your peaceful prayer space.",
    intro: "Keep your prayer space feeling calm with careful cleaning planned around your preferences.",
    overview: "Pooja room cleaning is carried out with consideration for the space and your instructions about items, surfaces and areas to avoid.",
    included: ["Reachable shelves and surfaces", "Careful dusting around the prayer area", "Floor and surrounding corners", "Items handled according to your instructions"],
    process: ["Confirm your preferences and any items to leave untouched", "Clean agreed surfaces with care", "Return the space tidy and review it with you"],
    benefits: ["Cleaning guided by your instructions", "Attentive care for a personal space", "A calmer, refreshed prayer area"],
  },
  {
    slug: "water-tank-sump-cleaning",
    icon: "tank",
    title: "Water tank & sump",
    text: "Dedicated cleaning for water tanks and sumps at your property.",
    intro: "Arrange a dedicated cleaning service for your water tank or sump, planned around the property and access available.",
    overview: "Tank and sump cleaning needs vary by size, access and condition. We discuss the property details and service requirements before arranging the work.",
    included: ["Discussing tank or sump access", "Reviewing the service area and requirements", "Cleaning scope agreed before work begins", "A final review of the completed service"],
    process: ["Share the tank or sump type and access details", "Confirm the scope and arrangements for the visit", "Complete the agreed service and review next steps"],
    benefits: ["Service planned for your property", "Scope clarified before the visit", "A dedicated option for tanks and sumps"],
  },
  {
    slug: "office-commercial-cleaning",
    icon: "office",
    title: "Office & commercial",
    text: "Reliable cleaning for workspaces, shops and commercial properties.",
    intro: "Create a cleaner, more welcoming workplace with a service planned around your premises and priorities.",
    overview: "Office and commercial cleaning can cover the agreed work areas, shared surfaces and floors, with timing and scope discussed to suit the space.",
    included: ["Work areas and reachable surfaces", "Shared touchpoints and common areas", "Floors and entrances", "Service scope based on your premises"],
    process: ["Discuss the site, access and cleaning priorities", "Agree on scope and a suitable visit time", "Clean the agreed areas and complete a final check"],
    benefits: ["Cleaning planned around your workspace", "Attention to shared and high-use areas", "A more welcoming setting for staff and visitors"],
  },
  {
    slug: "car-cleaning-at-home",
    icon: "car",
    title: "Car cleaning at home",
    text: "Have your car cleaned at home with a service arranged around your vehicle.",
    intro: "Enjoy the convenience of car cleaning at your home, with the service planned around your vehicle and priorities.",
    overview: "Car cleaning at home brings the service to your residence. We discuss your vehicle, preferred cleaning and access before confirming the scope.",
    included: ["Agreed exterior areas", "Reachable interior surfaces", "Floor mats and commonly used areas", "A final check of the cleaned vehicle"],
    process: ["Share your vehicle type and cleaning priorities", "Confirm the service scope and home access", "Clean the agreed areas and review the result"],
    benefits: ["Car cleaning at your own home", "Service arranged around your vehicle", "Scope confirmed before the visit"],
  },
];

const galleryImages = [
  {
    src: livingRoomImage,
    alt: "Clean and refreshed living room",
    label: "Living room refresh",
  },
  {
    src: kitchenCleaningImage,
    alt: "Kitchen after a deep cleaning",
    label: "Kitchen deep clean",
  },
  {
    src: bathroomCleaningImage,
    alt: "Freshly cleaned bathroom",
    label: "Bathroom refresh",
  },
];

const bookingPhone = "918121235759";
const bookingPhoneDisplay = "+91 81212 35759";

const icons = {
  kitchen: <><path d="M4 10h16M6 10v10h12V10M8 6h8v4M9 14h.01M12 14h.01M15 14h.01" /><path d="M9 6V4m3 2V3m3 3V4" /></>,
  bath: <><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3ZM6 12V6a2 2 0 0 1 4 0v1" /><path d="M8 20v1m8-1v1" /></>,
  bed: <><path d="M3 19V8m18 11v-7a2 2 0 0 0-2-2H8a5 5 0 0 0-5 5M3 15h18M7 11h3a2 2 0 0 1 2 2v2H5v-2a2 2 0 0 1 2-2Z" /></>,
  sofa: <><path d="M5 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M4 11a2 2 0 0 0-2 2v4h20v-4a2 2 0 0 0-2-2M5 17v3m14-3v3M4 14h16" /></>,
  floor: <><path d="M4 4h16v16H4zM12 4v16M4 12h16" /><path d="m7 7 2 2m6 6 2 2m0-10-2 2m-6 6-2 2" /></>,
  window: <><path d="M4 4h16v16H4zM12 4v16M4 12h16" /><path d="m7 7 2 2m6 6 2 2" /></>,
  balcony: <><path d="M4 20V8a8 8 0 0 1 16 0v12M3 12h18M7 12v8m5-8v8m5-8v8M2 20h20" /></>,
  prayer: <><path d="M12 3 9 8h6l-3-5ZM7 11h10l2 9H5l2-9Z" /><path d="M9 14h6m-3-3v9M4 8l2 2m14-2-2 2" /></>,
  tank: <><path d="M5 7h14v13H5zM4 7l2-3h12l2 3M8 11h8m-8 4h8" /><path d="M10 20v1m4-1v1" /></>,
  office: <><path d="M4 20V5h10v15M14 9h6v11M7 8h1m3 0h1m-5 4h1m3 0h1m-5 4h1m3 0h1m6-1h1m-1 3h1M2 20h20" /></>,
  car: <><path d="m5 11 1.5-4h11L19 11l2 2v5H3v-5l2-2Z" /><path d="M6.5 11h11M6 18v2m12-2v2M6 15h.01M18 15h.01" /></>,
};

function Icon({ name, className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Brand({ light = false, to = "/" }) {
  return (
    <Link className={`brand${light ? " brand-light" : ""}`} to={to} aria-label="Shivarudra home">
      <img className="brand-logo" src="/png%20shivarudra.png" alt="Shivarudra Premium House Refixing Services" />
    </Link>
  );
}

function ServiceDetailPage({ service }) {
  const bookingLink = `/?service=${service.slug}#booking`;

  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <div className="container service-detail-hero-grid">
          <div className="service-detail-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> SHIVARUDRA · ANANTAPUR</div>
            <h1>{service.title}<br /><span>Done with care.</span></h1>
            <p>{service.intro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to={bookingLink}>Book this service <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" to="/#services">Explore all services <span aria-hidden="true">→</span></Link>
            </div>
            <div className="detail-local-note"><span className="status-dot" /> Serving Anantapur and nearby areas</div>
          </div>
          <div className="detail-hero-art">
            <div className="detail-art-orbit orbit-outer" />
            <div className="detail-art-orbit orbit-inner" />
            <div className="detail-art-icon"><Icon name={service.icon} /></div>
            <span className="detail-art-kicker">A FRESHER SPACE STARTS HERE</span>
            <span className="detail-art-title">{service.title}</span>
            <span className="detail-art-spark spark-one">✳</span>
            <span className="detail-art-spark spark-two">✦</span>
          </div>
        </div>
      </section>

      <section className="detail-overview section-pad" id="overview">
        <div className="container detail-overview-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> SERVICE OVERVIEW</div>
            <h2>More than a quick clean.<br /><span>Care where it counts.</span></h2>
          </div>
          <p>{service.overview}</p>
        </div>
      </section>

      <section className="detail-included section-pad" id="included">
        <div className="container">
          <div className="eyebrow"><span className="eyebrow-line" /> WHAT’S INCLUDED</div>
          <h2>Thoughtful care for<br /><span>the details.</span></h2>
          <div className="detail-included-grid">
            {service.included.map((item, index) => (
              <article className="detail-info-card" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="detail-check">✓</div>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
          <p className="detail-scope-note">We’ll confirm the areas and access with you before arranging the service.</p>
        </div>
      </section>

      <section className="detail-process section-pad" id="process">
        <div className="container">
          <div className="eyebrow"><span className="eyebrow-line" /> HOW IT WORKS</div>
          <h2>A simple process.<br /><span>A cared-for space.</span></h2>
          <div className="detail-process-grid">
            {service.process.map((step, index) => (
              <article className="detail-process-card" key={step}>
                <span className="process-number">0{index + 1}</span>
                <div className="process-line" />
                <h3>{["We understand your needs", "We clean with care", "We check the details"][index]}</h3>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-benefits section-pad" id="why-shivarudra">
        <div className="container detail-benefits-grid">
          <div>
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> WHY SHIVARUDRA</div>
            <h2>Professional care.<br /><span>A local touch.</span></h2>
            <p>Our mission is to provide quality cleaning with reliable service and affordable pricing in Anantapur and nearby areas.</p>
          </div>
          <div className="detail-benefit-list">
            {service.benefits.map((benefit, index) => (
              <div className="detail-benefit" key={benefit}><span>0{index + 1}</span><p>{benefit}</p><b>✓</b></div>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-booking section-pad" id="book-service">
        <div className="container detail-booking-inner">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> READY FOR A REFRESH?</div>
            <h2>Let’s arrange your<br /><span>{service.title.toLowerCase()}.</span></h2>
            <p>Tell us what you need and we’ll help plan your cleaning service around your home and area.</p>
          </div>
          <div className="detail-booking-actions">
            <Link className="button button-primary" to={bookingLink}>Request this service <span aria-hidden="true">↗</span></Link>
            <a className="text-link" href={`tel:+${bookingPhone}`}>Call {bookingPhoneDisplay}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const isServicePath = location.pathname.startsWith("/services/");
  const serviceSlug = isServicePath ? location.pathname.split("/").filter(Boolean).pop() || "" : "";
  const activeService = services.find((service) => service.slug === serviceSlug);
  const homePrefix = location.pathname === "/" ? "" : "/";
  const bookingHref = activeService ? `/?service=${activeService.slug}#booking` : "#booking";
  const requestedService = services.find((service) => service.slug === new URLSearchParams(location.search).get("service"));

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
    document.title = activeService
      ? `${activeService.title} | Shivarudra`
      : "Shivarudra | Premium House Cleaning Services";
  }, [location.pathname, location.hash]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span><span className="status-dot" /> Serving at Anantapur</span>
          <a className="topline-note" href={`tel:+${bookingPhone}`}>Call us: {bookingPhoneDisplay}</a>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <Brand to={`${homePrefix}#home`} />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => { setMenuOpen(!menuOpen); setServicesOpen(false); }}>
            <span /><span /><span />
          </button>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
            <Link to={`${homePrefix}#home`} onClick={closeMenu}>Home</Link>
            <div
              className="nav-dropdown"
              onMouseEnter={() => { if (!window.matchMedia("(max-width: 768px)").matches) setServicesOpen(true); }}
              onMouseLeave={(event) => {
                if (!window.matchMedia("(max-width: 768px)").matches && !event.currentTarget.contains(document.activeElement)) setServicesOpen(false);
              }}
              onFocus={() => { if (!window.matchMedia("(max-width: 768px)").matches) setServicesOpen(true); }}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false); }}
            >
              <button
                className="nav-dropdown-toggle"
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="service-dropdown"
                onClick={() => setServicesOpen((open) => window.matchMedia("(max-width: 768px)").matches ? !open : true)}
              >
                Our services <span aria-hidden="true">⌄</span>
              </button>
              <div id="service-dropdown" className={`service-dropdown${servicesOpen ? " dropdown-open" : ""}`}>
                <Link className="service-dropdown-all" to={`${homePrefix}#services`} onClick={closeMenu}>View all services <span aria-hidden="true">→</span></Link>
                {services.map((service) => (
                  <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenu}>{service.title}</Link>
                ))}
              </div>
            </div>
            <Link to={`${homePrefix}#promise`} onClick={closeMenu}>Why Shivarudra</Link>
            <Link to={`${homePrefix}#areas`} onClick={closeMenu}>Service areas</Link>
            <Link to={bookingHref} onClick={closeMenu}>Contact</Link>
            <Link className="nav-cta" to={bookingHref} onClick={closeMenu}>Book a cleaning <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </header>

      {activeService ? <ServiceDetailPage service={activeService} /> : location.pathname !== "/" ? (
        <main className="service-not-found">
          <div className="container"><h1>Service page not found</h1><Link className="button button-primary" to="/#services">View all services <span aria-hidden="true">→</span></Link></div>
        </main>
      ) : <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR HOME, IN CARING HANDS</div>
              <h1>Come home to<br /><span>clean & calm.</span></h1>
              <p className="hero-description">Professional cleaning services for homes, kitchens, bathrooms, offices and more. Enjoy a fresher, more comfortable space without the hassle.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#booking">Book a cleaning <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="#about"><span className="play-icon" aria-hidden="true">▶</span> Get to know us</a>
              </div>
              <div className="hero-trust">
                <div className="avatar-stack" aria-hidden="true"><span>✦</span><span>✿</span><span>✓</span></div>
                <div><strong>Care in every corner</strong><small>Professional service, with a personal touch</small></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <img src={frontpageImage} alt="A bright, freshly cleaned home interior" />
                <div className="photo-shade" />
              </div>
              <div className="visual-tag"><span className="tag-sparkle">✳</span><span><strong>Fresh starts here</strong><small>Let us handle the mess</small></span></div>
              <div className="round-stamp"><span>SHIVARUDRA</span><strong>HOME<br />HAPPINESS</strong><i>✦</i></div>
              <div className="photo-caption"><span className="caption-dot" /> CLEAN HOME, HAPPY HEART</div>
            </div>
          </div>
          <div className="hero-leaf leaf-one" aria-hidden="true">✳</div>
          <div className="hero-leaf leaf-two" aria-hidden="true">✦</div>
        </section>

        <section className="promise-strip" aria-label="Our promise">
          <div className="container promise-grid">
            <div className="promise-item"><span className="promise-icon"><Icon name="office" /></span><span><strong>Professional care</strong><small>Thoughtful, thorough cleaning</small></span></div>
            <div className="promise-item"><span className="promise-icon"><Icon name="prayer" /></span><span><strong>Reliable service</strong><small>Here when your home needs us</small></span></div>
            <div className="promise-item"><span className="promise-icon price-icon">₹</span><span><strong>Affordable pricing</strong><small>Quality care, fair value</small></span></div>
            <div className="promise-item"><span className="promise-icon"><Icon name="balcony" /></span><span><strong>Local & nearby</strong><small>Proudly serving our community</small></span></div>
          </div>
        </section>

        <section className="gallery-section" aria-labelledby="gallery-title">
          <div className="container">
            <div className="gallery-heading">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE MORE ROOM TO BREATHE</div>
                <h2 id="gallery-title">Fresh spaces.<br /><span>Feel-good days.</span></h2>
              </div>
              <p>From the kitchen to your favorite corner, we help make the spaces you live in feel cared for.</p>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <figure className={`gallery-card gallery-card-${index + 1}`} key={image.label}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <figcaption><span>0{index + 1}</span>{image.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> A CLEAN FOR EVERY CORNER</div><h2>Care that covers<br /><span>your whole home.</span></h2></div>
              <p>From the everyday essentials to a proper deep clean, we bring the right care to every space.</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <Link className="service-card" key={service.title} to={`/services/${service.slug}`}>
                  <div className={`service-icon icon-tone-${index % 4}`}><Icon name={service.icon} /></div>
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span aria-hidden="true" className="card-arrow">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-grid">
            <div className="about-image-wrap">
              <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=85" alt="Cleaning supplies ready for a home refresh" />
              <div className="about-sticker"><span>✳</span><strong>GOOD CARE.<br />GOOD ENERGY.</strong></div>
            </div>
            <div className="about-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</div>
              <h2>We believe a clean home makes room for <span>happier moments.</span></h2>
              <p>Shivarudra Premium House Refixing Services is your trusted destination for professional house cleaning and deep cleaning solutions. We bring professional care, dependable service and affordable pricing to homes and businesses in our community.</p>
              <p>Our mission is simple: make it easier for you to enjoy a fresher, healthier and happier space.</p>
              <a className="text-link about-link" href="#booking">Talk to our cleaning team <span aria-hidden="true">→</span></a>
              <div className="about-signoff"><span className="signoff-mark">✳</span><span><strong>SHIVARUDRA</strong><small>We clean all, for a healthier & happier home.</small></span></div>
            </div>
          </div>
        </section>

        <section className="why-section section-pad" id="promise">
          <div className="container why-grid">
            <div className="why-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> WHY SHIVARUDRA?</div>
              <h2>Professional cleaning.<br /><span>Done with care.</span></h2>
              <p>Your home deserves more than a quick clean. Our mission is to deliver quality cleaning with professional care, reliable service and affordable pricing.</p>
              <a className="button button-primary" href="#booking">Book your cleaning <span aria-hidden="true">↗</span></a>
            </div>
            <div className="why-list">
              <article><span>01</span><div><h3>Reliable service that respects your time</h3><p>We make arranging a clean straightforward and convenient.</p></div><b>✓</b></article>
              <article><span>02</span><div><h3>Attention to the details</h3><p>From corners to floors, we care about the whole space.</p></div><b>✓</b></article>
              <article><span>03</span><div><h3>Professional care for a fresher home</h3><p>Cleaning solutions for the rooms and surfaces you use every day.</p></div><b>✓</b></article>
              <article><span>04</span><div><h3>Local team, nearby service</h3><p>Proud to serve Mudigubba, Gunjepalle, Anantapur and nearby areas.</p></div><b>✓</b></article>
            </div>
          </div>
        </section>

        <section className="service-area-section section-pad" id="areas">
          <div className="container area-inner">
            <div className="area-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> YOUR LOCAL CLEANING TEAM</div>
              <h2>Nearby homes.<br /><span>Brighter days.</span></h2>
              <p>We bring dependable cleaning care to homes and businesses in Mudigubba, Gunjepalle, Anantapur and nearby areas.</p>
              <a className="button button-light" href="#booking">Ask about your area <span aria-hidden="true">→</span></a>
            </div>
            <div className="area-map" aria-label="Service locations">
              <div className="map-ring ring-one" /><div className="map-ring ring-two" /><div className="map-ring ring-three" />
              <span className="map-route route-one" /><span className="map-route route-two" />
              <div className="map-pin pin-main"><span>✳</span></div>
              <div className="map-label label-mudigubba"><i />Mudigubba</div>
              <div className="map-label label-gunjepalle"><i />Gunjepalle</div>
              <div className="map-label label-anantapur"><i />Anantapur</div>
              <span className="map-caption">AND NEARBY AREAS</span>
            </div>
          </div>
        </section>

        <section className="booking-section section-pad" id="booking">
          <div className="container booking-grid">
            <div className="booking-copy">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> SHIVARUDRA · LOCAL CLEANING CARE</div>
              <h2>Your home deserves<br /><span>a fresh start.</span></h2>
              <p>Tell us what you need cleaned and we’ll help you arrange a service in Mudigubba, Gunjepalle, Anantapur or nearby.</p>
              <div className="booking-contact">
                <span className="contact-icon" aria-hidden="true">↗</span>
                <div><small>Call or WhatsApp us</small><a href={`tel:+${bookingPhone}`}>{bookingPhoneDisplay}</a></div>
              </div>
              <a className="whatsapp-link" href={`https://wa.me/${bookingPhone}`} target="_blank" rel="noreferrer">Chat with Shivarudra on WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
            <form className="booking-form" onSubmit={(event) => {
              event.preventDefault();
              const details = new FormData(event.currentTarget);
              const hour = new Date().getHours();
              const greeting = hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
              const message = [
                `Good ${greeting}, Shivarudra! I would like to enquire about a cleaning service.`,
                `Name: ${details.get("name")}`,
                `Phone: ${details.get("phone")}`,
                `Service: ${details.get("service")}`,
                `Preferred date: ${details.get("date") || "Flexible"}`,
                `Address / area: ${details.get("area")}`,
                `Additional details: ${details.get("notes") || "None"}`,
              ].join("\n");
              window.open(`https://wa.me/${bookingPhone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
            }}>
              <h3>Tell us what you need</h3>
              <p>We’ll prepare your request in WhatsApp so you can send it to us.</p>
              <div className="form-row">
                <label>Your name<input name="name" type="text" autoComplete="name" placeholder="Name" required /></label>
                <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your number" pattern="[0-9+() -]{8,16}" required /></label>
              </div>
              <div className="form-row">
                <label>Choose a service<select name="service" defaultValue={requestedService?.title || ""} required><option value="" disabled>Select a cleaning service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
                <label>Preferred date<input name="date" type="date" /></label>
              </div>
              <label>Area / address<input name="area" type="text" placeholder="Your locality" required /></label>
              <label>Anything else we should know?<textarea name="notes" rows="3" placeholder="Add any useful details (optional)" /></label>
              <button className="button button-primary form-submit" type="submit">Continue in WhatsApp <span aria-hidden="true">↗</span></button>
              <small className="form-note">Your message opens in WhatsApp for you to review and send.</small>
            </form>
          </div>
        </section>

        <section className="closing-cta">
          <div className="container closing-inner">
            <span className="closing-spark" aria-hidden="true">✳</span>
            <div><div className="eyebrow"><span className="eyebrow-line" /> READY FOR A REFRESH?</div><h2>Let’s make your space <span>feel like new.</span></h2></div>
            <a className="button button-primary" href="#booking">Book a cleaning <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>}

      <footer className="site-footer">
        <div className="container footer-main">
        <div className="footer-brand"><Brand light to={`${homePrefix}#home`} /><p>Professional cleaning for a healthier, happier home.</p><a className="footer-phone" href={`tel:+${bookingPhone}`}>{bookingPhoneDisplay}</a></div>
        <div className="footer-links"><strong>EXPLORE</strong><Link to={`${homePrefix}#home`}>Home</Link><Link to={`${homePrefix}#services`}>Our services</Link><Link to={`${homePrefix}#promise`}>Why Shivarudra</Link><Link to={bookingHref}>Book a cleaning</Link></div>
        <div className="footer-links"><strong>OUR SERVICES</strong><Link to="/services/kitchen-deep-cleaning">Kitchen deep cleaning</Link><Link to="/services/sofa-furniture-cleaning">Sofa & furniture care</Link><Link to="/services/office-commercial-cleaning">Office & commercial</Link><Link to="/services/water-tank-sump-cleaning">Water tank & sump</Link></div>
        <div className="footer-links footer-location"><strong>PROUDLY SERVING</strong><span>Mudigubba</span><span>Gunjepalle</span><span>Anantapur & nearby areas</span><a className="footer-whatsapp" href={`https://wa.me/${bookingPhone}`} target="_blank" rel="noreferrer">WhatsApp us ↗</a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Shivarudra Premium House Refixing Services</span><span>We clean all, for a healthier & happier home. <b>✳</b></span></div>
      </footer>
    </>
  );
}

export default App;
