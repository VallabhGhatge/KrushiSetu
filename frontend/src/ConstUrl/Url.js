const isLocal = typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
export const url = isLocal ? "http://localhost:5000" : "https://api.krushisetu.com";
export const admin = "vallabh.ssww@gmail.com";
export const rzkey = `rzp_test_RuGaghXNGVGs9W`;
