# Image Upload App - Backend

This is the backend part of the Image Upload App, which allows users to upload images and retrieve them from a MongoDB database. The backend is built using Node.js, Express, and MongoDB, with Cloudinary for image storage.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Technologies Used](#technologies-used)

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/image-upload-app.git
   ```

2. Navigate to the backend directory:
   ```
   cd image-upload-app/backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up your environment variables for MongoDB and Cloudinary. Create a `.env` file in the backend directory with the following variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   CLOUDINARY_URL=your_cloudinary_url
   ```

## Usage

To start the backend server, run:
```
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

- `POST /api/images/upload`: Upload an image.
- `GET /api/images`: Retrieve all uploaded images.

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- Cloudinary

For more details on the implementation, please refer to the source code in the `src` directory.