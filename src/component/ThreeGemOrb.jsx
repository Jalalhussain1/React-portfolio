import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function getAccentHex() {
    if (typeof document === 'undefined') return '#00eeff';
    const value = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-hex')
        .trim();
    return value || '#00eeff';
}

/**
 * Interactive 3D faceted gemstone & orbital rings rendered with Three.js.
 * Supports pointer drag rotation with inertia and syncs with the active Gem Theme.
 */
// eslint-disable-next-line react/prop-types
function ThreeGemOrb({ className = '' }) {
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
            return;
        }

        const width = container.clientWidth || 260;
        const height = container.clientHeight || 220;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
        camera.position.z = 5.2;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const initialColor = new THREE.Color(getAccentHex());
        const targetColor = initialColor.clone();
        const currentColor = initialColor.clone();

        // Lighting for faceted gem highlights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(4, 5, 6);
        scene.add(keyLight);

        const accentLight = new THREE.PointLight(currentColor, 3.5, 14);
        accentLight.position.set(-3, -2, 3);
        scene.add(accentLight);

        const gemGroup = new THREE.Group();
        scene.add(gemGroup);

        // Outer faceted gem crystal
        const gemGeo = new THREE.OctahedronGeometry(1.22, 1);
        const gemMat = new THREE.MeshStandardMaterial({
            color: currentColor,
            roughness: 0.18,
            metalness: 0.35,
            flatShading: true,
            transparent: true,
            opacity: 0.88,
        });
        const gemMesh = new THREE.Mesh(gemGeo, gemMat);
        gemGroup.add(gemMesh);

        // Crisp wireframe edges on the gem
        const edgesGeo = new THREE.EdgesGeometry(gemGeo);
        const edgesMat = new THREE.LineBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.38,
        });
        const edgesMesh = new THREE.LineSegments(edgesGeo, edgesMat);
        edgesMesh.scale.setScalar(1.005);
        gemGroup.add(edgesMesh);

        // Dual orbital rings
        const ring1Geo = new THREE.TorusGeometry(1.85, 0.018, 12, 80);
        const ring1Mat = new THREE.MeshBasicMaterial({
            color: currentColor,
            transparent: true,
            opacity: 0.5,
        });
        const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
        ring1.rotation.set(Math.PI / 3, 0.3, 0);
        scene.add(ring1);

        const ring2Geo = new THREE.TorusGeometry(2.15, 0.012, 12, 80);
        const ring2Mat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.22,
        });
        const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
        ring2.rotation.set(-Math.PI / 4, -0.5, 0);
        scene.add(ring2);

        // Orbiting satellite nodes
        const satGeo = new THREE.SphereGeometry(0.075, 16, 16);
        const satMat = new THREE.MeshBasicMaterial({ color: currentColor });
        const sat1 = new THREE.Mesh(satGeo, satMat);
        const sat2 = new THREE.Mesh(satGeo, satMat);
        scene.add(sat1);
        scene.add(sat2);

        // Interactive drag + inertia state
        let isDragging = false;
        let prevPointer = { x: 0, y: 0 };
        const velocity = { x: 0.008, y: 0.003 };
        let isHovered = false;

        const onPointerDown = (e) => {
            isDragging = true;
            prevPointer = { x: e.clientX, y: e.clientY };
            container.setPointerCapture?.(e.pointerId);
        };

        const onPointerMove = (e) => {
            if (!isDragging) return;
            const dx = e.clientX - prevPointer.x;
            const dy = e.clientY - prevPointer.y;
            velocity.x = dx * 0.006;
            velocity.y = dy * 0.006;
            gemGroup.rotation.y += velocity.x;
            gemGroup.rotation.x += velocity.y;
            prevPointer = { x: e.clientX, y: e.clientY };
        };

        const onPointerUp = (e) => {
            isDragging = false;
            container.releasePointerCapture?.(e.pointerId);
        };

        const onPointerEnter = () => {
            isHovered = true;
        };
        const onPointerLeave = () => {
            isHovered = false;
            isDragging = false;
        };

        container.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        container.addEventListener('pointerenter', onPointerEnter);
        container.addEventListener('pointerleave', onPointerLeave);

        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const w = entry.contentRect.width;
                const h = entry.contentRect.height;
                if (w > 0 && h > 0) {
                    camera.aspect = w / h;
                    camera.updateProjectionMatrix();
                    renderer.setSize(w, h);
                }
            }
        });
        resizeObserver.observe(container);

        const themeObserver = new MutationObserver(() => {
            targetColor.set(getAccentHex());
        });
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['style'],
        });

        let animationFrameId = null;
        const clock = new THREE.Clock();

        const animate = () => {
            if (document.hidden) {
                animationFrameId = null;
                return;
            }

            const elapsed = clock.getElapsedTime();

            currentColor.lerp(targetColor, 0.1);
            gemMat.color.copy(currentColor);
            ring1Mat.color.copy(currentColor);
            satMat.color.copy(currentColor);
            accentLight.color.copy(currentColor);

            if (!isDragging) {
                // Smoothly decay drag inertia back to gentle auto-spin
                velocity.x += (0.007 - velocity.x) * 0.04;
                velocity.y += (0.002 - velocity.y) * 0.04;
                gemGroup.rotation.y += velocity.x;
                gemGroup.rotation.x += velocity.y;
            }

            const targetScale = isHovered ? 1.07 : 1.0;
            gemGroup.scale.lerp(
                new THREE.Vector3(targetScale, targetScale, targetScale),
                0.08
            );
            gemGroup.position.y = Math.sin(elapsed * 1.6) * 0.08;

            ring1.rotation.z = elapsed * 0.35;
            ring2.rotation.z = -elapsed * 0.25;

            sat1.position.set(
                Math.cos(elapsed * 1.2) * 1.85,
                Math.sin(elapsed * 1.2) * 0.9,
                Math.sin(elapsed * 1.2) * 1.2
            );
            sat2.position.set(
                Math.cos(elapsed * 0.9 + Math.PI) * 2.15,
                Math.sin(elapsed * 0.9 + Math.PI) * -1.0,
                Math.sin(elapsed * 0.9 + Math.PI) * 1.4
            );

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
            resizeObserver.disconnect();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            container.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            container.removeEventListener('pointerenter', onPointerEnter);
            container.removeEventListener('pointerleave', onPointerLeave);

            gemGeo.dispose();
            gemMat.dispose();
            edgesGeo.dispose();
            edgesMat.dispose();
            ring1Geo.dispose();
            ring1Mat.dispose();
            ring2Geo.dispose();
            ring2Mat.dispose();
            satGeo.dispose();
            satMat.dispose();
            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            title="Drag to rotate 3D gem"
            className={`cursor-grab active:cursor-grabbing select-none touch-none ${className}`}
        />
    );
}

export default ThreeGemOrb;
