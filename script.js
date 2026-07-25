document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- change names / add files here ---------- */
const artwork = [
  { file: 'img/Sona.png', title: 'Self Sona' },
  { file: 'img/WolfAndSheep.png', title: 'Survival' },  
  { file: 'img/Ambrosia.png',  title: 'Ambrosia' },
  { file: 'img/ArmorLighting.png',  title: 'Night Market' },
  { file: 'img/EyePull.png', title: 'Eyes' },
  { file: 'img/Complimentary.png', title: 'Complimentary Colors' },
  { file: 'img/AtticusCalibur.png',  title: 'Atticus Calibur' },
  { file: 'img/Bocchi.png',  title: 'Bocchi' },
  { file: 'img/Hand.png',  title: 'The Hand' },
  { file: 'img/Sky.png', title: 'Celestial Flight' },
  { file: 'img/Alucard.png', title: 'Virgil Alucard' },
  { file: 'img/WHC.png', title: 'Winged Head Club' },
  { file: 'img/Virgil1.png',  title: 'Virgil Hades' },
  { file: 'img/Virgil2.png',  title: 'Virgil Modern' },
  { file: 'img/TwistedNarrative.png', title: 'TwistedNarrative' }
];


/* ---------- helper ---------- */
function buildGrid(arr, targetClass) {
  const grid = document.querySelector(targetClass);
  arr.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img loading="lazy" src="${p.file}" alt="${p.title}">
      <div class="caption">${p.title}</div>`;
    grid.appendChild(card);
  });
}

/* ---------- fire ---------- */
buildGrid(artwork,  '.art-masonry');