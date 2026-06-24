// Light Mode Colors (British Refined + Pastel Warm)
export const lightColors = {
  // Neutrals
  background: "#faf9f7",      // Warm cream
  surface: "#ffffff",          // Pure white
  surfaceAlt: "#f5f1e8",       // Soft cream
  border: "#e5dfd5",           // Warm beige
  textPrimary: "#2d2520",      // Dark taupe
  textSecondary: "#6b6560",    // Muted brown
  textTertiary: "#9d9490",     // Soft gray-brown
  
  // Pastel Accents (Warm)
  primary: "#a8d5ba",          // Sage Green
  secondary: "#d4a5a5",        // Dusty Rose
  tertiary: "#e8d5b7",         // Soft Gold
  accent: "#9bc4cb",           // Muted Blue
  success: "#a8d5ba",          // Sage (same as primary)
  warning: "#d4a5a5",          // Dusty Rose
  error: "#c4949f",            // Muted Red
  info: "#9bc4cb",             // Muted Blue
  
  // Extended for components
  overlay: "rgba(0, 0, 0, 0.1)",
  shadowLight: "rgba(0, 0, 0, 0.04)",
  shadowMedium: "rgba(0, 0, 0, 0.08)",
};

// Dark Mode Colors
export const darkColors = {
  background: "#0f0d0b",
  surface: "#1a1815",
  surfaceAlt: "#242118",
  border: "#3a3530",
  textPrimary: "#f5f1e8",
  textSecondary: "#c9bfb5",
  textTertiary: "#8d8380",
  
  // Same accent colors for consistency
  primary: "#a8d5ba",
  secondary: "#d4a5a5",
  tertiary: "#e8d5b7",
  accent: "#9bc4cb",
  success: "#a8d5ba",
  warning: "#d4a5a5",
  error: "#c4949f",
  info: "#9bc4cb",
  
  // Extended for components
  overlay: "rgba(0, 0, 0, 0.3)",
  shadowLight: "rgba(0, 0, 0, 0.2)",
  shadowMedium: "rgba(0, 0, 0, 0.3)",
};

export const getColors = (isDark) => isDark ? darkColors : lightColors;