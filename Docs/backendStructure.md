Backend (Node + Express)
Backend/
│
├── src/
│   │
│   ├── config/
│   │
│   ├── controllers/
│   │
│   ├── services/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │
│   ├── middleware/
│   │
│   ├── utils/
│   │
│   ├── validators/
│   │
│   ├── prompts/
│   │
│   ├── uploads/
│   │
│   ├── app.js
│   └── server.js
│
├── .env
└── package.json

Purpose of Each Folder
config/
Configuration files.

db.js
gemini.js
controllers/

Receive request and return response.

Example:
authController.js
roastController.js

Controller should be thin.

services/

Actual business logic.

Example:

authService.js
roastService.js
pdfService.js

This is where most logic lives.

Many beginners skip this layer.

Don't.

models/

MongoDB schemas.

Example:

User.js
Roast.js
routes/

Endpoints.

Example:

authRoutes.js
roastRoutes.js
middleware/

Examples:

authMiddleware.js
errorMiddleware.js
uploadMiddleware.js
validators/

Request validation.

Examples:

loginValidator.js
registerValidator.js
roastValidator.js
prompts/

Very useful for AI projects.

resumeRoastPrompt.js
resumeAnalysisPrompt.js

Keep prompts separate.

Do not hardcode prompts inside controllers.

uploads/

Temporary PDF storage.

resume.pdf

Later you can move to Cloudinary or AWS S3.

Database Models

Initially only two:

User
Roast
User
name
email
password
createdAt
Roast
userId
resumeText
score
feedback
createdAt