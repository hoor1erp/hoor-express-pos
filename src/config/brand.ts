// Brand Configuration
// Extracted from the provided SVG logo

export const brandConfig = {
  // Brand Colors (extracted from SVG)
  colors: {
    primary: '#483C8F',      // Main brand purple
    secondary: '#0588F3',    // Bright blue
    accent: '#048BF8',       // Medium blue
    tertiary: '#038DFD',     // Light blue
    dark: '#231C4C',         // Dark purple
    darker: '#151344',       // Darker purple
    light: '#5947A4',        // Light purple
    gradient: {
      primary: 'linear-gradient(135deg, #483C8F 0%, #0588F3 100%)',
      secondary: 'linear-gradient(135deg, #048BF8 0%, #038DFD 100%)',
      accent: 'linear-gradient(135deg, #231C4C 0%, #483C8F 100%)'
    }
  },

  // Logo Configuration
  logo: {
    svg: '/src/assets/logo.svg',
    alt: 'HOOR ONE POS',
    sizes: {
      small: { width: 32, height: 32 },
      medium: { width: 48, height: 48 },
      large: { width: 64, height: 64 },
      xlarge: { width: 128, height: 128 }
    }
  },

  // Typography
  typography: {
    fontFamily: {
      primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      secondary: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      mono: '"JetBrains Mono", "Fira Code", Consolas, monospace'
    }
  },

  // Theme Configuration
  theme: {
    light: {
      background: '#FFFFFF',
      surface: '#F8FAFC',
      surfaceVariant: '#F1F5F9',
      onSurface: '#1E293B',
      onSurfaceVariant: '#64748B',
      border: '#E2E8F0',
      borderVariant: '#CBD5E1'
    },
    dark: {
      background: '#0F172A',
      surface: '#1E293B',
      surfaceVariant: '#334155',
      onSurface: '#F8FAFC',
      onSurfaceVariant: '#CBD5E1',
      border: '#475569',
      borderVariant: '#64748B'
    }
  },

  // Component Styling
  components: {
    button: {
      borderRadius: '8px',
      padding: {
        small: '8px 16px',
        medium: '12px 24px',
        large: '16px 32px'
      }
    },
    card: {
      borderRadius: '12px',
      shadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
      shadowHover: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
    },
    input: {
      borderRadius: '6px',
      padding: '12px 16px'
    }
  },

  // Animation
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms'
    },
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }
}

// CSS Custom Properties for easy theming
export const cssVariables = {
  '--brand-primary': brandConfig.colors.primary,
  '--brand-secondary': brandConfig.colors.secondary,
  '--brand-accent': brandConfig.colors.accent,
  '--brand-tertiary': brandConfig.colors.tertiary,
  '--brand-dark': brandConfig.colors.dark,
  '--brand-darker': brandConfig.colors.darker,
  '--brand-light': brandConfig.colors.light,
  '--brand-gradient-primary': brandConfig.colors.gradient.primary,
  '--brand-gradient-secondary': brandConfig.colors.gradient.secondary,
  '--brand-gradient-accent': brandConfig.colors.gradient.accent,
  '--font-family-primary': brandConfig.typography.fontFamily.primary,
  '--font-family-secondary': brandConfig.typography.fontFamily.secondary,
  '--font-family-mono': brandConfig.typography.fontFamily.mono,
  '--border-radius-button': brandConfig.components.button.borderRadius,
  '--border-radius-card': brandConfig.components.card.borderRadius,
  '--border-radius-input': brandConfig.components.input.borderRadius,
  '--animation-duration-fast': brandConfig.animation.duration.fast,
  '--animation-duration-normal': brandConfig.animation.duration.normal,
  '--animation-duration-slow': brandConfig.animation.duration.slow,
  '--animation-easing-default': brandConfig.animation.easing.default
}

// Tailwind CSS color extensions
export const tailwindColors = {
  brand: {
    50: '#F5F3FF',
    100: '#EDE9FE',
    200: '#DDD6FE',
    300: '#C4B5FD',
    400: '#A78BFA',
    500: brandConfig.colors.primary,
    600: '#7C3AED',
    700: '#6D28D9',
    800: '#5B21B6',
    900: '#4C1D95',
    950: '#2E1065'
  },
  secondary: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: brandConfig.colors.secondary,
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A',
    950: '#172554'
  }
}

export default brandConfig