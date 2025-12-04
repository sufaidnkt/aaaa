import { initApp } from './app';

const PORT = process.env.PORT || 3000;

async function bootstrap() {
    const app = await initApp();
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

bootstrap().catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
});
