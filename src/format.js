const wholeDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const withCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const formatMoney = (amount) =>
  (Number.isInteger(amount) ? wholeDollars : withCents).format(amount);

// Parse as local time; a bare "YYYY-MM-DD" is read as UTC and can shift back a day.
export const formatDate = (date) => shortDate.format(new Date(`${date}T00:00`));

export const formatCategory = (category) => category.charAt(0).toUpperCase() + category.slice(1);
