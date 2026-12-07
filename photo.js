
// ==========================================
// 👇 CHOISIR UNE PHOTO + AFFICHER DIRECT
// ==========================================
document.getElementById('choisir-photo').addEventListener('change', function(e) {
  // 👇 1. On prend le fichier choisi
  let fichier = e.target.files[0];
  if (!fichier) return;

  // 👇 2. On vérifie que c'est bien une image
  if (!fichier.type.startsWith('image/')) {
    alert("Choisis une image stp !");
    return;
  }

  // 👇 3. On lit la photo et on l'affiche tout de suite
  let lecteur = new FileReader();
  lecteur.onload = function(event) {
    // 👇 On remplace l'image affichée par la nouvelle
    document.getElementById('ma-photo').src = event.target.result;

    // 👇 BONUS : On garde la photo même si on recharge la page
    // On la sauvegarde dans le navigateur
    try {
      localStorage.setItem('photo-choisie', event.target.result);
    } catch(err) {
      // Si la photo est trop grosse, on ne la sauvegarde pas, mais elle s'affiche quand même
    }
  };
  lecteur.readAsDataURL(fichier);
});

// 👇 BONUS : Au chargement de la page, si on avait déjà choisi une photo avant, on la remet
window.addEventListener('load', function() {
  let photoSauvegardee = localStorage.getItem('photo-choisie');
  if (photoSauvegardee) {
    document.getElementById('ma-photo').src = photoSauvegardee;
  }
});