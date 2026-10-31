
import { encrypt, decrypt } from "./encryption.util.js";

const originalPassword = "Student@123456";

const encryptedPassword = encrypt(originalPassword);
const decryptedPassword = decrypt(encryptedPassword);

console.log("Original Password:", originalPassword);
console.log("Encrypted Password:", encryptedPassword);
console.log("Decrypted Password:", decryptedPassword);

console.log(
  "Encryption Test:",
  originalPassword === decryptedPassword ? "PASSED" : "FAILED"
);
