const { paintings } = require('./paintingController');

const getGalleryInfo = (req, res) => {
    const totalPaintings = paintings.length;
    res.json({
        name: "My Picture Gallery",
        totalItems: totalPaintings,
        description: "A collection of famous paintings."
    });
};

module.exports = {
    getGalleryInfo
};