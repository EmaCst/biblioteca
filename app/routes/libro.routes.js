module.exports = app => {
    const libro = require("../controllers/libro.controller.js");
    var router = require("express").Router();
    // Create a new libro
    router.post("/create/", libro.create);
    // Retrieve all libro
    router.get("/", libro.findAll);
    // Retrieve all published libro
    //router.get("/status", libros.findAllStatus);
    // Retrieve a single libro with id
    router.get("/:id", libro.findOne);
    // Update a libro with id
    router.put("/update/:id", libro.update);
    // Delete a libro with id
    router.delete("/delete/:id", libro.delete);
    // Delete all libro
    router.delete("/delete/", libro.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/libro", router);
};