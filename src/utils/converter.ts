export const asciiToBinary = (text: string): string => {
  return text
    .split('')
    .map(char => {
      const binary = char.charCodeAt(0).toString(2);
      return binary.padStart(8, '0');
    })
    .join(' ');
};

export const binaryToAscii = (binary: string): string => {
  // Remove extra spaces and split by space or every 8 characters
  const cleanBinary = binary.replace(/\s+/g, ' ').trim();
  const binaryGroups = cleanBinary.includes(' ') 
    ? cleanBinary.split(' ')
    : cleanBinary.match(/.{1,8}/g) || [];

  return binaryGroups
    .map(binaryGroup => {
      // Pad with leading zeros if needed
      const paddedBinary = binaryGroup.padStart(8, '0');
      const charCode = parseInt(paddedBinary, 2);
      
      // Check if it's a valid ASCII character (0-127)
      if (charCode >= 0 && charCode <= 127) {
        return String.fromCharCode(charCode);
      }
      return '';
    })
    .join('');
};

export const isValidAscii = (text: string): boolean => {
  // Only allow printable ASCII characters (32-126) plus common whitespace characters
  return /^[\x20-\x7E\t\n\r]*$/.test(text);
};

export const isValidBinary = (text: string): boolean => {
  // Allow only 0, 1, and spaces
  return /^[01\s]*$/.test(text);
};