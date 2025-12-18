const { ERROR_TYPES, sendError } = require('../utils/errors');

const validateQueryParams = (req, res, next) => {
    const {
        page,
        limit,
        minYear,
        maxYear,
        minPrice,
        maxPrice,
        sortBy,
        sortOrder
    } = req.query;

    if (page !== undefined) {
        const pageNum = parseInt(page);
        if (isNaN(pageNum) || pageNum < 1) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'page' должен быть положительным числом`);
        }
    }

    if (limit !== undefined) {
        const limitNum = parseInt(limit);
        if (isNaN(limitNum) || limitNum < 1) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'limit' должен быть положительным числом`);
        }
    }

    if (minYear !== undefined) {
        const minYearNum = parseInt(minYear);
        if (isNaN(minYearNum) || minYearNum < 0) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'minYear' должен быть неотрицательным числом`);
        }
    }

    if (maxYear !== undefined) {
        const maxYearNum = parseInt(maxYear);
        if (isNaN(maxYearNum) || maxYearNum < 0) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'maxYear' должен быть неотрицательным числом`);
        }
    }

    if (minPrice !== undefined) {
        const minPriceNum = parseInt(minPrice);
        if (isNaN(minPriceNum) || minPriceNum < 0) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'minPrice' должен быть неотрицательным числом`);
        }
    }

    if (maxPrice !== undefined) {
        const maxPriceNum = parseInt(maxPrice);
        if (isNaN(maxPriceNum) || maxPriceNum < 0) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'maxPrice' должен быть неотрицательным числом`);
        }
    }

    if (minYear !== undefined && maxYear !== undefined && parseInt(minYear) > parseInt(maxYear)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'minYear' (${minYear}) не может быть больше 'maxYear' (${maxYear})`);
    }

    if (minPrice !== undefined && maxPrice !== undefined && parseInt(minPrice) > parseInt(maxPrice)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'minPrice' (${minPrice}) не может быть больше 'maxPrice' (${maxPrice})`);
    }

    if (sortBy !== undefined) {
        const validSortFields = ['id', 'title', 'artist', 'year', 'price'];
        if (!validSortFields.includes(sortBy.toLowerCase())) {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'sortBy' имеет недопустимое значение: '${sortBy}'. Допустимые значения: ${validSortFields.join(', ')}`);
        }
    }

    if (sortOrder !== undefined) {
        const lowerSortOrder = sortOrder.toLowerCase();
        if (lowerSortOrder !== 'asc' && lowerSortOrder !== 'desc') {
            return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'sortOrder' должен быть 'asc' или 'desc', получено: '${sortOrder}'`);
        }
    }

    next(); 
};

module.exports = validateQueryParams;