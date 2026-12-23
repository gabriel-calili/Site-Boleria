/* ── Tamanhos e preços individuais por sabor ── */
/* Baseado na tabela oficial de preços (tamanhos M e G; Fitness apenas M) */

const SIZE_META = {
  M: { id: 'M', label: 'Médio', detail: 'Tamanho M' },
  G: { id: 'G', label: 'Grande', detail: 'Tamanho G' },
};

const SOBREMESA_SIZE_META = {
  M: { id: 'M', label: 'Média', detail: 'Travessa M' },
  G: { id: 'G', label: 'Grande', detail: 'Travessa G' },
};

/* Preços por categoria::sabor */
export const FLAVOR_PRICES = {
  /* ── Bolo Simples ── */
  'simples::Cenoura sem calda': { M: 20, G: 35 },
  'simples::Laranja': { M: 20, G: 35 },
  'simples::Limão': { M: 20, G: 35 },
  'simples::Coco com calda de beijinho': { M: 35, G: 60 },
  'simples::Chocolate com calda de chocolate': { M: 35, G: 60 },
  'simples::Laranja com calda de chocolate': { M: 35, G: 60 },
  'simples::Chocolate': { M: 20, G: 35 },
  'simples::Maracujá': { M: 20, G: 35 },
  'simples::Coco': { M: 20, G: 35 },

  /* ── Vulcão ── */
  'vulcao::Cenoura com calda de chocolate': { M: 40, G: 65 },
  'vulcao::Chocolate': { M: 40, G: 65 },
  'vulcao::Churros': { M: 40, G: 65 },
  'vulcao::Ninho com calda de brigadeiro de ninho': { M: 40, G: 65 },
  'vulcao::Maracujá com mousse de maracujá': { M: 40, G: 65 },
  'vulcao::Limão com mousse de limão': { M: 40, G: 65 },
  'vulcao::Prestígio': { M: 50, G: 80 },
  'vulcao::2 Amores': { M: 40, G: 65 },
  'vulcao::Paçoca': { M: 40, G: 65 },
  'vulcao::Nuvem': { M: 50, G: 95 },

  /* ── Pool Cakes ── */
  'pool-cakes::Chocolate': { M: 40, G: 65 },
  'pool-cakes::Coração de Chocolate': { M: 40, G: 65 },
  'pool-cakes::Churros': { M: 40, G: 65 },
  'pool-cakes::Sensação': { M: 45, G: 80 },
  'pool-cakes::Cenoura com calda de chocolate': { M: 40, G: 65 },
  'pool-cakes::Abacaxi com doce de leite': { M: 45, G: 80 },
  'pool-cakes::Pão de mel': { M: 45, G: 80 },

  /* ── Fitness (apenas tamanho M) ── */
  'fitness::Aveia com banana, maçã e passas': { M: 45 },

  /* ── Broas ── */
  'broas::Milho com requeijão ou coco': { M: 30, G: 60 },
  'broas::Fubá com calda de goiabada': { M: 35, G: 65 },
  'broas::Arroz': { M: 30, G: 60 },
  'broas::Caçarola': { M: 35, G: 70 },
  'broas::Broa sem goiabada (com ou sem erva doce)': { M: 30, G: 55 },

  /* ── Sobremesas ── */
  'sobremesas::Ninho com morango e chocolate': { M: 90, G: 120 },
  'sobremesas::Chocolate com maracujá': { M: 90, G: 120 },
};

const CATEGORY_FALLBACK_PRICES = {
  simples: { M: 20, G: 35 },
  vulcao: { M: 40, G: 65 },
  'pool-cakes': { M: 40, G: 65 },
  fitness: { M: 45 },
  broas: { M: 30, G: 60 },
  sobremesas: { M: 90, G: 120 },
};

export function getSizesForFlavor(categoryId, flavorName) {
  const key = `${categoryId}::${flavorName}`;
  const priceMap =
    FLAVOR_PRICES[key] ||
    CATEGORY_FALLBACK_PRICES[categoryId] ||
    CATEGORY_FALLBACK_PRICES.simples;

  const metaSource = categoryId === 'sobremesas' ? SOBREMESA_SIZE_META : SIZE_META;

  return Object.entries(priceMap).map(([sizeId, price]) => {
    const meta = metaSource[sizeId] || { id: sizeId, label: sizeId, detail: `Tamanho ${sizeId}` };
    return {
      ...meta,
      price,
    };
  });
}

export function getStartingPriceForCategory(categoryId, flavors = []) {
  const allPrices = flavors.flatMap((f) =>
    getSizesForFlavor(categoryId, f.name).map((s) => s.price)
  );
  if (allPrices.length === 0) {
    const fallback = CATEGORY_FALLBACK_PRICES[categoryId] || CATEGORY_FALLBACK_PRICES.simples;
    return Math.min(...Object.values(fallback));
  }
  return Math.min(...allPrices);
}

export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
