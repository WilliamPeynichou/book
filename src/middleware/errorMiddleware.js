const errorMiddleware = (req, res) => {
    console.log('error 404');
    res.status(404).json({
        message: 'Route not found',
        data: null
    });
}

module.exports = errorMiddleware;

