// utils/datauri.js
import path from "path";
import DatauriParser from "datauri/parser.js";

const parser = new DatauriParser();

const getDataUri = (file) => {
  if (!file) {
    throw new Error("No file provided to getDataUri()");
  }
  // keep the extension including the dot (e.g. ".jpg")
  const extName = path.extname(file.originalname);
  if (!extName) {
    throw new Error("Cannot determine file extension from originalname");
  }

  // parser.format(...) returns an object; `content` contains the data URI string
  const formatted = parser.format(extName, file.buffer);
  if (!formatted || !formatted.content) {
    throw new Error("Failed to create data URI from file");
  }

  // return the data URI string (e.g. "data:image/png;base64,...")
  return formatted.content;
};

export default getDataUri;
