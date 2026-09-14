import 'dotenv/config';
import { app } from './app.js';
import { connectDB } from './lib/mongoose.js';
const PORT = process.env.PORT ?? 3000;
async function main() {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
    });
}
main().catch((err) => {
    console.error('❌ Error al iniciar el servidor:', err);
    process.exit(1);
});
//# sourceMappingURL=server.js.map