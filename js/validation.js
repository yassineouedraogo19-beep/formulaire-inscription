// Validation email
function validerEmail(valeur) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(valeur);
}