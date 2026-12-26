import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function getAccentHex() {
    if (typeof document === 'undefined') return '#00eeff';
    const value = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-hex')
        .trim();
    return value || '#00eeff';
}

function createGlowTexture() {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const gradient = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
    );
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.75)');
    gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.18)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
}

/**
 * Full-viewport Three.js WebGL background with interactive particle nebula
 * and floating wireframe geometry synced to the active Gem Theme.
 */
function ThreeBackground() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            // Gracefully skip if WebGL is unavailable
            return;
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            55,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        camera.position.z = 10;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const initialColor = new THREE.Color(getAccentHex());
        const targetColor = initialColor.clone();
        const currentColor = initialColor.clone();

        // Soft glowing particle nebula
        const particleCount = 550;
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 32;
            positions[i3 + 1] = (Math.random() - 0.5) * 24;
            positions[i3 + 2] = (Math.random() - 0.5) * 18 - 2;
        }

        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute(
            'position',
            new THREE.BufferAttribute(positions, 3)
        );

        const glowTexture = createGlowTexture();
        const particleMaterial = new THREE.PointsMaterial({
            color: currentColor,
            size: 0.14,
            map: glowTexture,
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            sizeAttenuation: true,
        });

        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);

        // Floating wireframe icosahedron + orbital ring on right
        const mainGeo = new THREE.IcosahedronGeometry(2.9, 1);
        const mainMat = new THREE.MeshBasicMaterial({
            color: currentColor,
            wireframe: true,
            transparent: true,
            opacity: 0.13,
        });
        const mainMesh = new THREE.Mesh(mainGeo, mainMat);
        mainMesh.position.set(4.8, 0.4, -4.5);
        scene.add(mainMesh);

        const ringGeo = new THREE.TorusGeometry(4.1, 0.014, 8, 96);
        const ringMat = new THREE.MeshBasicMaterial({
            color: currentColor,
            transparent: true,
            opacity: 0.18,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.copy(mainMesh.position);
        ringMesh.rotation.set(Math.PI / 3, Math.PI / 6, 0);
        scene.add(ringMesh);

        // Secondary wireframe octahedron on lower-left
        const subGeo = new THREE.OctahedronGeometry(1.7, 0);
        const subMat = new THREE.MeshBasicMaterial({
            color: currentColor,
            wireframe: true,
            transparent: true,
            opacity: 0.11,
        });
        const subMesh = new THREE.Mesh(subGeo, subMat);
        subMesh.position.set(-5.4, -2.1, -5.5);
        scene.add(subMesh);

        // Pointer & scroll parallax state
        const pointer = { x: 0, y: 0 };
        const smoothedPointer = { x: 0, y: 0 };
        let scrollY = window.scrollY || 0;

        const handlePointerMove = (e) => {
            pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
            pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        const handleScroll = () => {
            scrollY = window.scrollY || 0;
        };

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        // Watch for Gem Theme CSS variable changes on <html>
        const themeObserver = new MutationObserver(() => {
            targetColor.set(getAccentHex());
        });
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['style'],
        });

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        let animationFrameId = null;
        const clock = new THREE.Clock();

        const animate = () => {
            if (document.hidden) {
                animationFrameId = null;
                return;
            }

            const elapsed = clock.getElapsedTime();

            // Smoothly transition accent colors when user switches Gem Theme
            currentColor.lerp(targetColor, 0.08);
            particleMaterial.color.copy(currentColor);
            mainMat.color.copy(currentColor);
            ringMat.color.copy(currentColor);
            subMat.color.copy(currentColor);

            // Smooth pointer parallax
            smoothedPointer.x += (pointer.x - smoothedPointer.x) * 0.05;
            smoothedPointer.y += (pointer.y - smoothedPointer.y) * 0.05;

            const scrollFactor = scrollY * 0.0008;

            if (!prefersReducedMotion) {
                particles.rotation.y = elapsed * 0.025 + smoothedPointer.x * 0.08;
                particles.rotation.x = smoothedPointer.y * 0.06 + scrollFactor * 0.35;

                mainMesh.rotation.y = elapsed * 0.14 + smoothedPointer.x * 0.25;
                mainMesh.rotation.x = elapsed * 0.09 + smoothedPointer.y * 0.2;
                mainMesh.position.y = 0.4 - scrollFactor * 0.9;

                ringMesh.rotation.z = elapsed * 0.12;
                ringMesh.position.y = mainMesh.position.y;

                subMesh.rotation.y = -elapsed * 0.18;
                subMesh.rotation.z = elapsed * 0.1;
                subMesh.position.y = -2.1 + Math.sin(elapsed * 0.6) * 0.25 - scrollFactor * 0.5;
            }

            camera.position.x = smoothedPointer.x * 0.45;
            camera.position.y = smoothedPointer.y * 0.3;
            camera.lookAt(0, 0, -2);

            renderer.render(scene, camera);
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleVisibilityChange = () => {
            if (!document.hidden && animationFrameId === null) {
                clock.getDelta();
                animate();
            }
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);

        animate();

        return () => {
            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
            }
            themeObserver.disconnect();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);

            particleGeometry.dispose();
            particleMaterial.dispose();
            if (glowTexture) glowTexture.dispose();
            mainGeo.dispose();
            mainMat.dispose();
            ringGeo.dispose();
            ringMat.dispose();
            subGeo.dispose();
            subMat.dispose();
            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        />
    );
}

export default ThreeBackground;
