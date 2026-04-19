const fs = require("fs");

const archivo = "citas.json";

const leer = () => {
  const data = fs.readFileSync(archivo, "utf8");
  const citas = JSON.parse(data);
  console.log(citas);
};

const registrar = (nombre, edad, animal, color, enfermedad) => {
  const data = fs.readFileSync(archivo, "utf8");
  const citas = JSON.parse(data);

  const nuevaCita = {
    nombre,
    edad,
    animal,
    color,
    enfermedad,
  };

  citas.push(nuevaCita);

  fs.writeFileSync(archivo, JSON.stringify(citas, null, 2));
};

module.exports = { registrar, leer };