// Solo System 視覺語言：仿《我獨自升級》的系統視窗——
// 深邃黑藍背景、半透明面板、青藍色發光邊框。
export const colors = {
  background: "#04070F",
  panel: "rgba(10, 22, 44, 0.94)",
  panelInner: "rgba(8, 18, 36, 0.9)",
  panelBorder: "#2C5C9E",
  glow: "#3FC8F4",
  accent: "#5CD6FF",
  accentDim: "#3D89B8",
  text: "#E8F4FF",
  textDim: "#92A8C8",
  gold: "#FFD37E",
  danger: "#FF5470",
  success: "#59F0A8",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

// 發光邊框（iOS 用 shadow，Android 用 elevation 退化為一般陰影）
export const glowBorder = {
  borderWidth: 1,
  borderColor: colors.glow,
  shadowColor: colors.glow,
  shadowOpacity: 0.55,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 0 },
  elevation: 6,
} as const;
