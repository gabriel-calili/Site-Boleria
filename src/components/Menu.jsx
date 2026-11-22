import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiHeart, FiPlus, FiMinus, FiX, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { getSizesForCategory, getStartingPrice, formatBRL } from '../data/pricing';
import './Menu.css';

/* ── Dados do cardápio ── */
export const categories = [
  {
    id: 'pool-cakes',
    title: 'POOL CAKES',
    subtitle: 'Bolo Piscina',
    scriptLabel: 'Irresistíveis',
    accent: 'var(--marrom-cafe)',
    coverImage: '/menu/pool-cover.jpg',
    coverAlt: 'Pool Cake sabor Sensação coberto com morangos e raspas de chocolate',
    description: 'Nossos Pool Cakes possuem uma cavidade central generosa, recheada até a borda com coberturas cremosas e caldas irresistíveis que escorrem a cada fatia.',
    flavors: [
      { name: 'Chocolate', image: '/menu/pool-chocolate.jpg', imagePosition: 'center 55%' },
      { name: 'Coração de Chocolate', image: '/menu/pool-coracao-chocolate.jpg' },
      { name: 'Churros', image: '/menu/pool-churros.jpg', imagePosition: 'center 42%' },
      { name: 'Sensação', image: '/menu/pool-sensacao.jpg' },
      { name: 'Cenoura com calda de chocolate', image: '/menu/pool-cenoura.jpg' },
      { name: 'Cenoura com calda de chocolate', image: '/menu/pool-cenoura-redondo.jpg' },
      { name: 'Abacaxi com doce de leite', image: '/menu/pool-abacaxi-doce-de-leite.jpg' },
      { name: 'Pão de mel', image: '/menu/pool-pao-de-mel.jpg' },
    ],
  },
  {
    id: 'fitness',
    title: 'FITNESS',
    scriptLabel: 'Saudável e gostoso',
    accent: 'var(--rosa-antigo)',
    coverImage: '/menu/fitness-cover.jpg',
    coverAlt: 'Bolo Fitness caseiro de aveia, banana, maçã e passas',
    description: 'Receita nutritiva e equilibrada (0 lactose, 0 açúcar e 0 glúten), preparada com aveia, frutas frescas e especiarias para quem busca afeto e sabor sem abrir mão do bem-estar.',
    flavors: [
      { name: 'Aveia com banana, maçã e passas', image: '/menu/fitness-aveia.jpg' },
    ],
  },
  {
    id: 'vulcao',
    title: 'VULCÃO',
    scriptLabel: 'O queridinho de todos',
    accent: 'var(--marrom-cafe)',
    coverImage: '/menu/vulcao-cover.jpg',
    coverAlt: 'Bolo Vulcão de cenoura fatiado com calda cremosa de chocolate escorrendo',
    description: 'Uma verdadeira explosão de sabor! Nossos bolos Vulcão e com coberturas especiais são assados com recheio cremoso em abundância que escorre espetacularmente ao cortar a primeira fatia.',
    flavors: [
      { name: 'Churros', image: '/menu/vulcao-churros.jpg' },
      { name: 'Ninho com calda de brigadeiro de ninho', image: '/menu/vulcao-ninho.jpg' },
      { name: 'Maracujá com mousse de maracujá', image: '/menu/vulcao-maracuja.jpg' },
      { name: 'Limão com mousse de limão', image: '/menu/vulcao-limao.jpg', imagePosition: 'center 70%' },
      { name: 'Prestígio', image: '/menu/vulcao-prestigio.jpg' },
      { name: '2 Amores', image: '/menu/vulcao-2-amores.jpg' },
      { name: 'Paçoca', image: '/menu/vulcao-pacoca.jpg' },
      { name: 'Cenoura com calda de chocolate', image: '/menu/vulcao-cenoura-chocolate.jpg' },
    ],
  },
  {
    id: 'broas',
    title: 'BROAS',
    scriptLabel: 'Para o café da tarde',
    accent: 'var(--rosa-antigo)',
    coverImage: '/menu/broas-cover.jpg',
    coverAlt: 'Broa caseira de fubá decorada com corações de goiabada',
    description: 'Tradição e aconchego em cada pedaço. Broas caseiras assadas com textura crocante por fora e macia por dentro, perfeitas para o café da tarde em família.',
    flavors: [
      { name: 'Milho com requeijão ou coco', image: '/menu/broa-milho-requeijao.jpg' },
      { name: 'Fubá com calda de goiabada', image: '/menu/broa-fuba-goiabada.jpg' },
      { name: 'Arroz', image: '/menu/broa-arroz.jpg' },
      { name: 'Caçarola', image: '/menu/broa-cacarola.jpg' },
    ],
  },
  {
    id: 'simples',
    title: 'SIMPLES',
    scriptLabel: 'Também temos',
    accent: 'var(--rosa-antigo)',
    coverImage: '/menu/simples-cover.jpg',
    coverAlt: 'Trio de bolos caseiros simples de cenoura, chocolate e laranja',
    coverPosition: 'center 55%',
    description: 'Bolos caseiros tradicionais, fofinhos e aromáticos. Preparados de forma artesanal, resgatando a essência e o carinho das receitas de família.',
    flavors: [
      { name: 'Cenoura sem calda', image: '/menu/simples-cenoura.jpg' },
      { name: 'Laranja', image: '/menu/simples-laranja.jpg' },
      { name: 'Limão', image: '/menu/simples-limao.jpg', imagePosition: 'center 72%' },
      { name: 'Coco com calda de beijinho', image: '/menu/simples-coco-beijinho.jpg' },
      { name: 'Chocolate com calda de chocolate', image: '/menu/simples-chocolate-calda.jpg', imagePosition: 'center 55%' },
      { name: 'Laranja com calda de chocolate', image: '/menu/simples-laranja-chocolate.jpg' },
      { name: 'Chocolate', image: '/menu/simples-chocolate.jpg' },
      { name: 'Maracujá', image: '/menu/simples-maracuja.jpg' },
      { name: 'Coco', image: '/menu/simples-coco.jpg' },
    ],
  },
  {
    id: 'sobremesas',
    title: 'SOBREMESAS',
    subtitle: 'Somente por encomenda',
    scriptLabel: 'Doces na travessa',
    accent: 'var(--marrom-cafe)',
    coverImage: '/menu/sobremesas-cover.jpg',
    coverAlt: 'Sobremesa na travessa de Ninho com morango e chocolate',
    description: 'Sobremesas cremosas preparadas na travessa com camadas generosas de recheio e frutas frescas. Disponíveis exclusivamente por encomenda.',
    flavors: [
      { name: 'Ninho com morango e chocolate', image: '/menu/sobremesa-ninho-morango.jpg' },
      { name: 'Chocolate com maracujá', image: '/menu/sobremesa-chocolate-maracuja.jpg' },
    ],
  },
];

