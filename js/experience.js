// Primeiro emprego: setembro de 2016.
const CAREER_START = { year: 2016, month: 9 };

// Anos completos: o ano corrente só conta a partir do mês em que a carreira começou.
export function yearsOfExperience(now) {
  const years = now.getFullYear() - CAREER_START.year;

  return now.getMonth() + 1 >= CAREER_START.month ? years : years - 1;
}

// O número que está no HTML é só o valor para quem abre sem JavaScript.
export function showYearsOfExperience(document, now) {
  const years = String(yearsOfExperience(now));

  document.querySelectorAll('.anos-exp').forEach(element => {
    element.value = years;
    element.textContent = years;
  });
}

export function showCurrentYear(document, now) {
  document.getElementById('ano').textContent = now.getFullYear();
}
