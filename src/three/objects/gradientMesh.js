/**
 * Gradient Mesh Module
 * Creates a beautiful flowing gradient mesh background
 * Inspired by modern SaaS designs (Stripe, Linear, Vercel)
 */
import * as THREE from 'three';

/**
 * Creates a flowing gradient mesh plane
 * @returns {THREE.Mesh} The gradient mesh
 */
export function createGradientMesh() {
  // Create a large plane geometry with subdivisions for wave effect
  const geometry = new THREE.PlaneGeometry(200, 200, 128, 128);
  
  // Custom shader material for aurora gradient effect
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color(0x0f172a) },  // Deep navy
      uColor2: { value: new THREE.Color(0x1e3a5f) },  // Ocean blue
      uColor3: { value: new THREE.Color(0x0891b2) },  // Cyan
      uColor4: { value: new THREE.Color(0x6366f1) },  // Indigo
      uColor5: { value: new THREE.Color(0x8b5cf6) },  // Violet
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vElevation;
      
      void main() {
        vUv = uv;
        
        // Create gentle wave displacement
        float elevation = sin(position.x * 0.02 + uTime * 0.15) * 3.0;
        elevation += sin(position.y * 0.015 + uTime * 0.1) * 4.0;
        elevation += sin((position.x + position.y) * 0.01 + uTime * 0.08) * 2.0;
        
        vElevation = elevation * 0.1;
        
        vec3 newPosition = position;
        newPosition.z = elevation;
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform vec3 uColor3;
      uniform vec3 uColor4;
      uniform vec3 uColor5;
      varying vec2 vUv;
      varying float vElevation;
      
      void main() {
        // Create flowing gradient based on position and time
        float mixFactor1 = sin(vUv.x * 3.14159 + uTime * 0.1) * 0.5 + 0.5;
        float mixFactor2 = sin(vUv.y * 3.14159 + uTime * 0.08) * 0.5 + 0.5;
        float mixFactor3 = sin((vUv.x + vUv.y) * 2.0 + uTime * 0.05) * 0.5 + 0.5;
        
        // Blend colors in aurora-like pattern
        vec3 color = mix(uColor1, uColor2, mixFactor1);
        color = mix(color, uColor3, mixFactor2 * 0.4);
        color = mix(color, uColor4, mixFactor3 * 0.3);
        color = mix(color, uColor5, vElevation * 0.5 + 0.2);
        
        // Add subtle brightness variation
        float brightness = 0.9 + vElevation * 0.2;
        color *= brightness;
        
        gl_FragColor = vec4(color, 1.0);
      }
    `,
    side: THREE.DoubleSide,
  });
  
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'gradientMesh';
  mesh.rotation.x = -Math.PI * 0.45;
  mesh.position.z = -150;
  mesh.position.y = -40;
  
  return mesh;
}

/**
 * Creates floating orbs for depth - very subtle background elements
 * @returns {THREE.Group} Group of gradient orbs
 */
export function createGradientOrbs() {
  const group = new THREE.Group();
  group.name = 'gradientOrbs';
  
  // Orbs pushed far back with very low opacity
  const orbConfigs = [
    { position: [-60, 40, -200], color: 0x0891b2, radius: 12, opacity: 0.06 },
    { position: [70, -30, -220], color: 0x6366f1, radius: 15, opacity: 0.05 },
    { position: [-50, -40, -180], color: 0x8b5cf6, radius: 10, opacity: 0.04 },
    { position: [80, 50, -250], color: 0x06b6d4, radius: 18, opacity: 0.03 },
  ];
  
  orbConfigs.forEach((config, index) => {
    const geometry = new THREE.SphereGeometry(config.radius, 32, 32);
    const material = new THREE.MeshBasicMaterial({
      color: config.color,
      transparent: true,
      opacity: config.opacity,
    });
    
    const orb = new THREE.Mesh(geometry, material);
    orb.position.set(...config.position);
    orb.userData = {
      basePosition: [...config.position],
      phase: index * 1.5,
      speed: 0.2 + index * 0.05,
    };
    
    group.add(orb);
  });
  
  return group;
}

/**
 * Animates the gradient mesh
 * @param {THREE.Mesh} mesh - The gradient mesh
 * @param {number} time - Current time in seconds
 */
export function animateGradientMesh(mesh, time) {
  if (!mesh || !mesh.material.uniforms) return;
  mesh.material.uniforms.uTime.value = time;
}

/**
 * Animates the gradient orbs
 * @param {THREE.Group} orbs - The orbs group
 * @param {number} time - Current time in seconds
 */
export function animateGradientOrbs(orbs, time) {
  if (!orbs) return;
  
  orbs.children.forEach((orb) => {
    const { basePosition, phase, speed } = orb.userData;
    orb.position.x = basePosition[0] + Math.sin(time * speed + phase) * 5;
    orb.position.y = basePosition[1] + Math.cos(time * speed * 0.7 + phase) * 4;
  });
}

/**
 * Updates gradient mesh colors for theme
 * @param {THREE.Mesh} mesh - The gradient mesh
 * @param {string} theme - 'dark' or 'light'
 */
export function updateGradientTheme(mesh, theme) {
  if (!mesh || !mesh.material.uniforms) return;
  
  if (theme === 'light') {
    mesh.material.uniforms.uColor1.value.set(0xf0f9ff);
    mesh.material.uniforms.uColor2.value.set(0xe0f2fe);
    mesh.material.uniforms.uColor3.value.set(0x67e8f9);
    mesh.material.uniforms.uColor4.value.set(0xa5b4fc);
    mesh.material.uniforms.uColor5.value.set(0xc4b5fd);
  } else {
    mesh.material.uniforms.uColor1.value.set(0x0f172a);
    mesh.material.uniforms.uColor2.value.set(0x1e3a5f);
    mesh.material.uniforms.uColor3.value.set(0x0891b2);
    mesh.material.uniforms.uColor4.value.set(0x6366f1);
    mesh.material.uniforms.uColor5.value.set(0x8b5cf6);
  }
}

export default { 
  createGradientMesh, 
  createGradientOrbs, 
  animateGradientMesh, 
  animateGradientOrbs,
  updateGradientTheme 
};
