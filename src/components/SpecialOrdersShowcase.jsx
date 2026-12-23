import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FiHeart, FiMessageCircle } from 'react-icons/fi';
import './SpecialOrdersShowcase.css';

const WHATSAPP_NUMBER = '553196275970';

const showcaseItems = [
  {
    src: '/encomendas/bolo-andares-isadora.jpg',
    alt: 'Bolo de andares personalizado para festa de aniversário',
  },
  {
    src: '/encomendas/mini-bolos-festa.jpg',
    alt: 'Torre de mini bolos de chocolate para mesa de festa',
  },
  {
    src: '/encomendas/lembrancinha-analu.jpg',
    alt: 'Mini bolo embalado como lembrancinha personalizada',
  },
];

export default function SpecialOrdersShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);

  const total = showcaseItems.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [total]);

  const activeItem = showcaseItems[current];
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá, Monica Bolos! Gostaria de verificar a disponibilidade para uma encomenda personalizada.'
  )}`;

  return (
    <section id="encomendas-especiais" className="showcase" ref={ref}>
      <div className="showcase__container">
        {/* ── Left: text ── */}
        <motion.div
          className="showcase__text-side"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="showcase__title">Também fazemos encomendas!</h2>

          <div className="showcase__divider">
            <div className="showcase__divider-line" />
            <FiHeart className="showcase__divider-heart" />
            <div className="showcase__divider-line" />
          </div>

          <p className="showcase__body">
            Para alegrar o seu aniversário, fazemos bolos personalizados com toda a qualidade que você merece!
          </p>
          <span className="showcase__availability">(verificar disponibilidade)</span>

          <div className="showcase__actions">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="showcase__btn showcase__btn--filled"
            >
              <FiMessageCircle /> Verificar disponibilidade
            </a>
          </div>
        </motion.div>

        {/* ── Right: auto-playing photo carousel ── */}
        <motion.div
          className="showcase__carousel"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          <div className="showcase__frame">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeItem.src}
                src={activeItem.src}
                alt={activeItem.alt}
                className="showcase__img"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>
          </div>

          <div className="showcase__dots" aria-hidden="true">
            {showcaseItems.map((item, idx) => (
              <span
                key={item.src}
                className={`showcase__dot ${idx === current ? 'showcase__dot--active' : ''}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
