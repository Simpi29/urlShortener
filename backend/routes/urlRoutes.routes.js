import express from "express";
import { nanoid } from "nanoid";
import UrlModel from "../models/urlModel.model.js";

const router = express.Router();

// Create short URL
router.post("/shorten", async (req, res) => {
  const { originalURL } = req.body;
  const shortId = nanoid(7);

  try {
    if (!originalURL) return res.status(400).json({ error: "Missing originalURL" });

    const newUrl = new UrlModel({ originalURL, shortId });
    await newUrl.save();

    const urlObj = new URL(originalURL);
    const domain = urlObj.origin;
    const shortURL = `${domain}/${shortId}`
    
    res.status(201).json({ shortURL: shortURL });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Redirect
router.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;
  try {
    const urlEntry = await UrlModel.findOne({ shortId });
    if (urlEntry) return res.redirect(urlEntry.originalURL);
    res.status(404).json({ error: "URL not found" });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
