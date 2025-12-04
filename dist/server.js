"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const PORT = process.env.PORT || 3000;
async function bootstrap() {
    const app = await (0, app_1.initApp)();
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}
bootstrap().catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
});
