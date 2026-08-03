# Catálogo de Óptica — Semana 01 (bc-expressjs)

**Dominio:** Óptica
**Recurso:** Glasses (lentes/monturas y lentes de contacto)
**Campos:** name, category, price, stock, active, requiresPrescription

## Cómo correr

pnpm install
pnpm dev                          # sin filtro, muestra todo el catálogo
pnpm dev -- --category Monofocal  # filtra por categoría
pnpm build                        # compila TypeScript sin errores