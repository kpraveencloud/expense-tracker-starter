// One color per category, shared by the summary strip and the chart so a category
// reads the same everywhere.
const CATEGORY_COLORS = {
  housing: "#3E5C76",
  food: "#C08A2E",
  utilities: "#6B8F71",
  transport: "#7A5C8E",
  entertainment: "#B5566E",
  salary: "#2F6F5E",
  other: "#8A9499",
};

export const categoryColor = (category) => CATEGORY_COLORS[category] ?? CATEGORY_COLORS.other;

export const categoryLabel = (category) => category.charAt(0).toUpperCase() + category.slice(1);

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export const formatMoney = (value) => money.format(value);

const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

// Parse "YYYY-MM-DD" as a local date; new Date("YYYY-MM-DD") would be UTC and can shift a day.
export const formatDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return shortDate.format(new Date(y, m - 1, d));
};
