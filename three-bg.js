// Setup Three.js Scene for Mathematic Background
const container = document.getElementById('canvas-container');

const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

// Renderer setup
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Mathematical symbols to float
const mathSymbols = ['π', '∑', '∫', '√x', '∞', 'μ', 'θ', 'Δ', '≈', 'e'];
const particles = [];

// Create a texture for text using 2D canvas
function createTextTexture(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.font = 'bold 80px "Times New Roman"';
    context.fillStyle = 'rgba(0, 229, 255, 0.4)'; // Electric blue, semi transparent
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.clearRect(0, 0, 128, 128); // Ensure background is transparent
    context.fillText(text, 64, 64);

    const texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;
    return texture;
}

// Create particles
const particleCount = 60;
for (let i = 0; i < particleCount; i++) {
    // Pick a random symbol
    const symbol = mathSymbols[Math.floor(Math.random() * mathSymbols.length)];
    const texture = createTextTexture(symbol);

    const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(material);

    // Random positions between -40 and 40 for X/Y, and -100 to 10 for Z
    sprite.position.x = (Math.random() - 0.5) * 80;
    sprite.position.y = (Math.random() - 0.5) * 80;
    sprite.position.z = (Math.random() - 1) * 60; // Spread out in depth

    // Scale slightly
    const scale = Math.random() * 2 + 1;
    sprite.scale.set(scale, scale, scale);

    // Add custom properties for animation
    sprite.userData = {
        speedBaseX: (Math.random() - 0.5) * 0.05,
        speedBaseY: (Math.random() - 0.5) * 0.05,
        speedBaseZ: (Math.random() - 0.5) * 0.02,
        wobbleSpeed: Math.random() * 0.02,
        wobbleOffset: Math.random() * Math.PI * 2,
        baseX: sprite.position.x,
        baseY: sprite.position.y
    };

    scene.add(sprite);
    particles.push(sprite);
}

// Mouse interaction tracking
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX) * 0.005;
    mouseY = (event.clientY - windowHalfY) * 0.005;
});

// For scroll interaction - move camera along z
let scrollPercent = 0;
document.addEventListener('scroll', () => {
    scrollPercent =
        (document.documentElement.scrollTop || document.body.scrollTop) /
        ((document.documentElement.scrollHeight || document.body.scrollHeight) -
            document.documentElement.clientHeight);
});

// Animation Loop
let time = 0;
function animate() {
    requestAnimationFrame(animate);

    time += 0.01;

    // Smooth camera target follow
    targetX = mouseX * 2;
    targetY = mouseY * 2;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;

    // Camera scroll effect (parallax mapping)
    camera.position.z = 30 - scrollPercent * 20;

    camera.lookAt(scene.position);

    // Animate particles
    particles.forEach(p => {
        // Subtle floating / wobble
        p.position.x = p.userData.baseX + Math.sin(time * p.userData.wobbleSpeed + p.userData.wobbleOffset) * 2;
        p.position.y = p.userData.baseY + Math.cos(time * p.userData.wobbleSpeed + p.userData.wobbleOffset) * 2;

        // Endless loop handling for wrap-around (if desired, currently just wobbling)
    });

    renderer.render(scene, camera);
}

animate();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
