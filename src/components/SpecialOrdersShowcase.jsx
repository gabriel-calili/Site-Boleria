import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiHeart, FiMessageCircle } from 'react-icons/fi';
import './SpecialOrdersShowcase.css';

const WHATSAPP_NUMBER = '553196275970';

const showcaseItems = [
  {
    src: '/encomendas/bolo-andares-isadora.jpg',
    alt: 'Bolo de andares personalizado para festa de aniversário',
    caption: 'Bolos de andares personalizados para festas e comemorações',
  },
  {
    src: '/encomendas/mini-bolos-festa.jpg',
    alt: 'Torre de mini bolos de chocolate para mesa de festa',
    caption: 'Mini bolos decorados para mesa de festa e eventos',
  },
  {
    src: '/encomendas/lembrancinha-analu.jpg',
    alt: 'Mini bolo embalado como lembrancinha personalizada',
    caption: 'Lembrancinhas personalizadas embaladas com carinho',
  },
];

export default function SpecialOrdersShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = showcaseItems.length;

  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrent((prev) => (prev + 1) % total);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const activeItem = showcaseItems[current];
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Monica Bolos! Vi a galeria de encomendas especiais no site e gostaria de verificar a disponibilidade para um pedido personalizado.'
  )}`;

  return (
    <section id="encomendas-especiais" className="showcase section-padding">
      <div className="container">
        <div className="section-title-wrapper" ref={ref}>
          <motion.span
            className="section-script-label"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
          >
            Festas & Eventos
          </motion.span>
          <motion.h2
            className="showcase__title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            Também fazemos encomendas!
          </motion.h2>
          <motion.span
            className="showcase__availability"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            (verificar disponibilidade)
          </motion.span>
          <div className="divider-dotted">
            <span className="divider-heart"><FiHeart /></span>
          </div>
          <motion.p
            className="showcase__subtitle"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Bolos de andares, mini bolos para mesa de festa e lembrancinhas personalizadas sob consulta.
          </motion.p>
        </div>

        {/* ── Exhibition Carousel ── */}
        <div
          className="showcase__carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="showcase__stage">
            <button
              type="button"
              className="showcase__arrow showcase__arrow--left"
              onClick={goPrev}
              aria-label="Foto anterior"
            >
              <FiChevronLeft size={24} />
            </button>

            <div className="showcase__frame">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="showcase__img"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="showcase__arrow showcase__arrow--right"
              onClick={goNext}
              aria-label="Próxima foto"
            >
              <FiChevronRight size={24} />
            </button>
          </div>

          <div className="showcase__caption-bar">
            <p className="showcase__caption">{activeItem.caption}</p>
            <span className="showcase__counter">
              {current + 1} / {total}
            </span>
          </div>

          {/* Thumbnails */}
          <div className="showcase__thumbs" role="tablist" aria-label="Selecionar foto da galeria">
            {showcaseItems.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={idx === current}
                aria-label={item.alt}
                className={`showcase__thumb ${idx === current ? 'showcase__thumb--active' : ''}`}
                onClick={() => setCurrent(idx)}
              >
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>

          <div className="showcase__cta-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="showcase__cta"
            >
              <FiMessageCircle size={18} />
              <span>Verificar disponibilidade no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
