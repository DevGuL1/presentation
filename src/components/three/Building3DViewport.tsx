import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { UnitStatus } from '../../types/presentation';

export interface TowerUnitNode {
  id: string;
  unitNumber: string;
  floor: number;
  tower: string;
  status: UnitStatus;
  rooms: number;
  areaSqm: number;
  priceUsd: number;
  orientation: string;
  mesh: THREE.Mesh;
}

interface Building3DViewportProps {
  selectedUnitId: string;
  statusFilter: UnitStatus | 'all';
  selectedFloor: number | null;
  cameraPreset: 'overview' | 'south' | 'top';
  onSelectUnit: (unit: {
    id: string;
    unitNumber: string;
    floor: number;
    tower: string;
    status: UnitStatus;
    rooms: number;
    areaSqm: number;
    priceUsd: number;
    orientation: string;
  }) => void;
}

const STATUS_COLORS: Record<UnitStatus, number> = {
  available: 0x16a34a,
  reserved: 0xd97706,
  sold: 0xdc2626,
  unavailable: 0x64748b,
};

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

export function Building3DViewport({
  selectedUnitId,
  statusFilter,
  selectedFloor,
  cameraPreset,
  onSelectUnit,
}: Building3DViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onSelectUnitRef = useRef(onSelectUnit);
  onSelectUnitRef.current = onSelectUnit;

  const stateRef = useRef({
    selectedUnitId,
    statusFilter,
    selectedFloor,
    cameraPreset,
  });
  stateRef.current = { selectedUnitId, statusFilter, selectedFloor, cameraPreset };

  const requestSyncRef = useRef<((moveCamera?: boolean) => void) | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1324);
    scene.fog = new THREE.FogExp2(0x0b1324, 0.016);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 200);
    camera.position.set(17, 13, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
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

    // Three-point warm/cool architectural lighting
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(16, 26, 14);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -16;
      keyLight.shadow.camera.right = 16;
      keyLight.shadow.camera.top = 16;
      keyLight.shadow.camera.bottom = -16;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    rimLight.position.set(-14, 10, -14);
    scene.add(rimLight);

    // Architectural site plinth & courtyard landscape
    const siteGroup = new THREE.Group();
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x111c33,
      roughness: 0.88,
      metalness: 0.08,
    });
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(18, 18.5, 0.4, 48), groundMat);
    ground.position.y = -0.2;
    ground.receiveShadow = true;
    siteGroup.add(ground);

    // Courtyard podium & reflecting pool
    const podiumMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.65,
      metalness: 0.2,
    });
    const podium = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.65, 9.5), podiumMat);
    podium.position.set(0, 0.325, 0);
    podium.receiveShadow = true;
    podium.castShadow = true;
    siteGroup.add(podium);

    const poolMat = new THREE.MeshPhysicalMaterial({
      color: 0x0369a1,
      roughness: 0.1,
      metalness: 0.15,
      clearcoat: 1.0,
    });
    const pool = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 3.2), poolMat);
    pool.position.set(0, 0.68, 2.2);
    siteGroup.add(pool);

    // Architectural grid lines
    const grid = new THREE.GridHelper(32, 32, 0x1e3a5f, 0x162238);
    grid.position.y = 0.02;
    siteGroup.add(grid);

    // Instanced courtyard trees (procedural 2-tier foliage + trunk)
    const treeTrunkGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.8, 8);
    const treeCrownGeo = new THREE.DodecahedronGeometry(0.45, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 });
    const treePositions = [
      [-5.5, 0.65, 3.6],
      [-4.2, 0.65, 3.8],
      [4.5, 0.65, 3.6],
      [5.6, 0.65, 2.8],
      [-5.4, 0.65, -3.4],
      [5.4, 0.65, -3.4],
    ];
    for (const [tx, ty, tz] of treePositions) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(treeTrunkGeo, trunkMat);
      trunk.position.y = 0.4;
      const crown = new THREE.Mesh(treeCrownGeo, crownMat);
      crown.position.y = 1.0;
      tree.add(trunk, crown);
      tree.position.set(tx, ty, tz);
      siteGroup.add(tree);
    }

    scene.add(siteGroup);

    // Build two architectural residential towers with clickable apartment volumes
    const unitNodes: TowerUnitNode[] = [];
    const clickableMeshes: THREE.Mesh[] = [];
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.45,
      metalness: 0.35,
    });
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.55,
      metalness: 0.25,
    });
    const crownRoofMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.35,
      metalness: 0.5,
    });

    const towers = [
      { name: 'Tower A', offsetX: -3.2, offsetZ: -0.6, floors: 12 },
      { name: 'Tower B', offsetX: 3.3, offsetZ: -0.8, floors: 10 },
    ];

    const unitGeo = new THREE.BoxGeometry(1.55, 0.58, 1.3);
    const slabGeo = new THREE.BoxGeometry(3.85, 0.09, 3.35);

    const statusCycle: UnitStatus[] = [
      'available',
      'reserved',
      'available',
      'sold',
      'available',
      'sold',
      'available',
      'reserved',
    ];
    const orientations = ['South', 'East', 'South-West', 'West'];
    const roomOptions = [3, 2, 3, 1];
    const areaOptions = [94.6, 68.2, 98.4, 47.0];
    const priceOptions = [168400, 124100, 176200, 88900];

    let unitCounter = 0;

    for (const tower of towers) {
      const towerGroup = new THREE.Group();
      towerGroup.position.set(tower.offsetX, 0.65, tower.offsetZ);

      // Central elevator core
      const coreHeight = tower.floors * 0.72 + 0.4;
      const core = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, coreHeight, 1.1),
        coreMat,
      );
      core.position.y = coreHeight / 2;
      core.castShadow = true;
      towerGroup.add(core);

      // Roof crown trim
      const roof = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.24, 3.5), crownRoofMat);
      roof.position.y = tower.floors * 0.72 + 0.16;
      towerGroup.add(roof);

      for (let f = 1; f <= tower.floors; f++) {
        const yBase = (f - 1) * 0.72;
        const slab = new THREE.Mesh(slabGeo, slabMat);
        slab.position.y = yBase + 0.045;
        slab.receiveShadow = true;
        towerGroup.add(slab);

        const quadrants = [
          [-0.95, 0.85],
          [0.95, 0.85],
          [-0.95, -0.85],
          [0.95, -0.85],
        ];

        for (let q = 0; q < 4; q++) {
          const [qx, qz] = quadrants[q];
          let status: UnitStatus = statusCycle[(unitCounter + f + q) % statusCycle.length];
          let id = `${tower.name === 'Tower A' ? 'A' : 'B'}-${f}0${q + 1}`;
          let unitNumber = `Apt ${f}0${q + 1}`;
          let rooms = roomOptions[q];
          let areaSqm = areaOptions[q];
          let priceUsd = priceOptions[q] + f * 1400;

          // Match featured Tower A Floor 12 IDs to mockRealEstate
          if (tower.name === 'Tower A' && f === 12) {
            const presetIds = ['u-1204', 'u-1205', 'u-1206', 'u-1207'];
            const presetStatuses: UnitStatus[] = ['available', 'reserved', 'available', 'sold'];
            id = presetIds[q];
            unitNumber = `Apt 120${q + 4}`;
            status = presetStatuses[q];
          }

          const mat = new THREE.MeshStandardMaterial({
            color: STATUS_COLORS[status],
            emissive: STATUS_COLORS[status],
            emissiveIntensity: 0.18,
            roughness: 0.25,
            metalness: 0.15,
            transparent: true,
            opacity: 0.92,
          });

          const mesh = new THREE.Mesh(unitGeo, mat);
          mesh.position.set(qx, yBase + 0.39, qz);
          mesh.castShadow = true;

          const node: TowerUnitNode = {
            id,
            unitNumber,
            floor: f,
            tower: tower.name,
            status,
            rooms,
            areaSqm,
            priceUsd,
            orientation: orientations[q],
            mesh,
          };
          mesh.userData.unitNode = node;
          unitNodes.push(node);
          clickableMeshes.push(mesh);
          towerGroup.add(mesh);
          unitCounter += 1;
        }
      }

      scene.add(towerGroup);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 4.5, -0.5);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 8;
    controls.maxDistance = 32;
    controls.autoRotate = false;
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

    const syncVisuals = (moveCamera = false) => {
      const {
        selectedUnitId: selId,
        statusFilter: filter,
        selectedFloor: floorFilter,
        cameraPreset: preset,
      } = stateRef.current;

      for (const node of unitNodes) {
        const mat = node.mesh.material as THREE.MeshStandardMaterial;
        const isSelected = node.id === selId;
        const matchesStatus = filter === 'all' || node.status === filter;
        const matchesFloor = floorFilter === null || node.floor === floorFilter;

        if (isSelected) {
          mat.color.setHex(0x38bdf8);
          mat.emissive.setHex(0x0284c7);
          mat.emissiveIntensity = 0.85;
          mat.opacity = 1.0;
          node.mesh.scale.set(1.06, 1.06, 1.06);
        } else if (matchesStatus && matchesFloor) {
          mat.color.setHex(STATUS_COLORS[node.status]);
          mat.emissive.setHex(STATUS_COLORS[node.status]);
          mat.emissiveIntensity = 0.2;
          mat.opacity = 0.92;
          node.mesh.scale.set(1, 1, 1);
        } else {
          mat.color.setHex(0x1e293b);
          mat.emissive.setHex(0x0f172a);
          mat.emissiveIntensity = 0.05;
          mat.opacity = 0.22;
          node.mesh.scale.set(0.96, 0.96, 0.96);
        }
      }

      if (moveCamera) {
        if (preset === 'overview') targetCamPos.set(17, 13, 18);
        if (preset === 'south') targetCamPos.set(0, 8, 21);
        if (preset === 'top') targetCamPos.set(0.1, 24, 6);
        camTransitionActive = true;
      }

      requestRender();
    };

    requestSyncRef.current = syncVisuals;

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      camTransitionActive = false;
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // drag orbit, not click
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitNode = hits[0].object.userData.unitNode as TowerUnitNode | undefined;
        if (hitNode) {
          onSelectUnitRef.current({
            id: hitNode.id,
            unitNumber: hitNode.unitNumber,
            floor: hitNode.floor,
            tower: hitNode.tower,
            status: hitNode.status,
            rooms: hitNode.rooms,
            areaSqm: hitNode.areaSqm,
            priceUsd: hitNode.priceUsd,
            orientation: hitNode.orientation,
          });
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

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
    syncVisuals(false);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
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
    requestSyncRef.current?.(false);
  }, [selectedUnitId, statusFilter, selectedFloor]);

  useEffect(() => {
    requestSyncRef.current?.(true);
  }, [cameraPreset]);

  return (
    <div
      ref={mountRef}
      data-testid="building-3d-canvas"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
