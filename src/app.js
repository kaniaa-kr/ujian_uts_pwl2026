import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import router from "./routes/web";

const app = new Hono();

/**
 * 1. STATIC FILES
 * Melayani file CSS, JS, atau gambar dari folder public
 */
app.use("/css/*", serveStatic({ root: "./src/public" }));

/**
 * 2. MIDDLEWARE (PENTING: Harus di atas Route)
 * Set 'currentPath' agar layout.ejs bisa mendeteksi menu mana yang sedang aktif
 */
app.use("*", async (c, next) => {
    c.set("currentPath", c.req.path);
    await next();
});

/**
 * 3. ROUTES
 * Menghubungkan semua definisi route dari file web.js
 */
app.route("/", router);

/**
 * 4. SERVER CONFIGURATION
 */
export default {
    port: 3000,
    fetch: app.fetch,
};