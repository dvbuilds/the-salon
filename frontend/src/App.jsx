import React, { useState, useEffect } from 'react';
import {
  Scissors,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Star,
  ArrowUpRight,
  Menu,
  Award,
  ShieldCheck,
  Leaf,
  Users,
  Send,
  Maximize2,
  Navigation,
  Gift
} from 'lucide-react';
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from 'react-icons/fa';

/* ---------------------------------------------------------------------------
   SALON DETAILS  (edit phone / email / hours here - used across the whole page)
--------------------------------------------------------------------------- */
const SALON = {
  name: 'The Salon Unisex',
  tagline: 'Hair, Grooming & Skin Studio',
  addressLines: [
    'Raj Kumar, 118, Rajkumar Mukherjee Rd,',
    'near TATI PARA, Tantipara, Neogipara,',
    'MORE, Ashokgarh, Baranagar,',
    'West Bengal 700035'
  ],
  fullAddress:
    'Raj Kumar, 118, Rajkumar Mukherjee Rd, near TATI PARA, Tantipara, Neogipara, MORE, Ashokgarh, Baranagar, West Bengal 700035',
  // TODO: replace these placeholders with the real contact details
  phoneDisplay: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  email: 'hello@thesalonunisex.com',
  hours: [
    { days: 'Mon – Sat', time: '10:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 6:00 PM' }
  ]
};

const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  SALON.fullAddress
)}&output=embed`;
const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SALON.fullAddress
)}`;

const IMAGES = {
  heroStylist:
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85',
  salonInteriorCircle:
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80',
  aboutMain:
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85',
  aboutSecondary:
    'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=700&q=80',
  avatars: [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80'
  ],
  services: {
    coutureCut:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    balayage:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    bespokeBarber:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    hotTowelShave:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    botanicalFacial:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    scalpTherapy:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80'
  },
  gallery: [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85',
      title: 'Sharp Bob & Silk Gloss',
      category: 'Hair Artistry'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
      title: 'Tailored Crop & Beard Sculpt',
      category: 'Precision Grooming'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
      title: 'Dimensional Champagne Balayage',
      category: 'Colour Studio'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
      title: 'Luminous Glow Facial',
      category: 'Skin Rituals'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85',
      title: 'Evening Waves & Styling',
      category: 'Hair Artistry'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
      title: 'Hot-Towel Shave Ritual',
      category: 'Precision Grooming'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85',
      title: 'Our Styling Studio',
      category: 'Studio Atmosphere'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85',
      title: 'Head Spa & Scalp Therapy',
      category: 'Skin Rituals'
    }
  ]
};

// Prices are in Indian Rupees (INR) - placeholders, update with your real rate card.
const SERVICES_DATA = [
  {
    id: 'couture-cut',
    name: 'Signature Cut & Blowout',
    category: 'Hair & Styling',
    duration: '60 Min',
    price: 450,
    image: IMAGES.services.coutureCut,
    description:
      'Face-framing haircut, refreshing scalp cleanse and a smooth signature blowout tailored to your natural texture.'
  },
  {
    id: 'bespoke-barber',
    name: 'Executive Cut & Beard Sculpt',
    category: 'Precision Grooming',
    duration: '50 Min',
    price: 350,
    image: IMAGES.services.bespokeBarber,
    description:
      'Scissor-over-comb haircut paired with razor beard detailing, oil conditioning and a steamed towel finish.'
  },
  {
    id: 'dimensional-balayage',
    name: 'Silk Balayage & Gloss',
    category: 'Hair & Styling',
    duration: '150 Min',
    price: 3500,
    image: IMAGES.services.balayage,
    description:
      'Hand-painted sunlit dimension using bond-building colour and a mirror-shine gloss finish.'
  },
  {
    id: 'botanical-facial',
    name: 'Radiance Glow Facial',
    category: 'Skin & Glow Rituals',
    duration: '75 Min',
    price: 1800,
    image: IMAGES.services.botanicalFacial,
    description:
      'Lymphatic facial massage, gentle resurfacing and hydrating infusion for instant, healthy-looking skin.'
  },
  {
    id: 'royal-shave',
    name: 'Hot-Towel Razor Shave',
    category: 'Precision Grooming',
    duration: '45 Min',
    price: 300,
    image: IMAGES.services.hotTowelShave,
    description:
      'Steam towel preparation, rich lather, precision straight-razor shave and a cooling soothing finish.'
  },
  {
    id: 'head-spa',
    name: 'Botanical Head Spa',
    category: 'Skin & Glow Rituals',
    duration: '60 Min',
    price: 1500,
    image: IMAGES.services.scalpTherapy,
    description:
      'Deep-cleansing scalp therapy, acupressure massage and nourishment to restore hair vitality and calm.'
  }
];

