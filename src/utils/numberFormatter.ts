export const NumberFormatter = {
  file_size: (value: number) => {
    const formatted = Intl.NumberFormat("en", {
      notation: "compact",
    }).format(value);

    if (formatted.includes("B")) return formatted.replace("B", "GB");

    return formatted + "B";
  },
  compact: Intl.NumberFormat("en", {
    notation: "compact",
  }).format,
};
