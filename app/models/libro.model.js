// models/Libro.js
module.exports = (sequelize, DataTypes) => {
  const Libro = sequelize.define("Libro", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    autor: {
      type: DataTypes.STRING,
      allowNull: false
    },
    anioPublicacion: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    genero: {
      type: DataTypes.STRING,
      allowNull: false
    },
    disponible: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'libros',
    timestamps: false
  });

  return Libro;
};


/*{

"titulo": "La bella y la bestia",

"autor": "Esteban",

"anioPublicacion":2000,

"genero":"infantil",

"disponible": "1"

}*/