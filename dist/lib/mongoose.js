import mongoose from 'mongoose';
let isConnected = false;
export async function connectDB() {
    if (isConnected)
        return;
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error('MONGODB_URI no está definido en las variables de entorno');
    }
    await mongoose.connect(uri);
    isConnected = true;
    console.log('✅ Conectado a MongoDB');
    mongoose.connection.on('error', (err) => {
        console.error('❌ Error de conexión a MongoDB:', err);
    });
}
export async function disconnectDB() {
    if (!isConnected)
        return;
    await mongoose.disconnect();
    isConnected = false;
}
//# sourceMappingURL=mongoose.js.map