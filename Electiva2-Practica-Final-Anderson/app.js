const express = require('express');
const app = express();
const PORT = 3008;

app.get('/', (req, res) => {
    res.send('Anderson Batista Mateo-2023-1396, Practica Final Devops');
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
}

module.exports = app;
