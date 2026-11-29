require("dotenv").config(); //configurar dotenv

const express = require ("express"); //requerir express
const app = express(); //ejecutar express

app.get("/", (req, res) => { //ruta principal
    res.send("Servidor web con Node.js y Express funcionando correctamente"); //mensaje en el navegador
});

const PORT = process.env.PORT || 3001; //crear puerto

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));  //acceso al puerto

