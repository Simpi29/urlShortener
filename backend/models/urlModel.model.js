import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  originalURL: {
    type: String,
    required: true,
  },
  shortId: {
    type: String,
    required: true,
  },
});

const UrlModel = mongoose.model("Url", urlSchema);

export default UrlModel;
