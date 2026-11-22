/* ── Tamanhos e preços por categoria ── */
/* Edite os valores abaixo sempre que precisar atualizar a tabela de preços */

export const CATEGORY_SIZES = {
  simples: [
    { id: 'P', label: 'Pequeno', detail: '18 cm • ~10 fatias', price: 40 },
    { id: 'M', label: 'Médio', detail: '22 cm • ~16 fatias', price: 55 },
    { id: 'G', label: 'Grande', detail: '26 cm • ~24 fatias', price: 70 },
  ],
  broas: [
    { id: 'P', label: 'Pequeno', detail: '18 cm • ~10 fatias', price: 42 },
    { id: 'M', label: 'Médio', detail: '22 cm • ~16 fatias', price: 58 },
    { id: 'G', label: 'Grande', detail: '26 cm • ~24 fatias', price: 75 },
  ],
  fitness: [
    { id: 'P', label: 'Pequeno', detail: '18 cm • ~10 fatias', price: 50 },
    { id: 'M', label: 'Médio', detail: '22 cm • ~16 fatias', price: 68 },
    { id: 'G', label: 'Grande', detail: '26 cm • ~24 fatias', price: 85 },
  ],
  vulcao: [
    { id: 'P', label: 'Pequeno', detail: '18 cm • ~10 fatias', price: 55 },
    { id: 'M', label: 'Médio', detail: '22 cm • ~16 fatias', price: 75 },
    { id: 'G', label: 'Grande', detail: '26 cm • ~24 fatias', price: 95 },
  ],
  'pool-cakes': [
    { id: 'P', label: 'Pequeno', detail: '18 cm • ~10 fatias', price: 60 },
    { id: 'M', label: 'Médio', detail: '22 cm • ~16 fatias', price: 80 },
    { id: 'G', label: 'Grande', detail: '26 cm • ~24 fatias', price: 100 },
  ],
  sobremesas: [
    { id: 'P', label: 'Pequena', detail: 'Travessa P • ~8 porções', price: 65 },
    { id: 'M', label: 'Média', detail: 'Travessa M • ~14 porções', price: 90 },
    { id: 'G', label: 'Grande', detail: 'Travessa G • ~22 porções', price: 120 },
  ],
};

export function getSizesForCategory(categoryId) {
  return CATEGORY_SIZES[categoryId] || CATEGORY_SIZES.simples;
}

export function getStartingPrice(categoryId) {
  const sizes = getSizesForCategory(categoryId);
  return Math.min(...sizes.map((s) => s.price));
}

export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
