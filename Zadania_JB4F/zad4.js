const crypto = require("crypto");
const fs = require("fs");

const encryptionAlgorithm = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const text = "Hello World";

const cipher = crypto.createCipheriv(encryptionAlgorithm, key, iv);
let encryptedText = cipher.update(text, "utf8", "hex") + cipher.final("hex");

const data = {
  encryptionAlgorithm,
  iv: iv.toString("hex"),
  key: key.toString("hex"),
  encryptedText,
};

fs.writeFileSync("encryptedText.json", JSON.stringify(data, null, 2));

console.log("Zaszyfrowano i zapisano tekst w pliku encryptedText.json");
