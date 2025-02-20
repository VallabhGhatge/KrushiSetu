import { themes } from "./themes";

const storedTheme = localStorage.getItem("theme");
const currentTheme = themes[storedTheme] || themes.classic;

export const colors = {
  background: currentTheme.background,
  background2: currentTheme.background2,
  background3: currentTheme.background3,
  text: currentTheme.text,
  link: currentTheme.link,
  border: currentTheme.border,
  primary: currentTheme.primary,
  primary_dark: currentTheme.primary_dark,
  primary_light: currentTheme.primary_light,
  button: currentTheme.button,
  button1: currentTheme.button1,
  button2: currentTheme.button2,
  red: currentTheme.red,
  sold: currentTheme.sold,
};

// fonts family
export const fonts = {
  poppins: "Poppins",
};

//font size
export const size = {
  title: "24px",
  subtitle: "20px",
  label: "18px",
  text: "16px",
  formLabel: "14px",
};
