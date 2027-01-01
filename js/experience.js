// First job: September 2016.
const CAREER_START = { year: 2016, month: 9 };

// Complete years: the current year only counts from the month in which the career started.
export function yearsOfExperience(now) {
  const years = now.getFullYear() - CAREER_START.year;

  return now.getMonth() + 1 >= CAREER_START.month ? years : years - 1;
}

// The number in the HTML is only the value for those who open the page without JavaScript.
export function showYearsOfExperience(document, now) {
  const years = String(yearsOfExperience(now));

  document.querySelectorAll('.years-experience').forEach(element => {
    element.value = years;
    element.textContent = years;
  });
}

export function showCurrentYear(document, now) {
  document.getElementById('current-year').textContent = now.getFullYear();
}
