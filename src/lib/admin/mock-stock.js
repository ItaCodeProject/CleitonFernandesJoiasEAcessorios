// Dados fictícios. TODO: substituir pela consulta ao banco (Drizzle/Supabase).
// Formato esperado de cada peça: { id, code, name, category, price, quantity, description, published, photos }

export const mockStockItems = [
  { id: "1", code: "AN-0231", name: "Anel solitário prata 925", category: "Anéis", price: 189.9, quantity: 3, description: "", published: true, photos: [] },
  { id: "2", code: "CL-0114", name: "Colar ponto de luz", category: "Colares", price: 129.9, quantity: 1, description: "", published: true, photos: [] },
  { id: "3", code: "BR-0307", name: "Brincos argola folheados", category: "Brincos", price: 79.9, quantity: 0, description: "", published: true, photos: [] },
  { id: "4", code: "PL-0058", name: "Pulseira riviera", category: "Pulseiras", price: 159.9, quantity: 8, description: "", published: true, photos: [] },
  { id: "5", code: "CR-0412", name: "Corrente veneziana prata", category: "Colares", price: 219.9, quantity: 2, description: "", published: true, photos: [] },
  { id: "6", code: "PG-0089", name: "Pingente coração", category: "Pingentes", price: 59.9, quantity: 14, description: "", published: true, photos: [] },
  { id: "7", code: "RL-0021", name: "Relógio dourado feminino", category: "Relógios", price: 249.9, quantity: 5, description: "", published: true, photos: [] },
];

// Totais usados pelo stock-service do servidor.
export const mockStockSummary = {
  total: 1248,
  inStock: 1209,
  low: 27,
  out: 12,
};
