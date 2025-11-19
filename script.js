// Ejemplos de ejecución
function ejecutarEjemplo1() {
  alert("¡Hola, Caballero!");
}

// Búsqueda interactiva
function buscar() {
    const searchTerm = document.querySelector('.search-bar').value.toLowerCase();
    const secciones = document.querySelectorAll('.section');
    
    secciones.forEach(seccion => {
        const contenido = seccion.textContent.toLowerCase();
        if (contenido.includes(searchTerm)) {
            seccion.style.display = 'block';
            seccion.style.animation = 'highlight 1s ease';
        } else {
            seccion.style.display = 'none';
        }
    });
}

// Menú interactivo con scroll suave
document.querySelectorAll('.sidebar a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({behavior: 'smooth'});
        }
    });
});

// Ejemplos interactivos
const ejemplos = {
    variables: `let nombre = "Caballero";
console.log("¡Saludos, " + nombre + "!");`,
    
    funciones: `function calcularPoder(fuerza, magia) {
    return fuerza * 2 + magia * 3;
}
let poderTotal = calcularPoder(5, 3);
console.log("Poder total: " + poderTotal);`,
    
    objetos: `const guerrero = {
    nombre: "Lancelot",
    nivel: 10,
    habilidades: ["espada", "escudo"]
};
console.log(guerrero);`
};

// Función para cargar ejemplos
function cargarEjemplo(tipo) {
    const codigoElement = document.getElementById('codigo');
    codigoElement.value = ejemplos[tipo];
}

// Mejorar la función ejecutarCodigo
function ejecutarCodigo() {
    let codigo = document.getElementById("codigo").value;
    const resultado = document.getElementById("resultado");
    
    try {
        // Crear un entorno seguro para eval
        const fn = new Function(codigo);
        console.old = console.log;
        let output = [];
        
        console.log = function(msg) {
            output.push(msg);
        };
        
        fn();
        console.log = console.old;
        
        resultado.innerHTML = `<div class="code-result success">
            Resultado:<br>${output.join('<br>')}
        </div>`;
    } catch(e) {
        resultado.innerHTML = `<div class="code-result error">
            Error: ${e.message}
        </div>`;
    }
}