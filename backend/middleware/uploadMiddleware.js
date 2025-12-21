const multer = require('multer');
const path = require('path');
const fs = require('fs'); // Import fs module for directory creation

const uploadsDir = path.join(__dirname, '../uploads');
const depositImagesDir = path.join(uploadsDir, 'deposit_images');

// Ensure upload directories exist
fs.mkdirSync(uploadsDir, { recursive: true });
fs.mkdirSync(depositImagesDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, depositImagesDir);
  },
  filename: (req, file, cb) => {
    // Generate a unique filename: fieldname-timestamp.ext
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  // Accept only image files
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const uploadDepositImage = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5 // 5MB file size limit
  }
});

module.exports = { uploadDepositImage };
