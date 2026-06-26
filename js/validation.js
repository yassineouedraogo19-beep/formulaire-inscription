// Validation email
function validerEmail(valeur) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(valeur);
}

// Validation mot de passe
function validerMotDePasse(valeur) {
  const longueurOk = valeur.length >= 8;
  const chiffreOk = /[0-9]/.test(valeur);
  const majusculeOk = /[A-Z]/.test(valeur);
  return longueurOk && chiffreOk && majusculeOk;
}