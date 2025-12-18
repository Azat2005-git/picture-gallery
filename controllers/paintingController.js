
const paintings = require('../data/paintingsData');

const {
    applySearch,
    applyFilters,
    applyPagination,
    applySorting
} = require('../utils/paintingUtils');

const { ERROR_TYPES, sendError } = require('../utils/errors');

const getPaintings = (req, res) => {
    try {
        const {
            page = 1, 
            limit = 10, 
            search,  
            genre, 
            artist, 
            minYear, 
            maxYear, 
            minPrice, 
            maxPrice, 
            featured, 
            sortBy = 'title', 
            sortOrder = 'asc' 
        } = req.query;


        let result = applySearch(paintings, search?.toLowerCase());

        result = applyFilters(result, { genre, artist, minYear, maxYear, minPrice, maxPrice, featured });

   
        result = applySorting(result, sortBy, sortOrder); 

        const { data, pagination } = applyPagination(result, page, limit);

        const availableFilters = {
            genres: [...new Set(paintings.flatMap(p => p.genre))], 
            artists: [...new Set(paintings.map(p => p.artist))], 
            years: {
                min: Math.min(...paintings.map(p => p.year)), 
                max: Math.max(...paintings.map(p => p.year))  
            },
            prices: {
                min: Math.min(...paintings.map(p => p.price).filter(p => p > 0)), 
                max: Math.max(...paintings.map(p => p.price)) 
            }
        };

        const response = {
            success: true,
            pagination, 
            filters: {
                applied: Object.keys(req.query).length > 0 ? req.query : null, 
                available: availableFilters  
            },
            data 
        };

        res.json(response);
    } catch (error) {
        console.error('Ошибка при получении картин:', error);

        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить список картин');
    }
};

const getFeaturedPaintings = (req, res) => {
    try {
        const featuredPaintings = paintings.filter(painting => painting.isFeatured);

        if (featuredPaintings.length === 0) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, 'Нет featured картин в галерее');
        }

        res.json({
            success: true,
            count: featuredPaintings.length,
            data: featuredPaintings
        });
    } catch (error) {
        console.error('Ошибка при получении featured картин:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить featured картины');
    }
};

const getPaintingById = (req, res) => {
    try {

        const paintingId = parseInt(req.params.id);

        if (isNaN(paintingId)) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `ID картины должен быть числом`);
        }

        const painting = paintings.find(p => p.id === paintingId);

        if (!painting) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, `Картина с ID ${paintingId} не найдена`);
        }

        res.json({
            success: true,
            data: painting
        });
    } catch (error) {
        console.error('Ошибка при получении картины:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить данные картины');
    }
};

const getPaintingsByGenre = (req, res) => {
    try {
        const genre = req.params.genre.toLowerCase();
        const { page = 1, limit = 10, search, artist, minYear, maxYear, minPrice, maxPrice, featured } = req.query; 

        let result = paintings.filter(painting => {
            const paintingGenres = Array.isArray(painting.genre) ? painting.genre : [painting.genre];
            return paintingGenres.includes(genre);
        });

        result = applySearch(result, search?.toLowerCase());
        result = applyFilters(result, { artist, minYear, maxYear, minPrice, maxPrice, featured });

        const { data, pagination } = applyPagination(result, page, limit);

        if (data.length === 0) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, `Картины в жанре '${genre}' не найдены`);
        }

        const availableFilters = {
            artists: [...new Set(result.map(p => p.artist))],
            years: {
                min: Math.min(...result.map(p => p.year)),
                max: Math.max(...result.map(p => p.year))
            },
            prices: {
                min: Math.min(...result.map(p => p.price).filter(p => p > 0)),
                max: Math.max(...result.map(p => p.price))
            }
        };

        res.json({
            success: true,
            pagination,
            filters: {
                applied: Object.keys(req.query).length > 0 ? { genre, ...req.query } : { genre }, 
                available: availableFilters
            },
            data,
            genre 
        });
    } catch (error) {
        console.error('Ошибка при получении картин по жанру:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось отфильтровать картины по жанру');
    }
};

module.exports = {
    getPaintings,
    getPaintingById,
    getFeaturedPaintings, 
    getPaintingsByGenre   
};
