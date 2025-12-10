// ==========================================
// PARTE 1: LÓGICA DE LA CALCULADORA
// ==========================================

let currentShape = '';

function showForm(shape) {
    currentShape = shape;
    document.querySelector('.menu-container').style.display = 'none';
    document.querySelector('#calculation-area').style.display = 'block';

    const inputsContainer = document.getElementById('inputs-container');
    const title = document.getElementById('shape-title');
    inputsContainer.innerHTML = '';

    switch(shape) {
        case 'cubo':
            title.innerText = 'Volumen del Cubo';
            inputsContainer.innerHTML = `
                <div class="input-group">
                    <label>Lado (L):</label>
                    <input type="number" id="val1" placeholder="Ingresa el lado">
                </div>`;
            break;
        case 'esfera':
            title.innerText = 'Volumen de la Esfera';
            inputsContainer.innerHTML = `
                <div class="input-group">
                    <label>Radio (r):</label>
                    <input type="number" id="val1" placeholder="Ingresa el radio">
                </div>`;
            break;
        case 'cilindro':
            title.innerText = 'Volumen del Cilindro';
            inputsContainer.innerHTML = `
                <div class="input-group">
                    <label>Radio (r):</label>
                    <input type="number" id="val1" placeholder="Radio de la base">
                </div>
                <div class="input-group">
                    <label>Altura (h):</label>
                    <input type="number" id="val2" placeholder="Altura del cilindro">
                </div>`;
            break;
        case 'cono':
            title.innerText = 'Volumen del Cono';
            inputsContainer.innerHTML = `
                <div class="input-group">
                    <label>Radio (r):</label>
                    <input type="number" id="val1" placeholder="Radio de la base">
                </div>
                <div class="input-group">
                    <label>Altura (h):</label>
                    <input type="number" id="val2" placeholder="Altura del cono">
                </div>`;
            break;
        case 'piramide':
            title.innerText = 'Volumen de Pirámide Cuadrangular';
            inputsContainer.innerHTML = `
                <div class="input-group">
                    <label>Lado de la base (b):</label>
                    <input type="number" id="val1" placeholder="Lado de la base">
                </div>
                <div class="input-group">
                    <label>Altura (h):</label>
                    <input type="number" id="val2" placeholder="Altura de la pirámide">
                </div>`;
            break;
    }
}

function calculate() {
    const val1 = parseFloat(document.getElementById('val1').value);
    const val2 = document.getElementById('val2') ? parseFloat(document.getElementById('val2').value) : 0;
    let volumen = 0;

    if (isNaN(val1) || (document.getElementById('val2') && isNaN(val2))) {
        alert("Por favor ingresa valores válidos");
        return;
    }

    switch(currentShape) {
        case 'cubo':
            volumen = Math.pow(val1, 3);
            break;
        case 'esfera':
            volumen = (4/3) * Math.PI * Math.pow(val1, 3);
            break;
        case 'cilindro':
            volumen = Math.PI * Math.pow(val1, 2) * val2;
            break;
        case 'cono':
            volumen = (Math.PI * Math.pow(val1, 2) * val2) / 3;
            break;
        case 'piramide':
            volumen = (Math.pow(val1, 2) * val2) / 3;
            break;
    }

    document.querySelector('#result span').innerText = volumen.toFixed(2) + " unidades³";
}

function reset() {
    document.querySelector('.menu-container').style.display = 'block';
    document.querySelector('#calculation-area').style.display = 'none';
    document.querySelector('#result span').innerText = "0";
}

// ==========================================
// PARTE 2: ESCENAS 3D (Three.js)
// ==========================================

function crearEscena3D(containerId, tipoFigura) {
    const container = document.getElementById(containerId);
    if (!container) return; // Seguridad por si no encuentra el div

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Iluminación
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Material (Verde UTEZ)
    const material = new THREE.MeshPhongMaterial({
        color: 0x009B3A,
        shininess: 100,
        specular: 0x111111
    });

    // Geometría
    let geometry;
    switch(tipoFigura) {
        case 'cubo':
            geometry = new THREE.BoxGeometry(1.6, 1.6, 1.6);
            break;
        case 'esfera':
            geometry = new THREE.SphereGeometry(1.1, 32, 32);
            break;
        case 'cilindro':
            geometry = new THREE.CylinderGeometry(0.9, 0.9, 2, 32);
            break;
        case 'cono':
            geometry = new THREE.ConeGeometry(1.0, 2.2, 32);
            break;
        case 'piramide':
            // Piramide base cuadrada (usamos CylinderGeometry con radioSup=0 y segmentos=4)
            geometry = new THREE.CylinderGeometry(0, 1.4, 1.8, 4);
            break;
    }

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    camera.position.z = 4.5;

    // Animación
    function animate() {
        requestAnimationFrame(animate);
        mesh.rotation.x += 0.005;
        mesh.rotation.y += 0.01;
        renderer.render(scene, camera);
    }
    animate();

    // Responsive
    window.addEventListener('resize', () => {
        if(container.clientWidth > 0 && container.clientHeight > 0) {
            const newWidth = container.clientWidth;
            const newHeight = container.clientHeight;
            renderer.setSize(newWidth, newHeight);
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
        }
    });
}

// Inicializar cuando el documento esté listo
document.addEventListener("DOMContentLoaded", () => {
    // Pequeño retardo para asegurar que los estilos CSS se aplicaron (height)
    setTimeout(() => {
        crearEscena3D('3d-cubo', 'cubo');
        crearEscena3D('3d-esfera', 'esfera');
        crearEscena3D('3d-cilindro', 'cilindro');
        crearEscena3D('3d-cono', 'cono');
        crearEscena3D('3d-piramide', 'piramide');
    }, 100);
});