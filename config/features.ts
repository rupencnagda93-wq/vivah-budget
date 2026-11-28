export const FEATURES = {
  snapBill: true,        // Photo AI bill scanning
  whatsappLog: true,     // Paste/forward WhatsApp payment messages
  payRequest: true,      // Delegated UPI approval links
  vendorCompare: true,   // Side-by-side vendor quote matrix
  sideSplit: true,       // Bride's Side vs. Groom's Side tracking
} as const;

export type FeatureKey = keyof typeof FEATURES;
