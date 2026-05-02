import CryptoJS from "crypto-js";

export const generateHash = (text, type) => {
  switch (type) {
    case "SHA-256":
      return CryptoJS.SHA256(text).toString();
    case "MD5":
      return CryptoJS.MD5(text).toString();
    case "SHA-1":
      return CryptoJS.SHA1(text).toString();
    default:
      return "";
  }
};