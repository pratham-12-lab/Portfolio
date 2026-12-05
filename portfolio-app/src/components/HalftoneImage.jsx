import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './HalftoneImage.css';

const HalftoneImage = ({ imageUrl, motionEnabled }) => {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });

    // Vertex Shader
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    // Fragment Shader - Halftone Effect
    const fragmentShader = `
      uniform sampler2D uTexture;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform float uDotSize;
      uniform float uContrast;
      uniform vec3 uHighlightColor;
      uniform float uMotionEnabled;
      
      varying vec2 vUv;
      
      // Enhanced Halftone pattern function - more visible dots
      float halftone(vec2 coord, float size, float intensity) {
        vec2 p = coord / size;
        vec2 center = floor(p) + 0.5;
        vec2 d = p - center;
        float dist = length(d);
        float radius = intensity * 0.6; // Larger dots
        return smoothstep(radius + 0.1, radius - 0.05, dist); // Sharper edges
      }
      
      void main() {
        // Sample the texture
        vec4 texColor = texture2D(uTexture, vUv);
        
        // Convert to grayscale with weighted luminance
        float luminance = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
        
        // Moderate luminance boost (not too extreme)
        luminance = pow(luminance, 0.9) * 1.1;
        luminance = clamp(luminance, 0.0, 1.0);
        
        // Apply contrast
        luminance = pow(luminance, uContrast);
        
        // Calculate halftone pattern
        vec2 coord = vUv * uResolution;
        float pattern = halftone(coord, uDotSize, luminance);
        
        // Subtle rim lighting on right edge (orange accent)
        float rightEdge = smoothstep(0.6, 1.0, vUv.x);
        float verticalFalloff = 1.0 - abs(vUv.y - 0.5) * 2.0;
        float rimLight = rightEdge * pow(verticalFalloff, 1.2);
        rimLight = pow(rimLight, 1.0) * 0.8;
        
        // Moderate orange glow
        vec3 orangeGlow = uHighlightColor * rimLight * 1.5;
        
        // Combine pattern with orange rim light
        vec3 finalColor = vec3(pattern) + orangeGlow;
        
        // Vignette for depth
        vec2 vignetteUv = vUv * (1.0 - vUv);
        float vignette = vignetteUv.x * vignetteUv.y * 15.0;
        vignette = pow(vignette, 0.5);
        finalColor *= vignette;
        
        // Subtle animation
        float animation = uMotionEnabled > 0.5 ? sin(uTime * 0.5) * 0.02 + 1.0 : 1.0;
        finalColor *= animation;
        
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // Create shader material with balanced settings
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTexture: { value: null },
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(500, 600) },
        uDotSize: { value: 4.0 },
        uContrast: { value: 1.4 },
        uHighlightColor: { value: new THREE.Color(1.0, 0.5, 0.2) },
        uMotionEnabled: { value: motionEnabled ? 1.0 : 0.0 }
      }
    });

    // Load texture
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      imageUrl,
      (texture) => {
        material.uniforms.uTexture.value = texture;
        material.needsUpdate = true;
      },
      undefined,
      (error) => {
        console.error('Error loading texture:', error);
      }
    );

    // Create plane geometry
    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    sceneRef.current = { scene, camera, renderer, material };

    // Handle resize
    const handleResize = () => {
      const container = canvasRef.current.parentElement;
      const width = container.offsetWidth;
      const height = container.offsetHeight;
      
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      
      material.uniforms.uResolution.value.set(width, height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Update motion uniform
      if (material.uniforms.uMotionEnabled) {
        material.uniforms.uMotionEnabled.value = motionEnabled ? 1.0 : 0.0;
      }
      
      if (motionEnabled && material.uniforms.uTime) {
        material.uniforms.uTime.value += 0.01;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      
      geometry.dispose();
      material.dispose();
      if (material.uniforms.uTexture.value) {
        material.uniforms.uTexture.value.dispose();
      }
      renderer.dispose();
    };
  }, [imageUrl, motionEnabled]);

  return (
    <div className="halftone-container">
      <canvas ref={canvasRef} className="halftone-canvas" />
      <div className="halftone-subtitle">A HUMAN PERSPECTIVE ON TECHNOLOGY</div>
      <div className="halftone-fallback">
        <img src={imageUrl} alt="Profile" />
      </div>
    </div>
  );
};

export default HalftoneImage;
