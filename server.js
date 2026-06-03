const express = require('express');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;

// Servir archivos estáticos
app.use(express.static('views'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/boletas', (req, res) => {
    res.sendFile(__dirname + '/views/boletas.html');
});

app.get('/boletas', (req, res) => {
    res.sendFile(__dirname + '/views/jugadores.html');
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});
