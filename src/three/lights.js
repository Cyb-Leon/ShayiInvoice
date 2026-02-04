/**
 * Lights Module
 * Creates and manages scene lighting
 */
import * as THREE from 'three';

/**
 * Creates the lighting setup for the scene
 * Aurora Theme - Soft ambient lighting
 * @param {THREE.Scene} scene - The scene to add lights to
 * @returns {Object} Object containing all light references
 */
export function createLights(scene) {
  const lights = {};
  
  // Soft ambient light for base illumination
  lights.ambient = new THREE.AmbientLight(0x1e293b, 0.6);
  scene.add(lights.ambient);
  
  // Main directional light (soft moonlight feel)
  lights.directional = new THREE.DirectionalLight(0xe0f2fe, 0.8);
  lights.directional.position.set(10, 20, 10);
  lights.directional.castShadow = true;
  lights.directional.shadow.mapSize.width = 2048;
  lights.directional.shadow.mapSize.height = 2048;
  scene.add(lights.directional);
  
  // Accent point light - Cyan (Aurora primary)
  lights.pointCyan = new THREE.PointLight(0x06b6d4, 1.5, 80);
  lights.pointCyan.position.set(-20, 15, -20);
  scene.add(lights.pointCyan);
  
  // Accent point light - Indigo (Aurora secondary)
  lights.pointIndigo = new THREE.PointLight(0x6366f1, 1.5, 80);
  lights.pointIndigo.position.set(20, -10, -20);
  scene.add(lights.pointIndigo);
  
  // Accent point light - Violet (Aurora tertiary)
  lights.pointViolet = new THREE.PointLight(0x8b5cf6, 1, 60);
  lights.pointViolet.position.set(0, 20, -30);
  scene.add(lights.pointViolet);
  
  return lights;
}

/**
 * Animates the accent lights - very subtle movement
 * @param {Object} lights - The lights object
 * @param {number} time - Current time in seconds
 */
export function animateLights(lights, time) {
  // Very slow, subtle light movement for aurora effect
  if (lights.pointCyan) {
    lights.pointCyan.position.x = Math.sin(time * 0.05) * 10 - 20;
    lights.pointCyan.position.y = Math.cos(time * 0.03) * 8 + 15;
  }
  
  if (lights.pointIndigo) {
    lights.pointIndigo.position.x = Math.cos(time * 0.04) * 10 + 20;
    lights.pointIndigo.position.y = Math.sin(time * 0.06) * 8 - 10;
  }
  
  if (lights.pointViolet) {
    lights.pointViolet.position.z = Math.sin(time * 0.03) * 5 - 30;
  }
}

/**
 * Updates lights for theme change
 * @param {Object} lights - The lights object
 * @param {string} theme - 'dark' or 'light'
 */
export function updateLightsTheme(lights, theme) {
  if (theme === 'light') {
    lights.ambient.intensity = 1;
    lights.ambient.color.set(0xe0f2fe);
    lights.directional.intensity = 1.2;
    lights.pointCyan.intensity = 0.8;
    lights.pointIndigo.intensity = 0.8;
    lights.pointViolet.intensity = 0.6;
  } else {
    lights.ambient.intensity = 0.6;
    lights.ambient.color.set(0x1e293b);
    lights.directional.intensity = 0.8;
    lights.pointCyan.intensity = 1.5;
    lights.pointIndigo.intensity = 1.5;
    lights.pointViolet.intensity = 1;
  }
}

export default { createLights, animateLights, updateLightsTheme };
