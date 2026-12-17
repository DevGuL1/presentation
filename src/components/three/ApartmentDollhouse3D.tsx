import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ApartmentDollhouse3DProps {
  showFurniture: boolean;
  hideWalls: boolean;
  viewMode: 'dollhouse' | 'plan3d';
  focusRoom?: string | null;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ApartmentDollhouse3D({
  showFurniture,
  hideWalls,
  viewMode,
  focusRoom,
}: ApartmentDollhouse3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef({ showFurniture, hideWalls, viewMode, focusRoom });
  propsRef.current = { showFurniture, hideWalls, viewMode, focusRoom };

  const syncRef = useRef<((moveCam?: boolean) => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(10, 9.5, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xbae6fd, 0x334155, 1.0);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xfff4e0, 2.0);
    dirLight.position.set(8, 16, 10);
    if (!isSoftwareGl) {
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.set(1024, 1024);
      dirLight.shadow.bias = -0.0005;
    }
    scene.add(dirLight);

    const aptGroup = new THREE.Group();

    // Base structural slab
    const slabMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.25, 7.6), slabMat);
    baseSlab.position.set(0, -0.125, 0);
    baseSlab.receiveShadow = true;
    aptGroup.add(baseSlab);

    // Zone floors (oak living/bedrooms, travertine kitchen/bath, terrace decking)
    const oakMat = new THREE.MeshStandardMaterial({ color: 0xc29b6f, roughness: 0.55 });
    const tileMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.75 });

    const livingFloor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 5.2), oakMat);
    livingFloor.position.set(-3.1, 0.03, -0.9);
    livingFloor.receiveShadow = true;
    aptGroup.add(livingFloor);

    const kitchenFloor = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.06, 3.2), tileMat);
    kitchenFloor.position.set(1.2, 0.032, -1.9);
    kitchenFloor.receiveShadow = true;
    aptGroup.add(kitchenFloor);

    const hallBathFloor = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.06, 3.8), tileMat);
    hallBathFloor.position.set(1.2, 0.031, 1.6);
    hallBathFloor.receiveShadow = true;
    aptGroup.add(hallBathFloor);

    const bedroomFloor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 7.0), oakMat);
    bedroomFloor.position.set(4.3, 0.03, 0);
    bedroomFloor.receiveShadow = true;
    aptGroup.add(bedroomFloor);

    const balconyFloor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 1.8), deckMat);
    balconyFloor.position.set(-3.1, 0.025, 2.6);
    aptGroup.add(balconyFloor);

    // Architectural walls group (can be lowered/hidden)
    const wallsGroup = new THREE.Group();
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.75 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.38,
    });

    const addWall = (x: number, z: number, w: number, d: number, h = 2.2) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      wallsGroup.add(mesh);
    };

    // Perimeter & interior partition walls
    addWall(-0.1, -3.55, 11.9, 0.18); // North outer
    addWall(-5.95, -0.9, 0.18, 5.4); // West outer
    addWall(5.95, 0, 0.18, 7.1); // East outer
    addWall(2.7, 0.1, 0.14, 6.8); // Bedroom divider
    addWall(-0.3, -1.2, 0.14, 4.4); // Living-Kitchen partial divider
    addWall(1.2, 0.2, 3.0, 0.14); // Kitchen-Bath divider
    addWall(2.8, 3.55, 6.3, 0.18); // South-East outer

    // Balcony glass balustrade
    const glassRail = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.95, 0.06), glassMat);
    glassRail.position.set(-3.1, 0.48, 3.48);
    wallsGroup.add(glassRail);

    aptGroup.add(wallsGroup);

    // Furniture group (can be toggled on/off)
    const furnitureGroup = new THREE.Group();
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.55 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22 });
    const bedMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const linenMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 });
    const plantMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.75 });

    // Living room L-Sofa + Rug + Coffee Table
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.02, 2.4),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.95 }),
    );
    rug.position.set(-3.4, 0.07, -0.6);
    furnitureGroup.add(rug);

    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 0.95), sofaMat);
    sofaBase.position.set(-3.5, 0.27, -1.7);
    const sofaChaise = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.42, 1.5), sofaMat);
    sofaChaise.position.set(-4.35, 0.27, -1.1);
    const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.34, 0.75), marbleMat);
    coffeeTable.position.set(-3.2, 0.23, -0.45);
    furnitureGroup.add(sofaBase, sofaChaise, coffeeTable);

    // Kitchen island + cabinetry
    const island = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 0.85), marbleMat);
    island.position.set(1.2, 0.5, -1.5);
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.9, 0.65), woodMat);
    counter.position.set(1.2, 0.5, -3.05);
    furnitureGroup.add(island, counter);

    // Master Bed + Side tables
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.35, 2.2), bedMat);
    bedFrame.position.set(4.4, 0.22, -1.8);
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.22, 2.0), linenMat);
    mattress.position.set(4.4, 0.48, -1.8);
    furnitureGroup.add(bedFrame, mattress);

    // Guest bedroom bed + desk
    const guestBed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 2.0), linenMat);
    guestBed.position.set(4.6, 0.26, 2.0);
    const studyDesk = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.75, 0.6), woodMat);
    studyDesk.position.set(3.5, 0.42, 3.0);
    furnitureGroup.add(guestBed, studyDesk);

    // Balcony outdoor lounge & plant
    const patioTable = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.45, 16), woodMat);
    patioTable.position.set(-3.1, 0.28, 2.6);
    const patioPlant = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), plantMat);
    patioPlant.position.set(-5.1, 0.45, 2.8);
    furnitureGroup.add(patioTable, patioPlant);

    aptGroup.add(furnitureGroup);
    scene.add(aptGroup);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.4, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minDistance = 6;
    controls.maxDistance = 22;
    controls.update();

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    const targetCamPos = new THREE.Vector3().copy(camera.position);
    let camTransitionActive = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        if (camTransitionActive) {
          camera.position.lerp(targetCamPos, isSoftwareGl ? 1 : 0.14);
          if (camera.position.distanceTo(targetCamPos) < 0.05) {
            camera.position.copy(targetCamPos);
            camTransitionActive = false;
          }
        }
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || camTransitionActive) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    const syncScene = (moveCam = false) => {
      const { showFurniture: furn, hideWalls: wallsOff, viewMode: mode, focusRoom: room } =
        propsRef.current;

      furnitureGroup.visible = furn;
      wallsGroup.scale.y = wallsOff ? 0.12 : 1.0;

      if (moveCam) {
        if (room === 'living') {
          targetCamPos.set(-4.5, 4.8, 5.8);
          controls.target.set(-3.1, 0.4, -0.6);
        } else if (room === 'kitchen') {
          targetCamPos.set(1.5, 5.2, 3.8);
          controls.target.set(1.2, 0.4, -1.8);
        } else if (room === 'master') {
          targetCamPos.set(6.8, 5.2, 4.2);
          controls.target.set(4.3, 0.4, -1.2);
        } else if (mode === 'plan3d') {
          targetCamPos.set(0.01, 14.5, 0.5);
          controls.target.set(0, 0.2, 0);
        } else {
          targetCamPos.set(10, 9.5, 11.5);
          controls.target.set(0, 0.4, 0);
        }
        camTransitionActive = true;
      }

      requestRender();
    };

    syncRef.current = syncScene;

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      camTransitionActive = false;
    });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 100);
        const h = Math.max(entry.contentRect.height, 100);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    syncScene(false);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      envTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material?.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    syncRef.current?.(false);
  }, [showFurniture, hideWalls]);

  useEffect(() => {
    syncRef.current?.(true);
  }, [viewMode, focusRoom]);

  return (
    <div
      ref={mountRef}
      data-testid="dollhouse-3d-canvas"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
