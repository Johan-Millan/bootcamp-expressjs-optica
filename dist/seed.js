import 'dotenv/config';
import { connectDB, disconnectDB } from './lib/mongoose.js';
import { Category } from './models/category.model.js';
import { Glasses } from './models/glasses.model.js';
async function seed() {
    await connectDB();
    // Siempre limpiar la entidad principal primero (depende de la secundaria)
    await Glasses.deleteMany({});
    await Category.deleteMany({});
    const [sol, optico, deportivo] = await Category.insertMany([
        { name: 'Sol', description: 'Gafas de sol con protección UV' },
        { name: 'Óptico', description: 'Monturas graduadas para uso diario' },
        { name: 'Deportivo', description: 'Gafas resistentes para actividad física' },
    ]);
    await Glasses.insertMany([
        {
            name: 'Aviator Classic',
            brand: 'RayVision',
            category: sol._id,
            price: 189000,
            stock: 15,
            material: 'metal',
        },
        {
            name: 'Wayfarer Urban',
            brand: 'RayVision',
            category: sol._id,
            price: 165000,
            stock: 22,
            material: 'acetato',
        },
        {
            name: 'Office Round',
            brand: 'OptiPlus',
            category: optico._id,
            price: 120000,
            stock: 30,
            material: 'tr90',
        },
        {
            name: 'Titanium Slim',
            brand: 'OptiPlus',
            category: optico._id,
            price: 210000,
            stock: 8,
            material: 'titanio',
        },
        {
            name: 'Trail Runner',
            brand: 'ActiveEye',
            category: deportivo._id,
            price: 145000,
            stock: 18,
            material: 'tr90',
        },
    ]);
    console.log('✅ Seed insertado correctamente');
    await disconnectDB();
    process.exit(0);
}
seed().catch((err) => {
    console.error('❌ Error en el seed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map