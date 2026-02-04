/**
 * Scene Module
 * Creates and manages the Three.js scene
 * Aurora Theme
 */
import * as THREE from 'three';

/**
 * Creates a new Three.js scene with fog effect
 * @returns {THREE.Scene} The configured scene
 */
export function createScene() {
  const scene = new THREE.Scene();
  
  // Add subtle fog for depth - deep navy for aurora theme
  scene.fog = new THREE.FogExp2(0x0f172a, 0.008);
  
  return scene;
}

/**
 * Updates scene background based on theme
 * @param {THREE.Scene} scene - The scene to update
 * @param {string} theme - 'dark' or 'light'
 */
export function updateSceneTheme(scene, theme) {
  if (theme === 'light') {
    scene.fog = new THREE.FogExp2(0xf0f9ff, 0.006);
  } else {
    scene.fog = new THREE.FogExp2(0x0f172a, 0.008);
  }
}

export default { createScene, updateSceneTheme };
