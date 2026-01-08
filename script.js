// Lien entre les l'HTML et le JS
const options = ['Pierre', 'Feuille', 'Ciseaux'];
const result = document.querySelector('#result');
const pierre = document.querySelector('#pierre');
const feuille = document.querySelector('#feuille');
const ciseaux = document.querySelector('#ciseaux');

// Déclaration des événements au clic sur les boutons
pierre.addEventListener('click', function() {
  jouer('Pierre'); 
});
feuille.addEventListener('click', function() {
  jouer('Feuille');
});
ciseaux.addEventListener('click', function() {
  jouer('Ciseaux'); 
});

// Fonctionnement de l'aléatoire pour les choix de l'ordis
function choixOrdi() {
  return options[Math.floor(Math.random() * options.length)];
}

// La fonction prend en compte le choix du joueur
function jouer(choixJoueur) {
  // Elle demande à l’ordi de choisir au hasard
  const ordi = choixOrdi();
  let message;
  
  // Elle compare le choix avec celui de l’ordi (égalité, victoire ou défaite)
  if (choixJoueur === ordi) {
    message = 'il y a égalité.';
  } else if (
    (choixJoueur === 'Pierre' && ordi === 'Ciseaux') ||
    (choixJoueur === 'Feuille' && ordi === 'Pierre') ||
    (choixJoueur === 'Ciseaux' && ordi === 'Feuille')
  ) {
    message = 'tu as gagné !';
  } else {
    message = 'tu as perdu !';
  }
  // Elle affiche le résultat sur la page
  result.textContent = 'L\'ordi à fait ' + ordi + ', ' + message;
}