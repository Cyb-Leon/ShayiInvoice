/**
 * Shapes Module
 * Creates floating geometric shapes for visual interest
 */
import * as THREE from 'three';

/**
 * Creates a group of floating geometric shapes
 * @returns {THREE.Group} Group containing all shapes
 */
export function createFloatingShapes() {
  const group = new THREE.Group();
  group.name = 'floatingShapes';
  
  // Material definitions - reduced opacity for subtle background presence
  const materials = {
    teal: new THREE.MeshPhysicalMaterial({
      color: 0x00d4aa,
      metalness: 0.1,
      roughness: 0.3,
      transparent: true,
      opacity: 0.25,
      transmission: 0.3,
      thickness: 0.5,
    }),
    purple: new THREE.MeshPhysicalMaterial({
      color: 0x7c3aed,
      metalness: 0.1,
      roughness: 0.3,
      transparent: true,
      opacity: 0.25,
      transmission: 0.3,
      thickness: 0.5,
    }),
    gold: new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      metalness: 0.2,
      roughness: 0.2,
      transparent: true,
      opacity: 0.2,
    }),
    blue: new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.1,
      roughness: 0.3,
      transparent: true,
      opacity: 0.25,
      transmission: 0.3,
      thickness: 0.5,
    }),
  };
  
  // Create various geometric shapes - pushed far into background
  // with reduced size and very slow, subtle animations
  const shapes = [
    // Icosahedrons (20-sided) - far background
    {
      geometry: new THREE.IcosahedronGeometry(2, 0),
      material: materials.teal,
      position: new THREE.Vector3(-60, 20, -120),
      rotationSpeed: { x: 0.002, y: 0.003, z: 0 },
      floatSpeed: 0.1,
      floatAmount: 1,
    },
    {
      geometry: new THREE.IcosahedronGeometry(1.5, 0),
      material: materials.purple,
      position: new THREE.Vector3(55, -15, -100),
      rotationSpeed: { x: 0.003, y: 0.002, z: 0.001 },
      floatSpeed: 0.12,
      floatAmount: 0.8,
    },
    
    // Octahedrons (8-sided) - far background
    {
      geometry: new THREE.OctahedronGeometry(1.8, 0),
      material: materials.gold,
      position: new THREE.Vector3(45, 35, -130),
      rotationSpeed: { x: 0.0015, y: 0.002, z: 0.002 },
      floatSpeed: 0.08,
      floatAmount: 1.2,
    },
    {
      geometry: new THREE.OctahedronGeometry(1.2, 0),
      material: materials.teal,
      position: new THREE.Vector3(-50, -25, -90),
      rotationSpeed: { x: 0.002, y: 0.0015, z: 0.003 },
      floatSpeed: 0.1,
      floatAmount: 0.6,
    },
    
    // Dodecahedrons (12-sided) - far background
    {
      geometry: new THREE.DodecahedronGeometry(1.5, 0),
      material: materials.blue,
      position: new THREE.Vector3(0, 40, -150),
      rotationSpeed: { x: 0.001, y: 0.002, z: 0.0015 },
      floatSpeed: 0.06,
      floatAmount: 1.5,
    },
    
    // Torus knots - far background
    {
      geometry: new THREE.TorusKnotGeometry(1.5, 0.4, 80, 12),
      material: materials.purple,
      position: new THREE.Vector3(-65, -35, -140),
      rotationSpeed: { x: 0.002, y: 0.001, z: 0.0015 },
      floatSpeed: 0.07,
      floatAmount: 1,
    },
    
    // Rings/Torus - far background
    {
      geometry: new THREE.TorusGeometry(2, 0.2, 12, 40),
      material: materials.gold,
      position: new THREE.Vector3(70, 15, -160),
      rotationSpeed: { x: 0.003, y: 0.004, z: 0 },
      floatSpeed: 0.09,
      floatAmount: 1.2,
    },
  ];
  
  // Create meshes and store animation data
  shapes.forEach((shapeData, index) => {
    const mesh = new THREE.Mesh(shapeData.geometry, shapeData.material);
    mesh.position.copy(shapeData.position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    
    // Store animation data in userData
    mesh.userData = {
      rotationSpeed: shapeData.rotationSpeed,
      floatSpeed: shapeData.floatSpeed,
      floatAmount: shapeData.floatAmount,
      initialY: shapeData.position.y,
      phase: index * 0.5, // Offset phase for varied motion
    };
    
    group.add(mesh);
  });
  
  return group;
}

/**
 * Animates the floating shapes - very slow and subtle
 * @param {THREE.Group} shapesGroup - The group of shapes
 * @param {number} time - Current time in seconds
 */
export function animateShapes(shapesGroup, time) {
  if (!shapesGroup) return;
  
  shapesGroup.children.forEach((mesh) => {
    const { rotationSpeed, floatSpeed, floatAmount, initialY, phase } = mesh.userData;
    
    // Very slow rotation animation
    mesh.rotation.x += rotationSpeed.x;
    mesh.rotation.y += rotationSpeed.y;
    mesh.rotation.z += rotationSpeed.z;
    
    // Very subtle floating animation
    mesh.position.y = initialY + Math.sin(time * floatSpeed + phase) * floatAmount;
  });
}

/**
 * Creates wireframe versions of the shapes for a different visual effect
 * Pushed far into background with subtle appearance
 * @returns {THREE.Group} Group containing wireframe shapes
 */
export function createWireframeShapes() {
  const group = new THREE.Group();
  group.name = 'wireframeShapes';
  
  const wireframeMaterial = new THREE.LineBasicMaterial({
    color: 0x00d4aa,
    transparent: true,
    opacity: 0.08,
  });
  
  const geometries = [
    new THREE.IcosahedronGeometry(6, 1),
    new THREE.OctahedronGeometry(5, 1),
    new THREE.DodecahedronGeometry(4, 1),
  ];
  
  geometries.forEach((geometry, index) => {
    const edges = new THREE.EdgesGeometry(geometry);
    const wireframe = new THREE.LineSegments(edges, wireframeMaterial.clone());
    
    // Push far into background
    wireframe.position.set(
      (index - 1) * 50,
      (index - 1) * 15,
      -180
    );
    
    wireframe.userData = {
      rotationSpeed: { x: 0.0005, y: 0.0008, z: 0.0003 },
    };
    
    group.add(wireframe);
  });
  
  return group;
}

/**
 * Animates wireframe shapes - very slow, subtle rotation
 * @param {THREE.Group} wireframeGroup - The wireframe group
 * @param {number} time - Current time in seconds
 */
export function animateWireframes(wireframeGroup, time) {
  if (!wireframeGroup) return;
  
  wireframeGroup.children.forEach((wireframe) => {
    const { rotationSpeed } = wireframe.userData;
    // Very slow rotation for subtle background effect
    wireframe.rotation.x += rotationSpeed.x;
    wireframe.rotation.y += rotationSpeed.y;
    wireframe.rotation.z += rotationSpeed.z;
  });
}

export default { createFloatingShapes, animateShapes, createWireframeShapes, animateWireframes };
