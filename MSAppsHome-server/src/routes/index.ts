import express from "express";
import { getPhotos } from "../controllers/index.ts";

const router = express.Router();

router.get("/photos", getPhotos);

export default router;
