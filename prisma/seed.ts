import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const categories = ['Sol', 'Graduados', 'Deportivos', 'Lectura'];

  const categoryRecords = await Promise.all(
    categories.map((name) =>
      prisma.category.upsert({ where: { name }, update: {}, create: { name } }),
    ),
  );

  const catByName = Object.fromEntries(categoryRecords.map((c) => [c.name, c.id]));

  const glasses = [
    { name: 'Ray Aviator Classic', brand: 'Ray-Ban', sku: 'RB-AV-001', price: 189.99, stock: 15, categoryId: catByName['Sol'] },
    { name: 'Wayfarer Original', brand: 'Ray-Ban', sku: 'RB-WF-002', price: 159.99, stock: 20, categoryId: catByName['Sol'] },
    { name: 'Óptico Metal Slim', brand: 'Oakley', sku: 'OK-MT-003', price: 129.5, stock: 10, categoryId: catByName['Graduados'] },
    { name: 'Sport Shield Pro', brand: 'Oakley', sku: 'OK-SP-004', price: 199.0, stock: 8, categoryId: catByName['Deportivos'] },
    { name: 'Lectura Flex +2.0', brand: 'GenericVision', sku: 'GV-LC-005', price: 24.99, stock: 50, categoryId: catByName['Lectura'] },
  ];

  for (const g of glasses) {
    await prisma.glasses.upsert({ where: { sku: g.sku }, update: {}, create: g });
  }

  console.log(`Seed completado: ${categoryRecords.length} categorías, ${glasses.length} glasses.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });