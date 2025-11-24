// utils/encryption.js

const crypto = require("crypto");

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
const IV = Buffer.alloc(16, 0);

module.exports = {

  encrypt(text) {
    if (!text) return "";
    const cipher = crypto.createCipheriv("aes-256-cbc", Buffer.from(ENCRYPTION_KEY), IV);
    let encrypted = cipher.update(text.toString());
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    return encrypted.toString("hex");
  },

  decrypt(hash) {
    if (!hash) return "";
    const decipher = crypto.createDecipheriv("aes-256-cbc", Buffer.from(ENCRYPTION_KEY), IV);
    let decrypted = decipher.update(Buffer.from(hash, "hex"));
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString();
  }
};
