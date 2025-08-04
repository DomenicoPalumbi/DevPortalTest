export const theme = {
  colors: {
    primary: "#007bff",
    primaryDark: '#0056b3',
    secondary: "#6c757d",
    background: "#f8f9fa",
    text: "#212529",
    textSecondary: '#6c757d' // 👈 aggiunto
  },
  spacing: (factor: number) => `${factor * 8}px`,
};

export type ThemeType = typeof theme;
