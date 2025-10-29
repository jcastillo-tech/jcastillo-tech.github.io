const motos = [
  // 🏍️ MOTOCROSS
  { nombre: "Honda CRF450R", tipo: "motocross", precio: "$9,599", imagen: "img/Honda CRF450R.jpg" },
  { nombre: "KTM 250 SX-F", tipo: "motocross", precio: "$9,299", imagen: "img/KTM 250 SX-F.jpg" },
  { nombre: "Suzuki RM-Z450", tipo: "motocross", precio: "$8,999", imagen: "img/Suzuki RM-Z450.webp" },
  { nombre: "Kawasaki KX450", tipo: "motocross", precio: "$9,499", imagen: "img/Kawasaki KX450.avif" },

  // 🌲 ENDURO
  { nombre: "Yamaha WR450F", tipo: "enduro", precio: "$9,799", imagen: "img/Yamaha WR450F.webp" },
  { nombre: "Husqvarna FE 450", tipo: "enduro", precio: "$10,299", imagen: "img/2017-FE450-Static3.webp" },
 { nombre: "Beta RR 430", tipo: "enduro", precio: "$9,999", imagen: "img/eta RR 430.jpg" },

  // 🧗 TRIAL
  { nombre: "GasGas TXT Racing 300", tipo: "trial", precio: "$8,199", imagen: "img/GasGas TXT Racing 300.webp" },
 { nombre: "Montesa Cota 301RR", tipo: "trial", precio: "$9,299", imagen: "img/Montesa Cota 301RR.jpg" },

 { nombre: "TRRS One R 300", tipo: "trial", precio: "$8,899", imagen: "img/TRRS One R 300.jpg" },

  { nombre: "Vertigo Nitro RS 300", tipo: "trial", precio: "$9,499", imagen: "img/Vertigo Nitro RS 300.jpg" }

];


const container = document.getElementById("motos-container");
const searchInput = document.getElementById("buscar");
const searchBtn = document.getElementById("btnBuscar");
const form = document.getElementById("form-contacto");

// Mostrar motos
function mostrarMotos(lista) {
  container.innerHTML = "";
  lista.forEach(moto => {
    const card = document.createElement("div");
    card.classList.add("moto-card");
    card.innerHTML = `
      <img src="${moto.imagen}" alt="${moto.nombre}">
      <h3>${moto.nombre}</h3>
      <p>${moto.precio}</p>
    `;
    container.appendChild(card);
  });
}

// Mostrar todas al inicio
mostrarMotos(motos);

// Filtrar por tipo
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const tipo = btn.dataset.filter;
    if (tipo === "todas") mostrarMotos(motos);
    else mostrarMotos(motos.filter(m => m.tipo === tipo));
  });
});

// Buscar motos por nombre
searchBtn.addEventListener("click", () => {
  const texto = searchInput.value.toLowerCase().trim();
  mostrarMotos(motos.filter(m => m.nombre.toLowerCase().includes(texto)));
});

searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchBtn.click();
  }
});

// Enviar mensaje al propietario
form.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  
  if (!nombre || !email || !mensaje) {
    alert("Por favor completa todos los campos.");
    return;
  }

  alert(`✅ Gracias, ${nombre}. Tu mensaje fue enviado con éxito.`);
  form.reset();
});
