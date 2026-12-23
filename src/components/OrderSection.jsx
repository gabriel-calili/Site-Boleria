import React, { useState, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiMessageCircle,
  FiHeart,
  FiPackage,
  FiCheckCircle,
  FiPlus,
  FiMinus,
  FiTrash2,
  FiShoppingBag,
  FiAlertCircle,
} from 'react-icons/fi';
import { categories } from './Menu';
import { useCart } from '../context/CartContext';
import { getSizesForFlavor, formatBRL } from '../data/pricing';
import './OrderSection.css';

const WHATSAPP_NUMBER = '553196275970';

function formatDateBR(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  return y && m && d ? `${d}/${m}/${y}` : isoDate;
}

export default function OrderSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const { items, totalItems, totalPrice, addItem, updateQty, removeItem } = useCart();

  /* Build flat lookup map for product selector */
  const productLookup = useMemo(() => {
    const map = {};
    categories.forEach((cat) => {
      const seen = new Set();
      cat.flavors.forEach((f) => {
        if (seen.has(f.name)) return;
        seen.add(f.name);
        const id = `${cat.id}::${f.name}`;
        map[id] = {
          id,
          categoryId: cat.id,
          categoryTitle: cat.title,
          flavorName: f.name,
          image: f.image,
        };
      });
    });
    return map;
  }, []);

  const firstProductId = Object.keys(productLookup)[0] || '';

  const [builder, setBuilder] = useState({
    productId: firstProductId,
    sizeId: 'M',
    qty: 1,
  });

  const [form, setForm] = useState({
    name: '',
    date: '',
    notes: '',
  });
  const [cartError, setCartError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedProduct = productLookup[builder.productId] || null;
  const availableSizes = selectedProduct
    ? getSizesForFlavor(selectedProduct.categoryId, selectedProduct.flavorName)
    : getSizesForFlavor('simples', 'Laranja');
  const activeSize =
    availableSizes.find((s) => s.id === builder.sizeId) || availableSizes[0];
  const builderSubtotal = activeSize ? activeSize.price * builder.qty : 0;

  const handleAddToCart = () => {
    if (!selectedProduct || !activeSize) return;
    addItem({
      categoryId: selectedProduct.categoryId,
      categoryTitle: selectedProduct.categoryTitle,
      flavorName: selectedProduct.flavorName,
      image: selectedProduct.image,
      sizeId: activeSize.id,
      qty: builder.qty,
    });
    setBuilder((prev) => ({ ...prev, qty: 1 }));
    setCartError('');
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      setCartError('Adicione pelo menos um bolo ao carrinho antes de enviar o pedido.');
      return;
    }

    const itemsList = items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.qty}x *${item.categoryTitle} — ${item.flavorName}* (Tam. ${item.sizeLabel}) — ${formatBRL(
            item.unitPrice * item.qty
          )}`
      )
      .join('\n');

    const msg =
      `Olá, Monica Bolos!\n\n` +
      `Gostaria de fazer uma encomenda:\n\n` +
      `*Nome:* ${form.name}\n` +
      `*Data desejada:* ${formatDateBR(form.date)}\n\n` +
      `*Itens do pedido (${totalItems} ${totalItems === 1 ? 'unidade' : 'unidades'}):*\n` +
      `${itemsList}\n\n` +
      `*Total estimado:* ${formatBRL(totalPrice)}\n` +
      `*Observações:* ${form.notes || 'Nenhuma'}\n\n` +
      `Aguardo retorno. Obrigado(a)!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="encomendas" className="order section-padding">
      {/* Decorative band */}
      <div className="order__top-band">
        <FiHeart /> &nbsp; Faça sua encomenda &nbsp; <FiHeart />
      </div>

      <div className="container">
        <div className="section-title-wrapper" ref={ref}>
          <motion.span
            className="section-script-label"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
          >
            Monte seu pedido
          </motion.span>
          <div className="divider-dotted">
            <span className="divider-heart"><FiHeart /></span>
          </div>
          <motion.p
            className="order__subtitle"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Adicione quantos bolos desejar, escolha o tamanho ideal de cada um e envie o pedido completo pelo WhatsApp.
          </motion.p>
        </div>

        <div className="order__layout">
          {/* Left column: Builder + Cart + Checkout Form */}
          <motion.div
            className="order__form-wrap"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {/* ── Step 1: Add cake to cart ── */}
            <div className="order__builder">
              <div className="order__section-head">
                <span className="order__step-num">1</span>
                <h3 className="order__section-title">Adicionar bolo ao carrinho</h3>
              </div>

              <div className="order__field">
                <label htmlFor="order-product" className="order__label">Escolha o sabor</label>
                <select
                  id="order-product"
                  className="order__input order__select"
                  value={builder.productId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    const nextProduct = productLookup[nextId];
                    const nextSizes = nextProduct
                      ? getSizesForFlavor(nextProduct.categoryId, nextProduct.flavorName)
                      : availableSizes;
                    setBuilder((prev) => ({
                      ...prev,
                      productId: nextId,
                      sizeId: nextSizes.some((s) => s.id === prev.sizeId)
                        ? prev.sizeId
                        : nextSizes[0]?.id || 'M',
                    }));
                  }}
                >
                  {categories.map((cat) => {
                    const label = cat.subtitle ? `${cat.title} (${cat.subtitle})` : cat.title;
                    const uniqueNames = [...new Set(cat.flavors.map((f) => f.name))];
                    return (
                      <optgroup key={cat.id} label={label}>
                        {uniqueNames.map((name) => {
                          const id = `${cat.id}::${name}`;
                          return (
                            <option key={id} value={id}>
                              {cat.title} — {name}
                            </option>
                          );
                        })}
                      </optgroup>
                    );
                  })}
                </select>
              </div>

              <div className="order__field">
                <span className="order__label">Tamanho e valor</span>
                <div className="order__size-grid" role="radiogroup" aria-label="Tamanho do bolo">
                  {availableSizes.map((size) => {
                    const isSelected = size.id === activeSize.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`order__size-btn ${isSelected ? 'order__size-btn--active' : ''}`}
                        onClick={() =>
                          setBuilder((prev) => ({ ...prev, sizeId: size.id }))
                        }
                      >
                        <span className="order__size-badge">{size.id}</span>
                        <span className="order__size-name">{size.label}</span>
                        <span className="order__size-detail">{size.detail}</span>
                        <strong className="order__size-price">{formatBRL(size.price)}</strong>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="order__builder-actions">
                <div className="order__qty-control" aria-label="Quantidade">
                  <button
                    type="button"
                    className="order__qty-btn"
                    onClick={() =>
                      setBuilder((prev) => ({ ...prev, qty: Math.max(1, prev.qty - 1) }))
                    }
                    aria-label="Diminuir quantidade"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="order__qty-val">{builder.qty}</span>
                  <button
                    type="button"
                    className="order__qty-btn"
                    onClick={() =>
                      setBuilder((prev) => ({ ...prev, qty: Math.min(50, prev.qty + 1) }))
                    }
                    aria-label="Aumentar quantidade"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="order__add-btn"
                  onClick={handleAddToCart}
                >
                  <FiPlus size={16} />
                  <span>Adicionar ao carrinho • {formatBRL(builderSubtotal)}</span>
                </button>
              </div>
            </div>

            {/* ── Step 2: Cart Items Summary ── */}
            <div className="order__cart">
              <div className="order__section-head order__section-head--between">
                <div className="order__section-head">
                  <span className="order__step-num">2</span>
                  <h3 className="order__section-title">Seu carrinho</h3>
                </div>
                {totalItems > 0 && (
                  <span className="order__cart-count">
                    <FiShoppingBag size={13} /> {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                  </span>
                )}
              </div>

              {items.length === 0 ? (
                <div className="order__cart-empty">
                  <p>Nenhum bolo no carrinho ainda. Selecione um sabor acima ou clique em <strong>+ Adicionar</strong> no cardápio!</p>
                </div>
              ) : (
                <>
                  <ul className="order__cart-list">
                    {items.map((item) => (
                      <li key={item.key} className="order__cart-item">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.flavorName}
                            className="order__cart-thumb"
                          />
                        )}
                        <div className="order__cart-item-info">
                          <span className="order__cart-item-cat">{item.categoryTitle}</span>
                          <strong className="order__cart-item-name">{item.flavorName}</strong>
                          <span className="order__cart-item-meta">
                            Tam. {item.sizeLabel} • {formatBRL(item.unitPrice)} un.
                          </span>
                        </div>
                        <div className="order__cart-item-right">
                          <div className="order__cart-mini-qty">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              aria-label={`Diminuir ${item.flavorName}`}
                            >
                              <FiMinus size={11} />
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              aria-label={`Aumentar ${item.flavorName}`}
                            >
                              <FiPlus size={11} />
                            </button>
                          </div>
                          <strong className="order__cart-item-sub">
                            {formatBRL(item.unitPrice * item.qty)}
                          </strong>
                          <button
                            type="button"
                            className="order__cart-remove"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remover ${item.flavorName}`}
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="order__cart-total">
                    <span>Total estimado</span>
                    <strong>{formatBRL(totalPrice)}</strong>
                  </div>
                </>
              )}

              {cartError && (
                <div className="order__cart-error" role="alert">
                  <FiAlertCircle size={15} />
                  <span>{cartError}</span>
                </div>
              )}
            </div>

            {/* ── Step 3: Customer details & WhatsApp submit ── */}
            <form className="order__form" onSubmit={handleSubmit} id="order-form">
              <div className="order__section-head">
                <span className="order__step-num">3</span>
                <h3 className="order__section-title">Seus dados para envio</h3>
              </div>

              <div className="order__row">
                <div className="order__field">
                  <label htmlFor="order-name" className="order__label">Seu nome *</label>
                  <input
                    id="order-name"
                    name="name"
                    type="text"
                    className="order__input"
                    placeholder="Ex: Maria das Graças"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="order__field">
                  <label htmlFor="order-date" className="order__label">Data desejada *</label>
                  <input
                    id="order-date"
                    name="date"
                    type="date"
                    className="order__input"
                    value={form.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div className="order__field">
                <label htmlFor="order-notes" className="order__label">Observações</label>
                <textarea
                  id="order-notes"
                  name="notes"
                  className="order__input order__textarea"
                  placeholder="Ex: dedicatória, horário de retirada, restrições alimentares, sabor personalizado..."
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className={`order__submit ${submitted ? 'order__submit--done' : ''}`}
                id="submit-order-btn"
              >
                {submitted ? (
                  <><FiCheckCircle /> Encomenda Enviada! ❤</>
                ) : (
                  <>
                    <FiMessageCircle />
                    <span>
                      Enviar pedido pelo WhatsApp
                      {totalPrice > 0 ? ` (${formatBRL(totalPrice)})` : ''}
                    </span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Info panel */}
          <motion.div
            className="order__info"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="order__info-card">
              <FiPackage className="order__info-icon" />
              <h3 className="order__info-title">Como funciona?</h3>
              <ol className="order__info-steps">
                <li><span>1</span> Escolha seus sabores e tamanhos favoritos</li>
                <li><span>2</span> Adicione quantos bolos quiser ao carrinho</li>
                <li><span>3</span> Preencha seu nome e a data desejada</li>
                <li><span>4</span> Envie o pedido completo pelo WhatsApp</li>
                <li><span>5</span> Confirmamos os detalhes e combinamos a entrega ❤</li>
              </ol>
            </div>

            <div className="order__info-card">
              <h3 className="order__info-title">Tamanhos Disponíveis</h3>
              <ul className="order__size-guide">
                <li>
                  <span className="order__size-guide-tag">M</span>
                  <div>
                    <strong>Médio (Tamanho M)</strong>
                    <span>Disponível em todos os sabores (Fitness exclusivamente no tamanho M)</span>
                  </div>
                </li>
                <li>
                  <span className="order__size-guide-tag">G</span>
                  <div>
                    <strong>Grande (Tamanho G)</strong>
                    <span>Ideal para reuniões e comemorações em família</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="order__info-badge">
              <FiHeart />
              <p>Todos os pedidos são preparados <strong>artesanalmente</strong> com ingredientes frescos e selecionados.</p>
            </div>

            <div className="order__info-note">
              ⏰ <strong>Prazo mínimo:</strong> 48 horas de antecedência.
              Para datas comemorativas, recomendamos encomendar com pelo menos <strong>1 semana</strong> de antecedência.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
