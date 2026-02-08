import express  from "express";
import { deleteThumbnail, genrateThumbnail } from "../controllers/ThumbnailController.js";
import protect from "../middlewares/auth.js";

const ThumbnailRouter = express.Router();

ThumbnailRouter.post('/generate',protect, genrateThumbnail)
ThumbnailRouter.delete('/delete/:id',protect, deleteThumbnail)

export default ThumbnailRouter