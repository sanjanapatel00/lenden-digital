import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Ensure upload dir exists
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

// Configure multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads"),
    filename: (req, file, cb) => {
        const ext = file.originalname.split(".").pop();
        cb(null, `${Date.now()}.${ext}`);
    },
});
const upload = multer({ storage });

app.post("/upload", upload.single("photo"), (req, res) => {
    if (!req.file) return res.json({ success: false, message: "No file uploaded" });

    return res.json({
        success: true,
        path: `uploads/${req.file.filename}`,
    });
});

// Serve uploads folder
app.use("/uploads", express.static("uploads"));

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