// NOTE: These are SAMPLE testimonials for the prototype. Replace them with
// real feedback from your own clients (with their permission) before launch.
const TESTIMONIALS = [
  {
    id: 0,
    name: 'Sample Guest One',
    role: 'Placeholder review',
    avatar: IMAGES.avatars[0],
    rating: 5,
    quote:
      'Sample text: a calm, friendly studio with a thoughtful consultation before every service. Replace this with a real client review.'
  },
  {
    id: 1,
    name: 'Sample Guest Two',
    role: 'Placeholder review',
    avatar: IMAGES.avatars[1],
    rating: 5,
    quote:
      'Sample text: a sharp haircut and a clean beard trim, with no shortcuts taken. Replace this with a real client review.'
  },
  {
    id: 2,
    name: 'Sample Guest Three',
    role: 'Placeholder review',
    avatar: IMAGES.avatars[2],
    rating: 5,
    quote:
      'Sample text: hair and skin care under one roof, and appointments that start on time. Replace this with a real client review.'
  },
  {
    id: 3,
    name: 'Sample Guest Four',
    role: 'Placeholder review',
    avatar: IMAGES.avatars[3],
    rating: 5,
    quote:
      'Sample text: easy booking and a relaxing head spa after a long week. Replace this with a real client review.'
  }
];

const FAQ_DATA = [
  {
    question: 'How does the 40% First-Visit Offer work?',
    answer:
      'New guests enjoy 40% off any single hair, grooming or skin service on their first visit. Select "Apply 40% First-Visit Offer" in the booking form below or mention it at reception when you arrive.'
  },
  {
    question: 'Do you include a consultation before every service?',
    answer:
      'Yes. Every appointment begins with a complimentary 10-to-15 minute one-on-one consultation where your stylist evaluates hair type, face shape, skin needs and lifestyle before planning your service.'
  },
  {
    question: 'What kind of hair and skin products do you use?',
    answer:
      'We choose gentle, high-performance products suited to Indian hair and skin, and our colour services include bond protection. Tell us about any allergies or sensitivities when you book.'
  },
  {
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'Please give us at least 24 hours’ notice if you need to reschedule or cancel so we can offer the slot to other guests. Late changes may incur a reserved-time fee.'
  },
  {
    question: 'Do you offer bridal or group bookings?',
    answer:
      'Yes. We can host bridal parties, groom-and-groomsmen grooming mornings and group visits. Use the Contact section below to speak with our team about a custom package.'
  },
  {
    question: 'What hygiene protocols do you follow?',
    answer:
      'Combs, shears and metal tools are sanitised and sterilised between every client, and we use fresh linens and disposable items for each guest.'
  }
];

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM'
];

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' }
];

