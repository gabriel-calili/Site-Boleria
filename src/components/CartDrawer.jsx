import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag, FiArrowRight, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../data/pricing';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    drawerOpen,
    closeDrawer,
    openDrawer,
    updateQty,
    removeItem,
    clearCart,
    toast,
  } = useCart();

  const handleCheckout = () => {
    closeDrawer();
    const el = document.getElementById('encomendas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ── Toast Notification ── */}
      <AnimatePresence>
        {toast && !drawerOpen && (
          <motion.div
            className="cart-toast"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
          >
            <span className="cart-toast__icon">
              <FiCheck size={15} />
            </span>
            <span className="cart-toast__text">{toast}</span>
            <button type="button" className="cart-toast__btn" onClick={openDrawer}>
              Ver carrinho ({totalItems})
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Slide-Over Cart Drawer ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="cart-drawer__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
            />
            <motion.aside
              className="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label="Carrinho de encomendas"
            >
              <div className="cart-drawer__header">
                <div className="cart-drawer__title-group">
                  <FiShoppingBag className="cart-drawer__header-icon" />
                  <div>
                    <h3 className="cart-drawer__title">Seu Carrinho</h3>
                    <span className="cart-drawer__count">
                      {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  className="cart-drawer__close"
                  onClick={closeDrawer}
                  aria-label="Fechar carrinho"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="cart-drawer__body">
                {items.length === 0 ? (
                  <div className="cart-drawer__empty">
                    <span className="cart-drawer__empty-icon">🎂</span>
                    <p className="cart-drawer__empty-title">Seu carrinho está vazio</p>
                    <p className="cart-drawer__empty-desc">
                      Escolha seus bolos favoritos no cardápio e selecione o tamanho ideal para sua encomenda.
                    </p>
                    <a
                      href="#cardapio"
                      className="cart-drawer__browse-btn"
                      onClick={closeDrawer}
                    >
                      Ver cardápio
                    </a>
                  </div>
                ) : (
                  <ul className="cart-drawer__list">
                    {items.map((item) => (
                      <li key={item.key} className="cart-drawer__item">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.flavorName}
                            className="cart-drawer__item-img"
                          />
                        )}
                        <div className="cart-drawer__item-info">
                          <span className="cart-drawer__item-cat">{item.categoryTitle}</span>
                          <h4 className="cart-drawer__item-name">{item.flavorName}</h4>
                          <span className="cart-drawer__item-size">
                            Tamanho: <strong>{item.sizeLabel}</strong> ({item.sizeDetail})
                          </span>
                          <div className="cart-drawer__item-bottom">
                            <div className="cart-drawer__qty">
                              <button
                                type="button"
                                className="cart-drawer__qty-btn"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label={`Diminuir quantidade de ${item.flavorName}`}
                              >
                                <FiMinus size={12} />
                              </button>
                              <span className="cart-drawer__qty-val">{item.qty}</span>
                              <button
                                type="button"
                                className="cart-drawer__qty-btn"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label={`Aumentar quantidade de ${item.flavorName}`}
                              >
                                <FiPlus size={12} />
                              </button>
                            </div>
                            <span className="cart-drawer__item-price">
                              {formatBRL(item.unitPrice * item.qty)}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="cart-drawer__item-remove"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remover ${item.flavorName}`}
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="cart-drawer__footer">
                  <div className="cart-drawer__total-row">
                    <span>Total estimado</span>
                    <strong className="cart-drawer__total-val">{formatBRL(totalPrice)}</strong>
                  </div>
                  <button
                    type="button"
                    className="cart-drawer__checkout-btn"
                    onClick={handleCheckout}
                  >
                    Finalizar encomenda <FiArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="cart-drawer__clear-btn"
                    onClick={clearCart}
                  >
                    Limpar carrinho
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
