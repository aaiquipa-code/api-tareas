const express = require("express");
const app = express();

app.use(express.json()); // 👈 ESTA LÍNEA ES CLAVE

// 👇 IMPORTANTE: ruta del router
const taskRoutes = require("./src/v1/routes/taskRoutes");

// 👇 IMPORTANTE: prefijo /v1
app.use("/v1", taskRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});

app.get("/test", (req, res) => {
  res.json({ ok: true });
});