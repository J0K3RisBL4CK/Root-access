const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getMonthName(monthNumber) {
  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    return "Invalid Month";
  }

  return months[monthNumber - 1];
}

module.exports = getMonthName;
