import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { readGlasses } from './reader.js';
import { generateReport } from './processor.js';

function getCategoryArg(): string | undefined {
  const args = process.argv.slice(2);
  const idx = args.indexOf('--category');
  return idx !== -1 ? args[idx + 1] : undefined;
}

async function main(): Promise<void> {
  try {
    console.log('Leyendo catálogo de Óptica...\n');

    const category = getCategoryArg();
    const items = await readGlasses();
    const report = generateReport(items, category);

    console.log('=== Reporte de Catálogo — Óptica ===');
    if (category) console.log(`Filtrado por categoría: ${category}`);
    console.log(`Total de productos: ${report.totalItems}`);
    console.log(`Activos: ${report.activeItems} | Inactivos: ${report.inactiveItems}`);
    console.log(`Precio promedio: $${report.averagePrice}`);
    console.log(`Más caro: ${report.mostExpensive.name} ($${report.mostExpensive.price})`);
    console.log(`Más barato: ${report.cheapest.name} ($${report.cheapest.price})`);

    const outputDir = join(import.meta.dirname, '..', 'output');
    await mkdir(outputDir, { recursive: true });
    await writeFile(join(outputDir, 'report.json'), JSON.stringify(report, null, 2));

    console.log('\nReporte generado en output/report.json');
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

main();