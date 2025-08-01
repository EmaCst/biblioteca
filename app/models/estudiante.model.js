// app/models/estudiante.model.js
module.exports = (sequelize, Sequelize) => {
  const Estudiante = sequelize.define("estudiante", {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre: {
      type: Sequelize.STRING,
    },
    carnet: {
      type: Sequelize.STRING,
      unique: true
    },
    correo: {
      type: Sequelize.STRING
    }
  });

  return Estudiante;
};
