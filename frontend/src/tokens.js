/**
 * AMu Restaurant Design Tokens
 * Brand colors, typography, and design system
 */

export const colors = {
  // Primary Colors
  cream: '#f5f1ed',      // Off-white, warm cream
  gold: '#d4a574',       // Warm gold/amber
  crimson: '#8b1a2c',    // Deep burgundy/crimson red
  
  // Neutral Colors
  bg: '#0a0406',         // Deep dark brown/black background
  borderStrong: '#4a4244', // Strong border color
  creamDim: '#d4cfc8',   // Dimmed cream for secondary text
  
  // Utility Colors
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
}

export const typography = {
  // Font Families
  serif: "'Georgia', 'Garamond', serif",
  sansSerif: "'Outfit', 'System-ui', '-apple-system', 'Segoe UI', sans-serif",
  mono: "'Monaco', 'Courier New', monospace",
  
  // Font Sizes (with responsive clamps)
  h1: 'clamp(3.5rem, 10vw, 8rem)',
  h2: 'clamp(2.5rem, 8vw, 4rem)',
  h3: 'clamp(1.5rem, 5vw, 2.5rem)',
  body: '1rem',
  small: '0.875rem',
  xs: '0.75rem',
  
  // Font Weights
  light: 300,
  regular: 400,
  semibold: 600,
  bold: 700,
  extrabold: 900,
  
  // Letter Spacing
  normal: 'normal',
  widest: '0.3em',
  tighter: '-0.02em',
  
  // Line Heights
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
}

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '2.5rem',
  '3xl': '3rem',
}

export const animations = {
  fadeIn: 'fade-in 0.6s ease-out forwards',
  fadeUp: 'fade-up 0.6s ease-out forwards',
  float: 'float 3s ease-in-out infinite',
  bounce: 'bounce 1s infinite',
}

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
}

export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}
