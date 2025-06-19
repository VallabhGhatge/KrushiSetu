import { themes } from "./themes";
import { fontThemes } from "./fontTheme";


if(! localStorage.getItem("theme") ){
  localStorage.setItem("theme", "classic");
}

if(! localStorage.getItem("fontTheme") ){
  localStorage.setItem("fontTheme", "classic");
}

const storedTheme = localStorage.getItem("theme") ;

const currentTheme = themes[storedTheme] || themes.classic;

const storedFontTheme = localStorage.getItem("fontTheme");

const currentFontTheme = fontThemes[storedFontTheme] || fontThemes.classic;

export const colors = {
  background_light: currentTheme.background_light,
  background2: currentTheme.background2,
  background3: currentTheme.background3,
  text: currentTheme.text,
  link: currentTheme.link,
  border: currentTheme.border,
  primary: currentTheme.primary,
  primary_dark: currentTheme.primary_dark,
  primary_light: currentTheme.primary_light,
  button: currentTheme.button,
  light: currentTheme.light,
  dark: currentTheme.dark,
  red: currentTheme.red,
  sold: currentTheme.sold,
};

// fonts family
export const fonts = {
  poppins: currentFontTheme.poppins,
  // secondary: currentFontTheme.secondary,
  // heading: currentFontTheme.heading,
};

//font size
export const size = {
  title: "24px",
  subtitle: "20px",
  label: "18px",
  text: "16px",
  formLabel: "14px",
};