const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// Local-date YYYY-MM-DD (toISOString() would return the UTC date and can be off by a day)
const getLocalDateStr = () => {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

const formatDisplayDate = (str) => {
  if (!str) return '';
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

// Image with a graceful fallback so a dead link never leaves a blank hole in the layout
function SmartImg({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-[#EFE4DA] to-[#D8C5B2] flex items-center justify-center`}
      >
        <Scissors className="w-8 h-8 text-[#B89365]/70 -rotate-45" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All Services');
  const [activeTestimonial, setActiveTestimonial] = useState(2);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const emptyBooking = {
    name: '',
    phone: '',
    email: '',
    service: SERVICES_DATA[0].name,
    date: '',
    time: '11:30 AM',
    applyPromo: false,
    notes: ''
  };
  const [bookingForm, setBookingForm] = useState(emptyBooking);
  const [bookingErrors, setBookingErrors] = useState({});
  const [bookingSubmitted, setBookingSubmitted] = useState(null);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lightbox: keyboard navigation + lock background scroll while open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) => (prev + 1) % IMAGES.gallery.length);
      if (e.key === 'ArrowLeft')
        setLightboxIndex(
          (prev) => (prev - 1 + IMAGES.gallery.length) % IMAGES.gallery.length
        );
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookSpecificService = (serviceName, withPromo = false) => {
    setBookingSubmitted(null);
    setBookingForm((prev) => ({
      ...prev,
      service: serviceName || prev.service,
      applyPromo: withPromo ? true : prev.applyPromo
    }));
    scrollToSection('book');
  };

  const filteredServices =
    activeCategory === 'All Services'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === activeCategory);

  const todayStr = getLocalDateStr();

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!bookingForm.name.trim() || bookingForm.name.trim().length < 2)
      errors.name = 'Please enter your full name.';
    if (bookingForm.phone.replace(/\D/g, '').length < 7)
      errors.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingForm.email.trim()))
      errors.email = 'Please enter a valid email address.';
    if (!bookingForm.service) errors.service = 'Please select a service.';
    if (!bookingForm.date) errors.date = 'Please choose your preferred date.';
    else if (bookingForm.date < todayStr)
      errors.date = 'Please choose today or a future date.';
    if (!bookingForm.time) errors.time = 'Please choose a preferred time slot.';

    setBookingErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const selectedServiceObj = SERVICES_DATA.find(
      (s) => s.name === bookingForm.service
    );
    const basePrice = selectedServiceObj ? selectedServiceObj.price : 0;
    const finalPrice = bookingForm.applyPromo
      ? Math.round(basePrice * 0.6)
      : basePrice;

    setBookingSubmitted({
      referenceId: `TSU-${Math.floor(100000 + Math.random() * 900000)}`,
      ...bookingForm,
      basePrice,
      finalPrice
    });
    // Clear the form for the next booking (the receipt keeps its own copy)
    setBookingForm({ ...emptyBooking });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!contactForm.name.trim()) errors.name = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim()))
      errors.email = 'Valid email is required.';
    if (
      contactForm.phone.trim() &&
      contactForm.phone.replace(/\D/g, '').length < 7
    )
      errors.phone = 'Enter a valid phone number or leave blank.';
    if (!contactForm.message.trim() || contactForm.message.trim().length < 10)
      errors.message = 'Please enter a message of at least 10 characters.';

    setContactErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setContactSent(true);
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  const headerSolid = scrolled || mobileMenuOpen;

  return (
    <div className="min-h-screen bg-[#FAF6F3] text-[#1C1B1A] selection:bg-[#B89365] selection:text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        html {
          scroll-behavior: smooth;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        section[id] { scroll-margin-top: 72px; }
        .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float-slow { animation: floatSlow 5s ease-in-out infinite; }
        .animate-float-delayed { animation: floatSlow 6s ease-in-out 1.5s infinite; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .animate-float-slow, .animate-float-delayed { animation: none; }
        }
      `}</style>

      {/* ============================ HEADER ============================ */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          headerSolid
            ? 'bg-[#FAF6F3]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(28,27,26,0.06)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label={`${SALON.name} home`}
          >
            <span className="w-9 h-9 rounded-full bg-[#B89365]/15 border border-[#B89365]/40 flex items-center justify-center text-[#B89365] group-hover:bg-[#B89365] group-hover:text-white transition-colors flex-shrink-0">
              <Scissors className="w-4 h-4 -rotate-45" />
            </span>
            <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-[#B89365] whitespace-nowrap">
              {SALON.name}
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#3A3633]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative py-1 hover:text-[#B89365] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#B89365] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection('book')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B89365] hover:bg-[#A47F52] text-white text-sm font-medium shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <span>Book Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg border border-[#1C1B1A]/15 text-[#1C1B1A] hover:bg-[#1C1B1A]/5 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF6F3] border-b border-[#E6DCD3] px-6 pt-4 pb-6 shadow-xl">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left py-3 text-base font-medium text-[#1C1B1A] hover:text-[#B89365] border-b border-[#E6DCD3]/60"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('book')}
                className="mt-3 w-full py-3 rounded-lg bg-[#B89365] text-white font-medium text-center shadow-sm"
              >
                Book an Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ============================== HERO ============================== */}
      <section
        id="home"
        className="relative pt-28 sm:pt-32 pb-16 lg:pb-24 bg-gradient-to-b from-[#F5ECE6] via-[#F7EFEA] to-[#FAF6F3] overflow-hidden"
      >
        <div className="pointer-events-none absolute top-16 left-1/4 w-96 h-96 rounded-full bg-[#B89365]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#7C826B]/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative">
          {/* Masthead heading */}
          <div className="text-center max-w-4xl mx-auto">
            <p className="inline-flex items-center justify-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#8A6D4B] font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Unisex Hair, Grooming & Skin Studio · Baranagar</span>
            </p>
            <h1 className="font-editorial font-bold text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.5rem] leading-[0.95] tracking-[-0.02em] text-[#1C1B1A]">
              The Salon{' '}
              <span className="italic font-semibold text-[#9E7B4F]">Unisex</span>
            </h1>
            <p className="mt-5 text-[#544E4A] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Precision hair artistry, bespoke grooming and luminous skin rituals
              for everyone, crafted with care, style and a little quiet luxury.
            </p>
          </div>

          {/* 3-column stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center mt-12 relative z-10">
            {/* Left */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8 w-full">
                <button
                  onClick={() => scrollToSection('book')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#B89365] hover:bg-[#A37E51] text-white font-medium text-sm sm:text-base shadow-[0_10px_25px_rgba(184,147,101,0.32)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book an Appointment</span>
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/85 hover:bg-white text-[#1C1B1A] border border-[#1C1B1A]/15 font-medium text-sm sm:text-base hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>Explore Services</span>
                </button>
              </div>

              <div className="animate-float-slow bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-[0_16px_40px_rgba(28,27,26,0.07)] border border-[#EDE3DA] max-w-[280px] text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <Users className="w-5 h-5 text-[#B89365]" />
                  <span className="text-sm font-semibold text-[#1C1B1A]">
                    Walk-ins Welcome
                  </span>
                </div>
                <p className="text-xs text-[#6B645E] leading-relaxed">
                  Men, women and kids: book ahead for your favourite slot or drop
                  in when you are nearby.
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#F2EAE3] flex items-center gap-1 text-[#B89365]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-[#B89365]" />
                  ))}
                  <span className="text-[11px] font-semibold text-[#1C1B1A] ml-1.5">
                    Loved by our guests
                  </span>
                </div>
              </div>
            </div>

            {/* Center portrait */}
            <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-[340px] sm:max-w-[390px]">
                <div className="relative rounded-t-[190px] rounded-b-[28px] overflow-hidden shadow-[0_24px_60px_rgba(28,27,26,0.16)] border-[6px] border-white bg-[#E9DDD4] aspect-[4/5]">
                  <SmartImg
                    src={IMAGES.heroStylist}
                    alt="Stylist crafting a precision haircut"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A]/35 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="animate-float-delayed absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 bg-[#727961]/95 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {IMAGES.avatars.slice(0, 3).map((avatar, i) => (
                      <SmartImg
                        key={i}
                        src={avatar}
                        alt="Salon guest"
                        className="w-7 h-7 rounded-full object-cover ring-2 ring-[#727961]"
                      />
                    ))}
                  </div>
                  <div className="leading-tight">
                    <div className="text-sm font-bold tracking-tight">Hair · Skin</div>
                    <div className="text-[10px] uppercase tracking-wider text-white/85">
                      Grooming
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-8 order-3">
              <div className="text-center lg:text-right">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1B1A] leading-snug">
                  Where Beauty Meets
                  <span className="block italic text-[#9E7B4F]">Confidence</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#6B645E] mt-2 max-w-xs mx-auto lg:ml-auto lg:mr-0">
                  Hair styling, razor barbering and skin therapies in Baranagar,
                  Kolkata.
                </p>
              </div>

              <div className="w-full sm:max-w-[310px] relative pt-12">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#FAF6F3] shadow-lg absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-[#2A2827]">
                  <SmartImg
                    src={IMAGES.salonInteriorCircle}
                    alt="Salon interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#1E1D1C] text-white rounded-3xl pt-16 pb-6 px-6 text-center shadow-[0_20px_50px_rgba(28,27,26,0.22)] border border-white/10">
                  <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#C8A476] font-semibold mb-1">
                    New Guest Privilege
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                    40% Offer
                  </h3>
                  <p className="text-xs text-white/75 leading-relaxed mb-4">
                    Enjoy your first hair, grooming or facial service with 40% off.
                  </p>
                  <button
                    onClick={() => handleBookSpecificService(SERVICES_DATA[0].name, true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#B89365] hover:bg-[#C8A476] text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Claim First-Visit Offer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== ABOUT ============================== */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 rounded-2xl overflow-hidden shadow-lg aspect-[3/4] bg-[#F5ECE6]">
                  <SmartImg
                    src={IMAGES.aboutMain}
                    alt="Stylist working with a client in a bright studio"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="bg-[#FAF6F3] border border-[#EAE0D7] rounded-2xl p-5">
                    <Award className="w-7 h-7 text-[#B89365] mb-2" />
                    <div className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1B1A] leading-tight">
                      Expert Care
                    </div>
                    <p className="text-xs text-[#6B645E] mt-1">
                      Hairdressing, barbering and skin artistry under one roof.
                    </p>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/5] bg-[#F5ECE6]">
                    <SmartImg
                      src={IMAGES.aboutSecondary}
                      alt="Precision styling detail"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block text-xs uppercase tracking-[0.24em] text-[#B89365] font-semibold mb-3">
                Our Story & Philosophy
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#1C1B1A] leading-[1.08] mb-6">
                Crafting Confidence & Style
              </h2>
              <p className="text-[#544E4A] text-base leading-relaxed mb-5">
                <strong className="text-[#1C1B1A]">{SALON.name}</strong> in
                Baranagar is a relaxed, welcoming space where modern hair design,
                classic barbering and skin care come together for men, women and
                kids alike.
              </p>
              <p className="text-[#544E4A] text-base leading-relaxed mb-8">
                Every visit starts with listening: your face shape, hair texture and
                skin needs shape a look that grows out beautifully long after you
                leave the chair.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9">
                <div className="p-4 rounded-xl bg-[#FAF6F3] border border-[#EDE3DA]">
                  <Scissors className="w-5 h-5 text-[#B89365] mb-2.5" />
                  <h3 className="font-semibold text-sm text-[#1C1B1A] mb-1">Bespoke Craft</h3>
                  <p className="text-xs text-[#6B645E] leading-relaxed">
                    Cuts and colour tailored to your features.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF6F3] border border-[#EDE3DA]">
                  <Leaf className="w-5 h-5 text-[#727961] mb-2.5" />
                  <h3 className="font-semibold text-sm text-[#1C1B1A] mb-1">Gentle Products</h3>
                  <p className="text-xs text-[#6B645E] leading-relaxed">
                    Care-first formulas for hair and skin.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF6F3] border border-[#EDE3DA]">
                  <ShieldCheck className="w-5 h-5 text-[#B89365] mb-2.5" />
                  <h3 className="font-semibold text-sm text-[#1C1B1A] mb-1">Skilled Team</h3>
                  <p className="text-xs text-[#6B645E] leading-relaxed">
                    Trained stylists, barbers and skin specialists.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  onClick={() => scrollToSection('book')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#1C1B1A] hover:bg-[#32302E] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  <span>Reserve a Consultation</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C8A476]" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#B89365]/15 flex items-center justify-center text-[#B89365]">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1C1B1A]">For Everyone</div>
                    <div className="text-xs text-[#6B645E]">Unisex salon in Baranagar</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= SERVICES ============================= */}
      <section id="services" className="py-20 lg:py-28 bg-[#FAF6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.24em] text-[#B89365] font-semibold mb-3">
                Curated Menu & Pricing
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1B1A] leading-tight">
                Signature Services & Rituals
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All Services', 'Hair & Styling', 'Precision Grooming', 'Skin & Glow Rituals'].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-[#1C1B1A] text-white shadow-sm'
                        : 'bg-white text-[#544E4A] border border-[#E6DCD3] hover:border-[#B89365]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#EDE3DA] shadow-[0_10px_30px_rgba(28,27,26,0.04)] hover:shadow-[0_20px_45px_rgba(28,27,26,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-60 overflow-hidden bg-[#EFE6DF]">
                  <SmartImg
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3.5 left-3.5 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-semibold text-[#1C1B1A]">
                    {service.category}
                  </div>
                  <div className="absolute bottom-3.5 right-3.5 bg-[#1C1B1A]/90 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-xl font-editorial text-xl font-bold">
                    {formatINR(service.price)}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#8A6D4B] font-medium mb-2">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{service.duration}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-[#1C1B1A] mb-2.5 group-hover:text-[#9E7B4F] transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[#5E5854] leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleBookSpecificService(service.name)}
                    className="w-full py-3 px-4 rounded-xl bg-[#FAF6F3] group-hover:bg-[#B89365] text-[#1C1B1A] group-hover:text-white border border-[#E5D9CE] group-hover:border-[#B89365] text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="mt-24 pt-16 border-t border-[#E6DCD3]">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[0.24em] text-[#B89365] font-semibold">
                Guest Impressions
              </span>
              <h3 className="font-editorial text-3xl sm:text-5xl font-bold text-[#1C1B1A] mt-2">
                What Our Clients Are Saying
              </h3>
            </div>

            <div className="max-w-4xl mx-auto space-y-3">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = activeTestimonial === idx;
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveTestimonial(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveTestimonial(idx);
                      }
                    }}
                    className={`rounded-2xl transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B89365] ${
                      isActive
                        ? 'bg-[#232120] text-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(28,27,26,0.18)]'
                        : 'bg-white/80 hover:bg-white text-[#1C1B1A] px-6 py-4 border border-[#EAE0D7]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                        <SmartImg
                          src={item.avatar}
                          alt={item.name}
                          className={`rounded-xl object-cover flex-shrink-0 transition-all ${
                            isActive ? 'w-16 h-16 ring-2 ring-[#B89365]' : 'w-11 h-11 opacity-85'
                          }`}
                        />
                        <p
                          className={`text-sm leading-relaxed ${
                            isActive
                              ? 'sm:text-[15px] text-white/90 max-w-xl'
                              : 'text-[#6B645E] truncate'
                          }`}
                        >
                          “{item.quote}”
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 sm:text-right flex-shrink-0">
                        <div>
                          <div
                            className={`font-semibold text-sm ${
                              isActive ? 'text-white' : 'text-[#1C1B1A]'
                            }`}
                          >
                            {item.name}
                          </div>
                          <div className={`text-xs ${isActive ? 'text-white/65' : 'text-[#7C756F]'}`}>
                            {item.role}
                          </div>
                          {isActive && (
                            <div className="flex sm:justify-end items-center gap-1 mt-1.5 text-[#C8A476]">
                              {[...Array(item.rating)].map((_, s) => (
                                <Star key={s} className="w-3.5 h-3.5 fill-[#C8A476]" />
                              ))}
                            </div>
                          )}
                        </div>
                        <span
                          className={`font-editorial text-4xl leading-none select-none ${
                            isActive ? 'text-[#B89365]' : 'text-[#D6C9BD]'
                          }`}
                        >
                          ”
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================= GALLERY ============================= */}
      <section id="gallery" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.24em] text-[#B89365] font-semibold mb-3">
                Portfolio & Lookbook
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1B1A] leading-[1.08]">
                Our Work Speaks
                <span className="block">for Itself</span>
              </h2>
            </div>
            <p className="text-sm text-[#5E5854] max-w-sm leading-relaxed">
              Our team keeps up with modern hairdressing, grooming and skin therapy
              so you get a look you’ll love. Tap any frame to view it larger.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IMAGES.gallery.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#F5ECE6] text-left focus:outline-none focus:ring-2 focus:ring-[#B89365] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <SmartImg
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A]/85 via-[#1C1B1A]/20 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#1C1B1A] flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-white sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#D7B485] font-semibold mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-editorial text-xl font-bold leading-snug">{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1B1A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <div
            className="relative max-w-4xl w-full bg-[#242221] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-[#B89365] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + IMAGES.gallery.length) % IMAGES.gallery.length)
              }
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 hover:bg-[#B89365] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setLightboxIndex((lightboxIndex + 1) % IMAGES.gallery.length)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 hover:bg-[#B89365] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-black">
              <SmartImg
                src={IMAGES.gallery[lightboxIndex].src}
                alt={IMAGES.gallery[lightboxIndex].title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1E1D1C] text-white">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8A476] font-semibold">
                  {IMAGES.gallery[lightboxIndex].category} • {lightboxIndex + 1} /{' '}
                  {IMAGES.gallery.length}
                </span>
                <h4 className="font-editorial text-2xl font-bold">
                  {IMAGES.gallery[lightboxIndex].title}
                </h4>
              </div>
              <button
                onClick={() => {
                  setLightboxIndex(null);
                  scrollToSection('book');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#B89365] hover:bg-[#C8A476] text-white text-xs font-semibold uppercase tracking-wider transition-colors self-start sm:self-center cursor-pointer"
              >
                Book Similar Look
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =============================== FAQ =============================== */}
      <section id="faq" className="py-20 lg:py-28 bg-[#FAF6F3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.24em] text-[#B89365] font-semibold mb-3">
              Guest Concierge
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1B1A] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#5E5854]">
              Everything you need to know before your visit to {SALON.name}.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'bg-white border-[#B89365]/50 shadow-[0_12px_32px_rgba(28,27,26,0.06)]'
                      : 'bg-white/75 hover:bg-white border-[#E6DCD3]'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1B1A]">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isOpen ? 'bg-[#B89365] text-white rotate-180' : 'bg-[#FAF6F3] text-[#1C1B1A]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-3 text-sm sm:text-[15px] text-[#544E4A] leading-relaxed border-t border-[#F4ECE5]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================== CONTACT ============================== */}
      <section id="contact" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.24em] text-[#B89365] font-semibold mb-3">
              Visit Us in Baranagar
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-[#1C1B1A] mb-3">
              Get in Touch
            </h2>
            <p className="text-sm sm:text-base text-[#5E5854]">
              Questions about bridal packages, colour corrections or group bookings?
              Reach out and our team will help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Info + map */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#FAF6F3] border border-[#EDE3DA] sm:col-span-2">
                  <div className="w-10 h-10 rounded-xl bg-[#B89365]/15 text-[#B89365] flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-sm text-[#1C1B1A] mb-1">Salon Address</h3>
                  <p className="text-xs sm:text-sm text-[#5E5854] leading-relaxed">
                    {SALON.addressLines.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < SALON.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF6F3] border border-[#EDE3DA]">
                  <div className="w-10 h-10 rounded-xl bg-[#B89365]/15 text-[#B89365] flex items-center justify-center mb-3">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-sm text-[#1C1B1A] mb-1">Opening Hours</h3>
                  <p className="text-xs sm:text-sm text-[#5E5854] leading-relaxed">
                    {SALON.hours.map((h, i) => (
                      <React.Fragment key={i}>
                        {h.days}: {h.time}
                        {i < SALON.hours.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF6F3] border border-[#EDE3DA]">
                  <div className="w-10 h-10 rounded-xl bg-[#B89365]/15 text-[#B89365] flex items-center justify-center mb-3">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-sm text-[#1C1B1A] mb-1">Call Us</h3>
                  <a
                    href={SALON.phoneHref}
                    className="text-xs sm:text-sm text-[#5E5854] hover:text-[#B89365] transition-colors"
                  >
                    {SALON.phoneDisplay}
                  </a>
                  <div className="mt-3 flex items-center gap-2 text-xs text-[#5E5854]">
                    <Mail className="w-3.5 h-3.5 text-[#B89365] flex-shrink-0" />
                    <a
                      href={`mailto:${SALON.email}`}
                      className="hover:text-[#B89365] transition-colors break-all"
                    >
                      {SALON.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Real map */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E6DCD3] bg-[#F3ECE6] h-64 sm:h-72 flex-1 min-h-[16rem]">
                <iframe
                  title={`Map showing ${SALON.name}`}
                  src={MAP_EMBED_URL}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={MAP_LINK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute bottom-3.5 right-3.5 bg-white/95 hover:bg-[#1C1B1A] text-[#1C1B1A] hover:text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-md border border-[#E6DCD3] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#B89365]" />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-6 bg-[#FAF6F3] rounded-3xl p-7 sm:p-10 border border-[#EDE3DA]">
              <h3 className="font-editorial text-3xl font-bold text-[#1C1B1A] mb-2">
                Send Us a Message
              </h3>
              <p className="text-sm text-[#5E5854] mb-6">
                We aim to reply within a few business hours.
              </p>

              {contactSent ? (
                <div className="bg-white rounded-2xl p-8 border border-[#B89365]/40 text-center my-6">
                  <div className="w-14 h-14 rounded-full bg-[#727961]/15 text-[#727961] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-editorial text-2xl font-bold text-[#1C1B1A] mb-2">
                    Message Received
                  </h4>
                  <p className="text-sm text-[#5E5854] max-w-md mx-auto mb-6">
                    Thank you for contacting {SALON.name}. Our team has received your
                    note and will respond shortly.
                  </p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#1C1B1A] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-[#3A3633] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g., Ananya Sen"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2D6CB] text-sm text-[#1C1B1A] focus:outline-none focus:border-[#B89365]"
                    />
                    {contactErrors.name && <p className="text-xs text-red-600 mt-1">{contactErrors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-[#3A3633] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2D6CB] text-sm text-[#1C1B1A] focus:outline-none focus:border-[#B89365]"
                      />
                      {contactErrors.email && <p className="text-xs text-red-600 mt-1">{contactErrors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#3A3633] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2D6CB] text-sm text-[#1C1B1A] focus:outline-none focus:border-[#B89365]"
                      />
                      {contactErrors.phone && <p className="text-xs text-red-600 mt-1">{contactErrors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-wider text-[#3A3633] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      rows="4"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E2D6CB] text-sm text-[#1C1B1A] focus:outline-none focus:border-[#B89365] resize-none"
                    />
                    {contactErrors.message && <p className="text-xs text-red-600 mt-1">{contactErrors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#1C1B1A] hover:bg-[#32302E] text-white font-medium text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C8A476]" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== BOOKING ============================== */}
      <section id="book" className="py-20 lg:py-28 bg-[#1C1B1A] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#B89365]/15 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#C8A476] font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Reservation</span>
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-white leading-[1.08] mb-5">
                Book Your Appointment
              </h2>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-8">
                Reserve your chair in moments. Every appointment includes a short
                consultation so we can plan the right look for you.
              </p>

              <button
                type="button"
                role="switch"
                aria-checked={bookingForm.applyPromo}
                onClick={() =>
                  setBookingForm((prev) => ({ ...prev, applyPromo: !prev.applyPromo }))
                }
                className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer mb-8 ${
                  bookingForm.applyPromo
                    ? 'bg-[#B89365]/20 border-[#C8A476]'
                    : 'bg-white/5 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Gift className="w-5 h-5 text-[#C8A476] mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Apply 40% First-Visit Offer
                      </div>
                      <p className="text-xs text-white/70 mt-1">
                        New here? Switch on to apply 40% off your selected service.
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-11 h-6 rounded-full p-1 transition-colors flex-shrink-0 ${
                      bookingForm.applyPromo ? 'bg-[#B89365]' : 'bg-white/20'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        bookingForm.applyPromo ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </div>
                </div>
              </button>

              <ul className="space-y-3 text-xs sm:text-sm text-white/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A476] flex-shrink-0" />
                  <span>No prepayment required, pay at the salon</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A476] flex-shrink-0" />
                  <span>Free rescheduling up to 24 hours prior</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A476] flex-shrink-0" />
                  <span>Instant on-screen booking summary</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 bg-[#252322] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              {bookingSubmitted ? (
                <div className="py-4 text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#727961]/30 text-[#C5D1B0] text-xs font-semibold mb-4">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Booking Request Received</span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-2">
                    See You Soon, {bookingSubmitted.name}
                  </h3>
                  <p className="text-sm text-white/70 mb-6">
                    A summary has been prepared for{' '}
                    <span className="text-white font-medium break-all">{bookingSubmitted.email}</span>.
                  </p>

                  <div className="bg-[#1C1B1A] rounded-2xl p-6 border border-white/10 space-y-3.5 mb-7 text-left">
                    <div className="flex justify-between gap-4 text-xs border-b border-white/10 pb-3">
                      <span className="text-white/60 uppercase tracking-wider">Booking Reference</span>
                      <span className="font-mono font-bold text-[#C8A476]">{bookingSubmitted.referenceId}</span>
                    </div>
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-white/65">Service</span>
                      <span className="font-semibold text-white text-right">{bookingSubmitted.service}</span>
                    </div>
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-white/65">Date & Time</span>
                      <span className="font-semibold text-white text-right">
                        {formatDisplayDate(bookingSubmitted.date)} at {bookingSubmitted.time}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-white/65">Contact Phone</span>
                      <span className="text-white">{bookingSubmitted.phone}</span>
                    </div>
                    <div className="flex justify-between items-center gap-4 text-sm pt-3 border-t border-white/10">
                      <span className="text-white/65">
                        Estimated Total{' '}
                        {bookingSubmitted.applyPromo && (
                          <span className="ml-1.5 text-[11px] bg-[#B89365]/25 text-[#C8A476] px-2 py-0.5 rounded">
                            40% Off Applied
                          </span>
                        )}
                      </span>
                      <span className="font-editorial text-2xl font-bold text-[#C8A476]">
                        {formatINR(bookingSubmitted.finalPrice)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingSubmitted(null)}
                    className="px-6 py-3 rounded-xl bg-[#B89365] hover:bg-[#C8A476] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b-name" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                        Customer Name *
                      </label>
                      <input
                        id="b-name"
                        type="text"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C8A476]"
                      />
                      {bookingErrors.name && <p className="text-xs text-[#F28B82] mt-1">{bookingErrors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="b-phone" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="b-phone"
                        type="tel"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C8A476]"
                      />
                      {bookingErrors.phone && <p className="text-xs text-[#F28B82] mt-1">{bookingErrors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b-email" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="b-email"
                        type="email"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C8A476]"
                      />
                      {bookingErrors.email && <p className="text-xs text-[#F28B82] mt-1">{bookingErrors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="b-service" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                        Select Service *
                      </label>
                      <select
                        id="b-service"
                        value={bookingForm.service}
                        onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C8A476]"
                      >
                        {SERVICES_DATA.map((srv) => (
                          <option key={srv.id} value={srv.name}>
                            {srv.name} ({formatINR(srv.price)})
                          </option>
                        ))}
                      </select>
                      {bookingErrors.service && <p className="text-xs text-[#F28B82] mt-1">{bookingErrors.service}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b-date" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        id="b-date"
                        type="date"
                        min={todayStr}
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C8A476] [color-scheme:dark]"
                      />
                      {bookingErrors.date && <p className="text-xs text-[#F28B82] mt-1">{bookingErrors.date}</p>}
                    </div>
                    <div>
                      <label htmlFor="b-time" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                        Preferred Time Slot *
                      </label>
                      <select
                        id="b-time"
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white focus:outline-none focus:border-[#C8A476]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {bookingErrors.time && <p className="text-xs text-[#F28B82] mt-1">{bookingErrors.time}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="b-notes" className="block text-xs font-semibold uppercase tracking-wider text-white/75 mb-1.5">
                      Additional Message or Stylist Preference (Optional)
                    </label>
                    <textarea
                      id="b-notes"
                      rows="3"
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                      placeholder="Share hair length, skin sensitivities, or preferred stylist..."
                      className="w-full px-4 py-3 rounded-xl bg-[#1C1B1A] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C8A476] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-[#B89365] hover:bg-[#C8A476] text-white font-semibold text-sm sm:text-base shadow-[0_12px_30px_rgba(184,147,101,0.35)] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Appointment Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== FOOTER ============================== */}
      <footer className="bg-[#151413] text-white/80 pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10 items-start text-left">
            {/* Brand */}
            <div className="lg:col-span-4">
              <button
                onClick={() => scrollToSection('home')}
                className="flex items-center gap-2.5 mb-4 focus:outline-none cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-[#B89365]/20 border border-[#B89365]/40 flex items-center justify-center text-[#C8A476] flex-shrink-0">
                  <Scissors className="w-4 h-4 -rotate-45" />
                </span>
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#C8A476]">
                  {SALON.name}
                </span>
              </button>
              <p className="text-sm text-white/65 leading-relaxed max-w-sm mb-6">
                Where beauty meets confidence. A friendly unisex salon for hair,
                grooming and skin care in Baranagar, Kolkata.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
                  { icon: FaFacebookF, label: 'Facebook', href: 'https://facebook.com' },
                  { icon: FaYoutube, label: 'YouTube', href: 'https://youtube.com' },
                  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/' }
                ].map((social, i) => {
                  const IconComp = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#B89365] text-white/80 hover:text-white flex items-center justify-center transition-colors"
                    >
                      <IconComp className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick nav */}
            <div className="lg:col-span-3 lg:col-start-6">
              <h4 className="font-editorial text-xl font-bold text-white mb-4">Quick Navigation</h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Services & Pricing', id: 'services' },
                  { label: 'Lookbook Gallery', id: 'gallery' },
                  { label: 'Guest FAQ', id: 'faq' },
                  { label: 'Contact & Location', id: 'contact' },
                  { label: 'Book Appointment', id: 'book' }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-left text-white/65 hover:text-[#C8A476] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-2 lg:col-span-4">
              <h4 className="font-editorial text-xl font-bold text-white mb-4">Visit {SALON.name}</h4>
              <ul className="space-y-3.5 text-sm text-white/65">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C8A476] mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">{SALON.fullAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C8A476] flex-shrink-0" />
                  <a href={SALON.phoneHref} className="hover:text-[#C8A476] transition-colors">
                    {SALON.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C8A476] flex-shrink-0" />
                  <a href={`mailto:${SALON.email}`} className="hover:text-[#C8A476] transition-colors break-all">
                    {SALON.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C8A476] mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">
                    {SALON.hours.map((h) => `${h.days}: ${h.time}`).join(' • ')}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>© {new Date().getFullYear()} {SALON.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors cursor-pointer">
                Cancellation Policy
              </button>
              <button onClick={() => scrollToSection('book')} className="hover:text-[#C8A476] transition-colors cursor-pointer">
                First-Visit 40% Offer
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}