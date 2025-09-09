import express from "express";
import multer from "multer";
import cors from "cors";
import { uploadBuffer } from "./cloudConfig.js";
import ImageFromText from "./text_image.js";
import TextAndImageToImage from "./text_image_to_image.js";

const app = express();
// Use memory storage to get the image buffer directly
const upload = multer({ storage: multer.memoryStorage() });
const port = 3001 || process.env.PORT;

// cors
app.use(cors({
    origin: ["http://localhost:3001", "http://localhost:8080"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware to parse JSON
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
// Example route
app.get('/', (req, res) => {
    res.send('Hello from Express!');
});

app.post('/generate-thumbnail-text', async (req, res) => {
    try {
        const { userInput } = req.body;
        let resultUser = await ImageFromText(userInput);
        res.status(200).send(resultUser);
    } catch (err) {
        res
            .status(500)
            .send({ error: "Internal Server Error", details: err.message });
    }
})

app.post('/generate-thumbnail-imagetext', upload.single('image'), async (req, res) => {
    try {
        const { userInput } = req.body;

        if (!req.file) {
            return res.status(400).send({ error: "No image file provided." });
        }

        // Upload the user's image from buffer to Cloudinary
        const userImageResult = await uploadBuffer(req.file.buffer);
        const userImageUrl = userImageResult.secure_url;

        // Pass the Cloudinary URL to the AI model
        const generatedImageBuffer = await TextAndImageToImage(userInput, userImageUrl);

        // Upload the generated image buffer to Cloudinary
        const generatedImageResult = await uploadBuffer(generatedImageBuffer);
        const generatedImageUrl = generatedImageResult.secure_url;

        res.status(200).send(generatedImageUrl);
    } catch (err) {
        res
            .status(500)
            .send({ error: "Internal Server Error", details: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});