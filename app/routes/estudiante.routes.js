// app/routes/estudiante.routes.js
module.exports = app => {
  const estudiantes = require("../controllers/estudiante.controller.js");
  const router = require("express").Router();
  // Crear un nuevo estudiante
  router.post("/create/", estudiantes.create);
  // Obtener todos los estudiantes
  router.get("/", estudiantes.findAll);
  // Obtener un solo estudiante por ID
  router.get("/:id", estudiantes.findOne);
  // Actualizar un estudiante por ID
  router.put("/update/:id", estudiantes.update);
  // Eliminar un estudiante por ID
  router.delete("/delete/:id", estudiantes.delete);
  // Eliminar todos los estudiantes
  router.delete("/delete/", estudiantes.deleteAll);
  // Punto base: http://localhost:8081/api/estudiante/
  app.use("/api/estudiante", router);
};
