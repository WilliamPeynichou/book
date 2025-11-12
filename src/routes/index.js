const express = require('express');
const router = express.Router();

// Route de test
router.get('/test', (req, res) => {
    console.log('test')
    res.send('test');
});

module.exports = router;

