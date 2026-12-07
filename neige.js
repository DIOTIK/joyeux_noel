// ==========================================
// PARTIE 1 : LES ETOILES QUI CLIGNOTENT
// ==========================================
const canvasEtoiles = document.getElementById('etoiles');
const ctxE = canvasEtoiles.getContext('2d');
canvasEtoiles.width = window.innerWidth;
canvasEtoiles.height = window.innerHeight;

let etoiles = [];
// 👇 MODIFIE ICI : nombre d'étoiles. 120 = beaucoup, 50 = peu
for (let i = 0; i < 120; i++) {
  etoiles.push({
    x: Math.random() * canvasEtoiles.width,
    y: Math.random() * canvasEtoiles.height,
    // 👇 MODIFIE ICI : taille des étoiles
    r: Math.random() * 1.5 + 0.5,
    clignote: Math.random() * Math.PI * 2
  });
}

function dessinerEtoiles() {
  ctxE.clearRect(0, 0, canvasEtoiles.width, canvasEtoiles.height);
  etoiles.forEach(e => {
    e.clignote += 0.05;
    let opacite = 0.5 + Math.sin(e.clignote) * 0.5;
    ctxE.beginPath();
    ctxE.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctxE.fillStyle = `rgba(255,255,255,${opacite})`;
    ctxE.fill();
  });
  requestAnimationFrame(dessinerEtoiles);
}
dessinerEtoiles();

// ==========================================
// PARTIE 2 : LA NEIGE QUI TOMBE
// ==========================================
const canvasNeige = document.getElementById('neige');
const ctxN = canvasNeige.getContext('2d');
canvasNeige.width = window.innerWidth;
canvasNeige.height = window.innerHeight;

let flocons = [];
// 👇 MODIFIE ICI : nombre de flocons. 150 = beaucoup, 70 = peu
for (let i = 0; i < 150; i++) {
  flocons.push({
    x: Math.random() * canvasNeige.width,
    y: Math.random() * canvasNeige.height,
    // 👇 MODIFIE ICI : taille des flocons
    r: Math.random() * 3 + 1,
    // 👇 MODIFIE ICI : vitesse de chute
    vitesse: Math.random() * 1.5 + 0.5,
    balancement: Math.random() * Math.PI * 2
  });
}

function dessinerNeige() {
  ctxN.clearRect(0, 0, canvasNeige.width, canvasNeige.height);
  ctxN.fillStyle = "white";
  flocons.forEach(f => {
    f.y += f.vitesse;
    f.balancement += 0.01;
    f.x += Math.sin(f.balancement) * 0.5;
    if (f.y > canvasNeige.height) {
      f.y = -10;
      f.x = Math.random() * canvasNeige.width;
    }
    ctxN.beginPath();
    ctxN.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctxN.fill();
  });
  requestAnimationFrame(dessinerNeige);
}
dessinerNeige();
