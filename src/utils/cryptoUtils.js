export async function generateHash(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function generateSimpleKey() {
  return Math.random().toString(36).substring(2, 12);
}

export function encryptText(text, key) {
  let encrypted = "";

  for (let i = 0; i < text.length; i++) {
    encrypted += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    );
  }

  return btoa(encrypted);
}

export function decryptText(encryptedText, key) {
  try {
    const decoded = atob(encryptedText);
    let decrypted = "";

    for (let i = 0; i < decoded.length; i++) {
      decrypted += String.fromCharCode(
        decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      );
    }

    return decrypted;
  } catch {
    return "Invalid encrypted text or key";
  }
}