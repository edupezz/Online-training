export const DateFormatter = {
  short: new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
  }).format,
};
