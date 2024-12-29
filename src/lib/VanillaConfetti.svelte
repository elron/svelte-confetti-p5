<script>
    import { onMount } from 'svelte';
    import * as THREE from 'three';
  
    // Props with defaults
    export let amount = 300;
    export let loop = false;
    export let minSize = 5;
    export let maxSize = 15;
    export let wind = 6;
    export let power = 10;
    export let weight = 100;
    export let rotate = 2;
    export let colors = [
      "#f44336", "#e91e63", "#9c27b0", "#673ab7", "#3f51b5",
      "#2196f3", "#03a9f4", "#00bcd4", "#009688", "#4CAF50",
      "#8BC34A", "#CDDC39", "#FFEB3B", "#FFC107", "#FF9800",
      "#FF5722"
    ];
  
    let container;
    let scene, camera, renderer;
    let particles = [];
    let fallenParticles = 0;
  
    class Particle {
      constructor() {
        this.geometry = new THREE.PlaneGeometry(1, 1);
        this.material = new THREE.MeshBasicMaterial({
          color: new THREE.Color(colors[Math.floor(Math.random() * colors.length)]),
          side: THREE.DoubleSide
        });
        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.size = Math.random() * (maxSize - minSize) + minSize;
        this.mesh.scale.set(this.size, this.size, 1);
        this.reset();
        scene.add(this.mesh);
      }
  
      reset() {
        this.mesh.position.set(
          Math.random() * 800 - 400,
          500,
          Math.random() * 200 - 100
        );
        this.velocity = new THREE.Vector3(
          (Math.random() - 0.5) * wind,
          Math.random() * -power - 5,
          (Math.random() - 0.5) * wind
        );
        this.rotation = new THREE.Vector3(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );
        return false;
      }
  
      update(delta) {
        // Apply gravity
        this.velocity.y -= weight * delta;
        
        // Apply wind
        this.velocity.x += (Math.random() - 0.5) * wind * delta;
        
        // Update position
        this.mesh.position.add(this.velocity.clone().multiplyScalar(delta));
        
        // Rotate
        this.mesh.rotation.x += this.rotation.x * rotate * delta;
        this.mesh.rotation.y += this.rotation.y * rotate * delta;
        this.mesh.rotation.z += this.rotation.z * rotate * delta;
  
        // Check if fallen
        if (this.mesh.position.y < -200) {
          if (loop) {
            this.reset();
          } else {
            fallenParticles++;
            scene.remove(this.mesh);
            this.geometry.dispose();
            this.material.dispose();
            return true;
          }
        }
        return false;
      }
    }
  
    onMount(() => {
      // Setup scene
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
      camera.position.set(0, 0, 500);
      camera.lookAt(0, 0, 0);
  
      // Setup renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);
  
      // Create particles
      for (let i = 0; i < amount; i++) {
        particles.push(new Particle());
      }
  
      // Animation loop
      function animate() {
        requestAnimationFrame(animate);
        
        const delta = 0.016; // Approximately 60 FPS
        
        particles = particles.filter(particle => !particle.update(delta));
  
        if (!loop && particles.length === 0) {
          // All particles have fallen
          dispatchEvent(new CustomEvent('done'));
        }
  
        renderer.render(scene, camera);
      }
  
      // Start animation
      animate();
  
      // Handle resize
      function handleResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        
        renderer.setSize(width, height);
      }
      
      window.addEventListener('resize', handleResize);
      
      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize);
        if (container && renderer.domElement) {
          container.removeChild(renderer.domElement);
        }
        particles.forEach(particle => {
          scene.remove(particle.mesh);
          particle.geometry.dispose();
          particle.material.dispose();
        });
        renderer.dispose();
      };
    });
  </script>
  
  <div class="confetti-container" bind:this={container}>
  </div>
  
  <style>
    .confetti-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 999;
    }
  </style>