File Service API

A backend application to upload, store, parse, and retrieve files with real-time progress tracking. Built with Node.js, Express, and MongoDB.

Setup Instructions
1. Clone the repository
git clone <repository-url>
cd file-service

2. Install dependencies
npm install

3. Create .env file

Create a .env file in the root directory with the following content:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/file-service

4. Create uploads folder
mkdir uploads

5. Start the server

For development (with nodemon):

npm run dev


For production:

npm start


Server will run at http://localhost:5000.

API Documentation
1. Upload a File

Method: POST

URL: /files

Headers: Content-Type: multipart/form-data

Body (form-data):

file → Choose a file to upload

Response Example:

{
  "file_id": "64fcd123abc4567890def123",
  "status": "uploading",
  "filename": "example.pdf",
  "created_at": "2025-08-21T08:00:00Z"
}

2. Get File Progress

Method: GET

URL: /files/:id/progress

Description: Returns the current upload or processing progress.

Response Example:

{
  "file_id": "64fcd123abc4567890def123",
  "status": "processing",
  "progress": 42
}

3. Get Parsed File Content

Method: GET

URL: /files/:id

Response Example (still processing):

{
  "message": "File upload or processing in progress. Please try again later."
}


Response Example (ready):

{
  "file_id": "64fcd123abc4567890def123",
  "content": [
    {"column1": "value1", "column2": "value2"},
    {"column1": "value3", "column2": "value4"}
  ]
}

4. List All Files

Method: GET

URL: /files

Response Example:

[
  {
    "file_id": "64fcd123abc4567890def123",
    "filename": "example.pdf",
    "status": "ready",
    "created_at": "2025-08-21T08:00:00Z"
  },
  {
    "file_id": "64fcd456abc7890123def456",
    "filename": "data.xlsx",
    "status": "processing",
    "created_at": "2025-08-21T08:05:00Z"
  }
]

5. Delete a File

Method: DELETE

URL: /files/:id

Response Example:

{
  "message": "File deleted successfully"
}
