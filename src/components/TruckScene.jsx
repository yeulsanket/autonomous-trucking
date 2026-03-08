import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TruckScene({ active }) {
    const mountRef = useRef(null);
    const stateRef = useRef({});

    useEffect(() => {
        const el = mountRef.current;
        if (!el) return;

        const W = el.clientWidth;
        const H = el.clientHeight;

        /* ── Renderer ─────────────────────────────────── */
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(W, H);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        el.appendChild(renderer.domElement);

        /* ── Scene / Camera ───────────────────────────── */
        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x080808, 18, 55);

        const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
        camera.position.set(0, 4.5, 14);
        camera.lookAt(0, 1.2, 0);

        /* ── Lights ────────────────────────────────────── */
        scene.add(new THREE.AmbientLight(0xffffff, 0.25));

        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(8, 12, 6);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.set(1024, 1024);
        scene.add(dirLight);

        // Magenta rim light from behind
        const rimLight = new THREE.PointLight(0xe8007d, 3.5, 18);
        rimLight.position.set(-8, 3, -4);
        scene.add(rimLight);

        // Cool blue fill
        const fillLight = new THREE.DirectionalLight(0x88aaff, 0.5);
        fillLight.position.set(-5, 3, 8);
        scene.add(fillLight);

        /* ── Road ─────────────────────────────────────── */
        const roadGeo = new THREE.PlaneGeometry(80, 10);
        const roadMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
        const road = new THREE.Mesh(roadGeo, roadMat);
        road.rotation.x = -Math.PI / 2;
        road.receiveShadow = true;
        scene.add(road);

        // Centre dashed line
        for (let i = -10; i <= 10; i++) {
            const dash = new THREE.Mesh(
                new THREE.PlaneGeometry(1.4, 0.12),
                new THREE.MeshStandardMaterial({ color: 0xffdd33, emissive: 0xffdd33, emissiveIntensity: 0.4 })
            );
            dash.rotation.x = -Math.PI / 2;
            dash.position.set(i * 4, 0.01, 0);
            scene.add(dash);
        }

        // White edge lines
        [-4.5, 4.5].forEach(z => {
            const line = new THREE.Mesh(
                new THREE.PlaneGeometry(80, 0.12),
                new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3 })
            );
            line.rotation.x = -Math.PI / 2;
            line.position.set(0, 0.01, z);
            scene.add(line);
        });

        /* ── Truck builder ────────────────────────────── */
        function box(w, h, d, color, emissive = 0x000000, emissiveInt = 0) {
            return new THREE.Mesh(
                new THREE.BoxGeometry(w, h, d),
                new THREE.MeshStandardMaterial({
                    color,
                    roughness: 0.55,
                    metalness: 0.3,
                    emissive,
                    emissiveIntensity: emissiveInt,
                })
            );
        }

        const truck = new THREE.Group();

        // Trailer body
        const trailer = box(6.5, 2.4, 2.6, 0x1a1a1a);
        trailer.position.set(-1.5, 1.6, 0);
        trailer.castShadow = true;
        truck.add(trailer);

        // Magenta stripe on trailer
        const stripe = box(6.5, 0.12, 2.62, 0xe8007d, 0xe8007d, 0.8);
        stripe.position.set(-1.5, 1.05, 0);
        truck.add(stripe);

        // Cab body
        const cab = box(2.2, 2.0, 2.5, 0x222222);
        cab.position.set(2.5, 1.4, 0);
        cab.castShadow = true;
        truck.add(cab);

        // Cab roof
        const roof = box(1.8, 0.5, 2.3, 0x1a1a1a);
        roof.position.set(2.3, 2.65, 0);
        truck.add(roof);

        // Windshield (slightly blue tinted glass)
        const windshield = box(0.08, 1.0, 2.0, 0x334466, 0x5588cc, 0.2);
        windshield.position.set(3.55, 1.7, 0);
        truck.add(windshield);

        // Headlights (magenta glow)
        [0.85, -0.85].forEach(z => {
            const hl = box(0.12, 0.25, 0.35, 0xff88cc, 0xe8007d, 2.5);
            hl.position.set(3.6, 1.15, z);
            truck.add(hl);

            // Point light for each headlight
            const hlLight = new THREE.PointLight(0xe8007d, 1.5, 5);
            hlLight.position.set(3.9, 1.15, z);
            truck.add(hlLight);
        });

        // Exhaust pipe
        const exhaust = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.06, 1.2, 8),
            new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.8 })
        );
        exhaust.position.set(1.6, 2.8, 1.1);
        truck.add(exhaust);

        // Wheels (6 total)
        const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 16);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.2 });
        const hubGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.34, 8);
        const hubMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.9 });

        const wheelPositions = [
            [3.2, 0.42, 1.35], [3.2, 0.42, -1.35],   // front
            [0.0, 0.42, 1.35], [0.0, 0.42, -1.35],   // rear-trailer front
            [-2.8, 0.42, 1.35], [-2.8, 0.42, -1.35], // rear-trailer back
        ];

        const wheelMeshes = [];
        wheelPositions.forEach(([x, y, z]) => {
            const w = new THREE.Mesh(wheelGeo, wheelMat);
            w.rotation.x = Math.PI / 2; // lay flat → stand upright
            w.rotation.z = Math.PI / 2;
            w.position.set(x, y, z);
            w.castShadow = true;
            truck.add(w);
            wheelMeshes.push(w);

            const hub = new THREE.Mesh(hubGeo, hubMat);
            hub.rotation.x = Math.PI / 2;
            hub.rotation.z = Math.PI / 2;
            hub.position.set(x, y, z);
            truck.add(hub);
        });

        // Exhaust smoke particles
        const smokeGeo = new THREE.SphereGeometry(0.12, 6, 6);
        const smokeMat = new THREE.MeshStandardMaterial({
            color: 0x888888, transparent: true, opacity: 0.3
        });
        const smokeParticles = Array.from({ length: 6 }, (_, i) => {
            const s = new THREE.Mesh(smokeGeo, smokeMat.clone());
            s.userData.offset = i * 0.28;
            s.userData.life = Math.random();
            scene.add(s);
            return s;
        });

        truck.position.set(-22, 0, 0); // start off-screen left
        scene.add(truck);

        /* ── Animation ─────────────────────────────────── */
        let animId;
        let truckX = -22;  // current X
        let started = false;
        const SPEED = 0.055; // units per frame

        stateRef.current.start = () => { started = true; };

        const clock = new THREE.Clock();

        const animate = () => {
            animId = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();

            if (started) {
                truckX += SPEED;
                if (truckX > 26) truckX = -22; // loop

                truck.position.x = truckX;

                // Wheel rotation
                const spinSpeed = SPEED * 2.4;
                wheelMeshes.forEach(w => { w.rotation.y += spinSpeed; });

                // Cab gentle bounce
                truck.position.y = Math.sin(t * 8) * 0.018;

                // Smoke particles rise from exhaust
                smokeParticles.forEach(s => {
                    s.userData.life += 0.012;
                    if (s.userData.life > 1) s.userData.life = 0;
                    const life = s.userData.life;
                    const worldX = truckX + 1.6;
                    s.position.set(worldX, 2.8 + life * 2.5, 1.1);
                    s.scale.setScalar(life * 2);
                    s.material.opacity = 0.3 * (1 - life);
                });

                // Rim light pulse
                rimLight.intensity = 3.5 + Math.sin(t * 4) * 0.5;
            } else {
                // Idle: hide smoke
                smokeParticles.forEach(s => { s.material.opacity = 0; });
            }

            renderer.render(scene, camera);
        };
        animate();

        /* ── Resize ────────────────────────────────────── */
        const onResize = () => {
            const w = el.clientWidth;
            const h = el.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        /* ── Cleanup ───────────────────────────────────── */
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', onResize);
            renderer.dispose();
            el.removeChild(renderer.domElement);
        };
    }, []);

    // Start the truck when `active` becomes true
    useEffect(() => {
        if (active && stateRef.current.start) {
            stateRef.current.start();
        }
    }, [active]);

    return (
        <div
            ref={mountRef}
            style={{ width: '100%', height: '100%', display: 'block' }}
            aria-hidden="true"
        />
    );
}
