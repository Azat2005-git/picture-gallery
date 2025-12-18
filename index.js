const express = require('express');

const cors = require('cors');

const logger = require('./middleware/logger');

const errorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFoundHandler');


const paintingRoutes = require('./routes/paintingRoutes');
const galleryRoutes = require('./routes/galleryRoutes'); 
const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());

app.use(express.json());

app.use(logger);

app.use('/api/paintings', paintingRoutes);

app.use('/api/gallery-info', galleryRoutes); 

app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Сервер работает нормально',
        timestamp: new Date().toISOString()
    });
});

app.use(notFoundHandler); 

app.use(errorHandler); 

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
    console.log(`Откройте в браузере http://localhost:${PORT}/api/paintings`);
    console.log(`Проверка состояния: http://localhost:${PORT}/health`);
});