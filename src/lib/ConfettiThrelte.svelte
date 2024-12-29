<script>
    import { Canvas } from '@threlte/core'
    import { DEG2RAD } from 'three/src/math/MathUtils'
  </script>
  
  <div class="scene-container">
    <Canvas
      shadows
      camera={{
        position: [2, 2, 5],
        fov: 75
      }}
    >
      <color attach="background" args={['#1a1a1a']} />
      
      <!-- Basic red cube -->
      <mesh rotation.x={DEG2RAD * 45} rotation.y={DEG2RAD * 45}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>
    </Canvas>
  </div>
  
  <style>
    .scene-container {
      width: 100%;
      height: 100vh;
    }
  </style>