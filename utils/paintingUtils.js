const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    return paintings.filter(painting =>
        painting.title.toLowerCase().includes(searchTerm) ||
        painting.artist.toLowerCase().includes(searchTerm) ||
        painting.description.toLowerCase().includes(searchTerm)
    );
};

const applyFilters = (paintings, filters) => {
    let filtered = [...paintings]; 

    if (filters.genre) {
        const genreTerm = filters.genre.toLowerCase();
        filtered = filtered.filter(painting =>
            painting.genre.some(g => g.toLowerCase().includes(genreTerm))
        );
    }

    if (filters.artist) {
        const artistTerm = filters.artist.toLowerCase();
        filtered = filtered.filter(painting =>
            painting.artist.toLowerCase().includes(artistTerm)
        );
    }

    if (filters.minYear) {
        const minYearNum = parseInt(filters.minYear);
        if (!isNaN(minYearNum)) {
            filtered = filtered.filter(painting => painting.year >= minYearNum);
        }
    }

    if (filters.maxYear) {
        const maxYearNum = parseInt(filters.maxYear);
        if (!isNaN(maxYearNum)) {
            filtered = filtered.filter(painting => painting.year <= maxYearNum);
        }
    }

    if (filters.minPrice) {
        const minPriceNum = parseInt(filters.minPrice);
        if (!isNaN(minPriceNum)) {
            filtered = filtered.filter(painting => painting.price >= minPriceNum);
        }
    }

    if (filters.maxPrice) {
        const maxPriceNum = parseInt(filters.maxPrice);
        if (!isNaN(maxPriceNum)) {
            filtered = filtered.filter(painting => painting.price <= maxPriceNum);
        }
    }

    if (filters.featured !== undefined) {
        const featuredBool = filters.featured === 'true';
        filtered = filtered.filter(painting => painting.isFeatured === featuredBool);
    }

    return filtered;
};

const applyPagination = (paintings, page, limit) => {
    const pageNum = Math.max(1, parseInt(page)); 
    const limitNum = Math.max(1, parseInt(limit)); 

    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    const slicedData = paintings.slice(startIndex, endIndex);

    return {
        data: slicedData, 
        pagination: {
            currentPage: pageNum,
            totalPages: Math.ceil(paintings.length / limitNum),
            itemsPerPage: limitNum,
            totalItems: paintings.length,
            hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
            hasPrevPage: pageNum > 1
        }
    };
};

const applySorting = (paintings, sortBy = 'title', sortOrder = 'asc') => {
    const validSortFields = ['id', 'title', 'artist', 'year', 'price'];

    if (!validSortFields.includes(sortBy)) {
        console.warn(`Поле сортировки '${sortBy}' не поддерживается. Используется сортировка по умолчанию.`);
        sortBy = 'title'; 
    }

    const order = sortOrder.toLowerCase() === 'desc' ? -1 : 1;

    const sortedPaintings = [...paintings];

    sortedPaintings.sort((a, b) => {
        let valueA = a[sortBy];
        let valueB = b[sortBy];

        if (typeof valueA === 'string') valueA = valueA.toLowerCase();
        if (typeof valueB === 'string') valueB = valueB.toLowerCase();

        if (valueA < valueB) return -1 * order;
        if (valueA > valueB) return 1 * order;
        return 0;
    });

    return sortedPaintings;
};

module.exports = {
    applySearch,
    applyFilters,
    applyPagination,
    applySorting
    
};

