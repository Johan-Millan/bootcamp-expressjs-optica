import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { logger } from "./utils/logger.js";

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error("Error al iniciar el servidor:", err as Error);
    process.exit(1);
  }
}

bootstrap();
