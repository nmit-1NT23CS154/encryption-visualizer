export const caesarEncrypt = (text, shift) => {
  shift = shift % 26;

  return text
    .split("")
    .map((char) => {
      if (/[a-z]/.test(char)) {
        return String.fromCharCode(
          ((char.charCodeAt(0) - 97 + shift) % 26) + 97
        );
      } else if (/[A-Z]/.test(char)) {
        return String.fromCharCode(
          ((char.charCodeAt(0) - 65 + shift) % 26) + 65
        );
      }
      return char;
    })
    .join("");
};

export const caesarDecrypt = (text, shift) => {
  return caesarEncrypt(text, 26 - (shift % 26));
};