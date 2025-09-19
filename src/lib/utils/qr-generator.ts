// QR Code generation utility
export const generateQRCode = (dogId: string): string => {
  const baseUrl = window.location.origin;
  return `${baseUrl}/dog/${dogId}`;
};

export const generateCollarCode = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 6);
  return `STRAY-${timestamp}${random}`.toUpperCase();
};

export const parseCollarCode = (code: string): { valid: boolean; dogId?: string } => {
  const cleaned = code.replace(/\s+/g, '').toUpperCase();
  
  // Handle different QR code formats
  if (cleaned.includes('/dog/')) {
    // Full URL format: https://domain.com/dog/STRAY-0001
    const dogId = cleaned.split('/dog/')[1];
    return { valid: true, dogId };
  } else if (cleaned.startsWith('STRAY-') && cleaned.length >= 10) {
    // Direct collar code format: STRAY-0001
    return { valid: true, dogId: cleaned };
  } else if (cleaned.match(/^[A-Z0-9-]+$/)) {
    // Generic alphanumeric code - assume it's a collar code
    return { valid: true, dogId: cleaned };
  }
  
  return { valid: false };
};

export const formatCollarCodeForDisplay = (code: string): string => {
  const cleaned = code.replace(/\s+/g, '').toUpperCase();
  return cleaned.replace(/(.{5})/g, '$1-').replace(/-$/, '');
};

export const isValidQRCode = (data: string): boolean => {
  // Check if it's a URL pointing to a dog profile
  if (data.includes('/dog/')) return true;
  
  // Check if it's a collar code format
  if (data.match(/^STRAY-[A-Z0-9]+$/i)) return true;
  
  // Check if it's a generic alphanumeric code
  if (data.match(/^[A-Z0-9-]{4,20}$/i)) return true;
  
  return false;
};