function SizePickerModal({ selection, onClose }) {
  const { addItem } = useCart();
  const sizes = selection ? getSizesForCategory(selection.categoryId) : [];
  const [selectedSizeId, setSelectedSizeId] = useState('M');
  const [qty, setQty] = useState(1);

  if (!selection) return null;

  const activeSize = sizes.find((s) => s.id === selectedSizeId) || sizes[0];
  const subtotal = activeSize.price * qty;

  const handleConfirm = () => {
    addItem({
      categoryId: selection.categoryId,
      categoryTitle: selection.categoryTitle,
      flavorName: selection.flavor.name,
      image: selection.flavor.image,
      sizeId: activeSize.id,
      qty,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="size-modal__backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="size-modal"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`Escolher tamanho para ${selection.flavor.name}`}
        >
          <button
            type="button"
            className="size-modal__close"
            onClick={onClose}
            aria-label="Fechar"
          >
            <FiX size={18} />
          </button>

          <div className="size-modal__header">
            {selection.flavor.image && (
              <img
                src={selection.flavor.image}
                alt={selection.flavor.name}
                className="size-modal__img"
              />
            )}
            <div>
              <span className="size-modal__cat">{selection.categoryTitle}</span>
              <h4 className="size-modal__title">{selection.flavor.name}</h4>
            </div>
          </div>

          <div className="size-modal__section">
            <span className="size-modal__label">Escolha o tamanho</span>
            <div className="size-modal__options">
              {sizes.map((size) => {
                const isSelected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    className={`size-modal__option ${isSelected ? 'size-modal__option--active' : ''}`}
                    onClick={() => setSelectedSizeId(size.id)}
                  >
                    <div className="size-modal__option-left">
                      <span className="size-modal__option-badge">{size.id}</span>
                      <div>
                        <strong className="size-modal__option-name">{size.label}</strong>
                        <span className="size-modal__option-detail">{size.detail}</span>
                      </div>
                    </div>
                    <strong className="size-modal__option-price">{formatBRL(size.price)}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="size-modal__footer">
            <div className="size-modal__qty">
              <button
                type="button"
                className="size-modal__qty-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
              >
                <FiMinus size={14} />
              </button>
              <span className="size-modal__qty-val">{qty}</span>
              <button
                type="button"
                className="size-modal__qty-btn"
                onClick={() => setQty((q) => Math.min(50, q + 1))}
                aria-label="Aumentar quantidade"
              >
                <FiPlus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="size-modal__confirm"
              onClick={handleConfirm}
            >
              <FiShoppingBag size={16} />
              <span>Adicionar • {formatBRL(subtotal)}</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function FlavorCarousel({ flavors, categoryId, categoryTitle, accentColor, onSelectFlavor }) {
  const scrollRef = useRef(null);
  const startingPrice = getStartingPrice(categoryId);

  return (
    <div className="flavor-carousel">
      <div className="flavor-carousel__header">
        <h4 className="flavor-carousel__title" style={{ color: accentColor }}>
          Sabores de {categoryTitle}
        </h4>
        <span className="flavor-carousel__price-hint">
          A partir de {formatBRL(startingPrice)}
        </span>
      </div>

      <div className="flavor-carousel__track" ref={scrollRef}>
        {flavors.map((flavor) => (
          <motion.div
            key={flavor.image || flavor.name}
            className="flavor-carousel__card"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <div className="flavor-carousel__img-wrap">
              {flavor.image ? (
                <img
                  src={flavor.image}
                  alt={`${categoryTitle} — ${flavor.name}`}
                  className="flavor-carousel__img"
                  loading="lazy"
                  style={flavor.imagePosition ? { objectPosition: flavor.imagePosition } : undefined}
                />
              ) : (
                <div
                  className="flavor-carousel__img-placeholder"
                  aria-label={`Espaço reservado para foto do bolo sabor ${flavor.name}`}
                />
              )}
            </div>
            <div className="flavor-carousel__card-body">
              <h5 className="flavor-carousel__card-title">{flavor.name}</h5>
              <button
                type="button"
                className="flavor-carousel__add-btn"
                onClick={() => onSelectFlavor({ categoryId, categoryTitle, flavor })}
              >
                <FiPlus size={14} /> Adicionar
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CategoryBlock({ cat, index, onSelectFlavor }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const isEven = index % 2 === 0;

  return (
    <div className="menu__category-section" id={cat.id}>
      <motion.div
        ref={ref}
        className={`menu__block ${isEven ? 'menu__block--normal' : 'menu__block--reverse'}`}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1, duration: 0.65 }}
      >
        {/* ── Text side ── */}
        <div className="menu__block-text">
          <span className="menu__block-script" style={{ color: cat.accent }}>
            {cat.scriptLabel}
          </span>
          <h3 className="menu__block-title" style={{ color: cat.accent }}>
            {cat.title}
            {cat.subtitle && (
              <span className="menu__block-subtitle"> ({cat.subtitle})</span>
            )}
          </h3>
          <div className="menu__block-divider">
            <div className="menu__block-divider-line" style={{ background: cat.accent }} />
            <FiHeart style={{ color: cat.accent }} />
            <div className="menu__block-divider-line" style={{ background: cat.accent }} />
          </div>

          {/* Replaced list of flavors with category description */}
          <p className="menu__block-desc">{cat.description}</p>
        </div>

        {/* ── Category cover image ── */}
        <div className="menu__block-img-wrap">
          {cat.coverImage ? (
            <img
              src={cat.coverImage}
              alt={cat.coverAlt || cat.title}
              className="menu__block-img"
              loading="lazy"
              style={cat.coverPosition ? { objectPosition: cat.coverPosition } : undefined}
            />
          ) : (
            <div
              className="menu__block-img-placeholder"
              aria-label={`Espaço reservado para foto — ${cat.title}`}
            />
          )}
        </div>
      </motion.div>

      {/* ── Carousel for each flavor in this category ── */}
      <FlavorCarousel
        flavors={cat.flavors}
        categoryId={cat.id}
        categoryTitle={cat.title}
        accentColor={cat.accent}
        onSelectFlavor={onSelectFlavor}
      />
    </div>
  );
}

export default function Menu() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeSelection, setActiveSelection] = useState(null);

  return (
    <section id="cardapio" className="menu section-padding">
      <div className="container">

        {/* ── Main header ── */}
        <div className="section-title-wrapper" ref={ref}>
          <motion.span
            className="section-script-label"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
          >
            Confira nosso
          </motion.span>
          <motion.h2
            className="menu__main-title"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Cardápio de <span className="menu__main-title-script">Bolos</span>
          </motion.h2>
          <div className="divider-dotted">
            <span className="divider-heart"><FiHeart /></span>
          </div>
          <motion.p
            className="menu__subtitle"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Todos os nossos produtos são feitos sob encomenda com ingredientes frescos e muito amor. Escolha seus sabores e tamanhos favoritos para montar seu pedido!
          </motion.p>
        </div>

        {/* ── Categories ── */}
        <div className="menu__categories">
          {categories.map((cat, i) => (
            <CategoryBlock
              key={cat.id}
              cat={cat}
              index={i}
              onSelectFlavor={setActiveSelection}
            />
          ))}
        </div>

      </div>

      {/* ── Size & Qty Picker Modal ── */}
      {activeSelection && (
        <SizePickerModal
          key={`${activeSelection.categoryId}-${activeSelection.flavor.image || activeSelection.flavor.name}`}
          selection={activeSelection}
          onClose={() => setActiveSelection(null)}
        />
      )}
    </section>
  );
}
