const express = require('express');
const authMiddleware = require('../middleware/auth-middleware');
const adminMiddleware = require('../middleware/admin-middleware')
const uploadMiddleware = require('../middleware/upload-middleware')
const {uploadImageController, fetchImageController, deleteImageController} = require('../controllers/image-controller')

const router = express.Router();

//upload image
router.post(
    "/upload", 
    authMiddleware, 
    adminMiddleware, 
    uploadMiddleware.single('image'), 
    uploadImageController
    )

//to get all the images 
router.get("/get",authMiddleware, fetchImageController);

//delete image router
router.delete('/:id', authMiddleware, adminMiddleware, deleteImageController);

module.exports = router;

//6a5afebe62765010b7c23fa6