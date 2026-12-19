"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  GitBranch,
  ListTree,
  Network,
  RotateCcw,
  Search,
  Sun,
  Moon,
  Sparkles,
  X,
} from "lucide-react";

export interface RawAtlasSeedNode {
  key: string;
  parentKey: string | null;
  title: string;
  kind: "root" | "pillar" | "hub" | "project" | "blog" | "news" | "page";
  url: string;
  subtitle: string;
  metricLabel?: string;
  amountBdt?: number;
}

interface ArenaNode {
  id: number;
  parentId: number;
  children: number[];
  depth: number;
  descendantCount: number;
  title: string;
  kind: RawAtlasSeedNode["kind"];
  url: string;
  subtitle: string;
  metricLabel: string;
  amountBdt: number;
  gx: number;
  gy: number;
  mx: number;
  my: number;
}

type SpatialMode = "3d" | "graph" | "mindmap" | "explorer";

const DEPTH_PALETTE_HEX = [
  0x059669, // Root Emerald
  0x2563eb, // Pillar Cobalt
  0x0d9488, // Hub Teal
  0x8b5cf6, // Blog/Project Iris
  0xd97706, // Leaf Amber
  0xec4899, // Deep Rose
];

const DEPTH_PALETTE_CSS = [
  "#059669",
  "#2563eb",
  "#0d9488",
  "#8b5cf6",
  "#d97706",
  "#ec4899",
];

const GOLDEN_ANGLE = 2.399963229728653;

function buildFlatArena(seeds: RawAtlasSeedNode[], syntheticExtraCount: number): ArenaNode[] {
  const keyToId = new Map<string, number>();
  const totalBase = seeds.length;
  const arena: ArenaNode[] = new Array(totalBase + syntheticExtraCount);

  for (let i = 0; i < totalBase; i++) {
    keyToId.set(seeds[i].key, i);
  }

  for (let i = 0; i < totalBase; i++) {
    const s = seeds[i];
    const pId = s.parentKey !== null && keyToId.has(s.parentKey) ? keyToId.get(s.parentKey)! : -1;
    arena[i] = {
      id: i,
      parentId: pId,
      children: [],
      depth: 0,
      descendantCount: 0,
      title: s.title,
      kind: s.kind,
      url: s.url,
      subtitle: s.subtitle,
      metricLabel: s.metricLabel || s.kind.toUpperCase(),
      amountBdt: s.amountBdt || 0,
      gx: 0,
      gy: 0,
      mx: 0,
      my: 0,
    };
  }

  // Optional 1-click scale benchmark generator (2,500 or 25,000 simulated voucher/audit records)
  if (syntheticExtraCount > 0 && totalBase > 1) {
    const attachTargets: number[] = [];
    for (let i = 1; i < totalBase; i++) {
      if (arena[i].kind === "project" || arena[i].kind === "pillar") {
        attachTargets.push(i);
      }
    }
    const targetLen = Math.max(1, attachTargets.length);
    for (let k = 0; k < syntheticExtraCount; k++) {
      const id = totalBase + k;
      const pId = attachTargets[k % targetLen];
      arena[id] = {
        id,
        parentId: pId,
        children: [],
        depth: 0,
        descendantCount: 0,
        title: `Verified Voucher Line #${k + 1}`,
        kind: "page",
        url: arena[pId].url,
        subtitle: `Simulated scale benchmark audit line attached to ${arena[pId].title}`,
        metricLabel: "BENCHMARK",
        amountBdt: 350 + ((k * 137) % 4500),
        gx: 0,
        gy: 0,
        mx: 0,
        my: 0,
      };
    }
  }

  const N = arena.length;
  for (let i = 0; i < N; i++) {
    const pId = arena[i].parentId;
    if (pId >= 0 && pId < N && pId !== i) {
      arena[pId].children.push(i);
    }
  }

  // Explicit iterative BFS for depth + topological order (zero recursion)
  const order: number[] = [];
  const queue: number[] = [0];
  let head = 0;
  arena[0].depth = 0;

  while (head < queue.length) {
    const u = queue[head++];
    order.push(u);
    const ch = arena[u].children;
    for (let i = 0; i < ch.length; i++) {
      const v = ch[i];
      arena[v].depth = arena[u].depth + 1;
      queue.push(v);
    }
  }

  // Explicit reverse topological pass for bottom-up descendantCount
  for (let idx = order.length - 1; idx >= 0; idx--) {
    const u = order[idx];
    const ch = arena[u].children;
    let desc = 0;
    for (let i = 0; i < ch.length; i++) {
      desc += 1 + arena[ch[i]].descendantCount;
    }
    arena[u].descendantCount = desc;
  }

  // Deterministic Golden-Angle Constellation coordinates (untangled on frame 1)
  arena[0].gx = 0;
  arena[0].gy = 0;
  const topBranches = arena[0].children;
  let totalWeight = 0;
  for (let i = 0; i < topBranches.length; i++) {
    totalWeight += Math.sqrt(arena[topBranches[i]].descendantCount + 1);
  }
  let cursorAngle = 0;
  for (let i = 0; i < topBranches.length; i++) {
    const bId = topBranches[i];
    const w = Math.sqrt(arena[bId].descendantCount + 1);
    const span = (w / Math.max(1, totalWeight)) * Math.PI * 2;
    const midAngle = cursorAngle + span * 0.5;
    cursorAngle += span;
    const r1 = 220;
    arena[bId].gx = Math.cos(midAngle) * r1;
    arena[bId].gy = Math.sin(midAngle) * r1;

    // Iterative subtree placement around branch wedge
    const subStack: number[] = [bId];
    while (subStack.length > 0) {
      const p = subStack.pop()!;
      const kids = arena[p].children;
      const cap = Math.min(kids.length, 400);
      for (let cIdx = 0; cIdx < kids.length; cIdx++) {
        const childId = kids[cIdx];
        const a = midAngle + (cIdx % Math.max(1, cap)) * GOLDEN_ANGLE;
        const dist = 75 + Math.sqrt(cIdx + 1) * 26 + arena[childId].depth * 18;
        arena[childId].gx = arena[p].gx + Math.cos(a) * dist;
        arena[childId].gy = arena[p].gy + Math.sin(a) * dist;
        if (arena[childId].children.length > 0) {
          subStack.push(childId);
        }
      }
    }
  }

  // Deterministic Horizontal Mind-Map coordinates (iterative DFS with leaf cap)
  let rowCursor = 0;
  const mmStack: number[] = [0];
  while (mmStack.length > 0) {
    const u = mmStack.pop()!;
    arena[u].mx = arena[u].depth * 290;
    arena[u].my = rowCursor * 54;
    rowCursor += 1;
    const kids = arena[u].children;
    const maxKids = Math.min(kids.length, 60);
    for (let i = maxKids - 1; i >= 0; i--) {
      mmStack.push(kids[i]);
    }
  }

  return arena;
}

export default function SpatialAtlasStudio({ seeds }: { seeds: RawAtlasSeedNode[] }) {
  const { theme, toggleTheme } = useTheme();
  const [mode, setMode] = useState<SpatialMode>("3d");
  const [benchmarkCount, setBenchmarkCount] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<number>(0);
  const [focusRootId, setFocusRootId] = useState<number>(0);
  const [query, setQuery] = useState<string>("");
  const [fps, setFps] = useState<number>(60);
  const [explorerScrollTop, setExplorerScrollTop] = useState<number>(0);

  const stage3dRef = useRef<HTMLDivElement | null>(null);
  const graphCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mindmapCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const arena = useMemo(
    () => buildFlatArena(seeds, benchmarkCount),
    [seeds, benchmarkCount]
  );

  // Filtered flat list for search & virtualized explorer
  const filteredIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out: number[] = [];
    if (focusRootId === 0 && !q) {
      for (let i = 0; i < arena.length; i++) out.push(i);
      return out;
    }

    // Collect subtree under focusRootId iteratively
    const stack = [focusRootId];
    while (stack.length > 0) {
      const u = stack.pop()!;
      const node = arena[u];
      if (
        !q ||
        node.title.toLowerCase().includes(q) ||
        node.subtitle.toLowerCase().includes(q) ||
        node.kind.toLowerCase().includes(q)
      ) {
        out.push(u);
      }
      const ch = node.children;
      for (let i = ch.length - 1; i >= 0; i--) {
        stack.push(ch[i]);
      }
    }
    return out;
  }, [arena, focusRootId, query]);

  const selectedNode = arena[selectedId] || arena[0];

  // Ancestor breadcrumbs (iterative)
  const breadcrumbs = useMemo(() => {
    const trail: ArenaNode[] = [];
    let cur = selectedNode ? selectedNode.id : 0;
    let guard = 0;
    while (cur >= 0 && cur < arena.length && guard < 32) {
      trail.push(arena[cur]);
      cur = arena[cur].parentId;
      guard += 1;
    }
    trail.reverse();
    return trail;
  }, [arena, selectedNode]);

  // Keyboard shortcuts (Cmd/Ctrl+K -> focus search, Esc -> clear selection/focus)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // =========================================================================
  // ENGINE 1: 3D GPU-Instanced Low-Poly Archipelago
  // =========================================================================
  useEffect(() => {
    if (mode !== "3d") return;
    const container = stage3dRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const w0 = Math.max(1, container.clientWidth);
    const h0 = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const isDark = theme === "dark";
    const bgHex = isDark ? 0x090b10 : 0xf3f5f9;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.0022);

    const camera = new THREE.PerspectiveCamera(42, w0 / h0, 0.5, 2500);
    camera.position.set(0, 180, 290);
    camera.lookAt(0, 0, 0);

    const hemi = new THREE.HemisphereLight(
      isDark ? 0x93c5fd : 0xffffff,
      isDark ? 0x090d16 : 0xdbe4f0,
      isDark ? 0.85 : 1.0
    );
    const dir = new THREE.DirectionalLight(0xfff7ed, 1.35);
    dir.position.set(120, 240, 140);
    scene.add(hemi, dir);

    const world = new THREE.Group();
    scene.add(world);

    // Partition visible subtree into Hub Islands (nodes with children) & Leaf Crystals
    const hubIds: number[] = [];
    const leafIds: number[] = [];
    const stack = [focusRootId];
    while (stack.length > 0) {
      const u = stack.pop()!;
      if (arena[u].children.length > 0 || u === focusRootId) {
        hubIds.push(u);
      } else {
        leafIds.push(u);
      }
      const ch = arena[u].children;
      for (let i = ch.length - 1; i >= 0; i--) {
        stack.push(ch[i]);
      }
    }

    const hubGeo = new THREE.CylinderGeometry(7, 4.2, 5.2, 6);
    const crystalGeo = new THREE.OctahedronGeometry(2.1, 0);
    const hubMat = new THREE.MeshStandardMaterial({
      flatShading: true,
      roughness: 0.65,
      metalness: 0.08,
    });
    const leafMat = new THREE.MeshStandardMaterial({
      flatShading: true,
      roughness: 0.4,
      metalness: 0.16,
    });

    const hubCount = Math.max(1, hubIds.length);
    const leafCount = Math.max(1, leafIds.length);
    const hubMesh = new THREE.InstancedMesh(hubGeo, hubMat, hubCount);
    const leafMesh = new THREE.InstancedMesh(crystalGeo, leafMat, leafCount);

    const hubInstanceToNode = new Int32Array(hubCount);
    const leafInstanceToNode = new Int32Array(leafCount);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < hubIds.length; i++) {
      const id = hubIds[i];
      const n = arena[id];
      const sc = 0.9 + Math.log2(n.descendantCount + 1) * 0.25;
      dummy.position.set(n.gx * 0.42, (3 - Math.min(3, n.depth)) * 6, n.gy * 0.42);
      dummy.scale.set(sc, 1, sc);
      dummy.rotation.set(0, (i * Math.PI) / 6, 0);
      dummy.updateMatrix();
      hubMesh.setMatrixAt(i, dummy.matrix);
      hubMesh.setColorAt(
        i,
        color.setHex(DEPTH_PALETTE_HEX[n.depth % DEPTH_PALETTE_HEX.length])
      );
      hubInstanceToNode[i] = id;
    }
    hubMesh.count = hubIds.length;
    hubMesh.instanceMatrix.needsUpdate = true;
    if (hubMesh.instanceColor) hubMesh.instanceColor.needsUpdate = true;

    for (let i = 0; i < leafIds.length; i++) {
      const id = leafIds[i];
      const n = arena[id];
      dummy.position.set(n.gx * 0.42, 6 + (i % 5) * 2.2, n.gy * 0.42);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0.2, i * GOLDEN_ANGLE, 0);
      dummy.updateMatrix();
      leafMesh.setMatrixAt(i, dummy.matrix);
      leafMesh.setColorAt(
        i,
        color.setHex(DEPTH_PALETTE_HEX[n.depth % DEPTH_PALETTE_HEX.length])
      );
      leafInstanceToNode[i] = id;
    }
    leafMesh.count = leafIds.length;
    leafMesh.instanceMatrix.needsUpdate = true;
    if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;

    // Single LineSegments buffer for structural bridges (cap edges to 4,000 for crispness)
    const edgeCap = Math.min(hubIds.length + Math.min(leafIds.length, 3000), 4000);
    const linePos = new Float32Array(edgeCap * 6);
    let eCursor = 0;
    for (let i = 0; i < hubIds.length && eCursor < edgeCap; i++) {
      const n = arena[hubIds[i]];
      if (n.parentId >= 0 && n.id !== focusRootId) {
        const p = arena[n.parentId];
        linePos[eCursor * 6] = p.gx * 0.42;
        linePos[eCursor * 6 + 1] = 6;
        linePos[eCursor * 6 + 2] = p.gy * 0.42;
        linePos[eCursor * 6 + 3] = n.gx * 0.42;
        linePos[eCursor * 6 + 4] = 6;
        linePos[eCursor * 6 + 5] = n.gy * 0.42;
        eCursor += 1;
      }
    }
    for (let i = 0; i < leafIds.length && eCursor < edgeCap; i++) {
      const n = arena[leafIds[i]];
      if (n.parentId >= 0) {
        const p = arena[n.parentId];
        linePos[eCursor * 6] = p.gx * 0.42;
        linePos[eCursor * 6 + 1] = 5;
        linePos[eCursor * 6 + 2] = p.gy * 0.42;
        linePos[eCursor * 6 + 3] = n.gx * 0.42;
        linePos[eCursor * 6 + 4] = 6 + (i % 5) * 2.2;
        linePos[eCursor * 6 + 5] = n.gy * 0.42;
        eCursor += 1;
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(linePos.subarray(0, eCursor * 6), 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: isDark ? 0x334155 : 0x94a3b8,
      transparent: true,
      opacity: 0.4,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);

    world.add(hubMesh, leafMesh, lines);

    // Camera orbit & zoom controls
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let yaw = 0.2;
    let pitch = 0.58;
    let distance = 310;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yaw -= dx * 0.006;
      pitch = Math.max(0.18, Math.min(1.35, pitch + dy * 0.005));
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      distance = Math.max(60, Math.min(950, distance * Math.exp(e.deltaY * 0.001)));
    };
    const onClick = (e: MouseEvent) => {
      const rect = renderer!.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const leafHits = raycaster.intersectObject(leafMesh, false);
      if (leafHits.length > 0 && leafHits[0].instanceId !== undefined) {
        setSelectedId(leafInstanceToNode[leafHits[0].instanceId]);
        return;
      }
      const hubHits = raycaster.intersectObject(hubMesh, false);
      if (hubHits.length > 0 && hubHits[0].instanceId !== undefined) {
        setSelectedId(hubInstanceToNode[hubHits[0].instanceId]);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    dom.addEventListener("wheel", onWheel, { passive: false });
    dom.addEventListener("click", onClick);

    const ro = new ResizeObserver(() => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer!.setSize(w, h);
    });
    ro.observe(container);

    let raf = 0;
    let frames = 0;
    let lastFpsStamp = performance.now();

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      frames += 1;
      if (now - lastFpsStamp >= 600) {
        setFps(Math.min(120, Math.round((frames * 1000) / (now - lastFpsStamp))));
        frames = 0;
        lastFpsStamp = now;
      }

      if (!dragging) yaw += 0.0008;
      camera.position.set(
        Math.sin(yaw) * Math.cos(pitch) * distance,
        Math.sin(pitch) * distance,
        Math.cos(yaw) * Math.cos(pitch) * distance
      );
      camera.lookAt(0, 0, 0);
      renderer!.render(scene, camera);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      dom.removeEventListener("wheel", onWheel);
      dom.removeEventListener("click", onClick);
      hubGeo.dispose();
      crystalGeo.dispose();
      lineGeo.dispose();
      hubMat.dispose();
      leafMat.dispose();
      lineMat.dispose();
      renderer?.dispose();
    };
  }, [arena, focusRootId, mode, theme]);

  // =========================================================================
  // ENGINE 2 & 3: HiDPI Canvas2D Constellation Graph & Bezier Mind Map
  // =========================================================================
  const drawCanvas2D = useCallback(
    (kind: "graph" | "mindmap") => {
      const canvas = kind === "graph" ? graphCanvasRef.current : mindmapCanvasRef.current;
      if (!canvas) return () => {};
      const parent = canvas.parentElement;
      if (!parent) return () => {};

      let panX = Math.max(1, parent.clientWidth) * (kind === "graph" ? 0.5 : 0.14);
      let panY = Math.max(1, parent.clientHeight) * (kind === "graph" ? 0.5 : 0.22);
      let zoom = kind === "graph" ? 0.68 : 0.85;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;

      const renderFrame = () => {
        const w = Math.max(1, parent.clientWidth);
        const h = Math.max(1, parent.clientHeight);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
          canvas.width = w * dpr;
          canvas.height = h * dpr;
          canvas.style.width = `${w}px`;
          canvas.style.height = `${h}px`;
        }
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.save();
        ctx.scale(dpr, dpr);
        const isDark = theme === "dark";
        ctx.fillStyle = isDark ? "#090b10" : "#f3f5f9";
        ctx.fillRect(0, 0, w, h);

        ctx.translate(panX, panY);
        ctx.scale(zoom, zoom);

        const viewMinX = -panX / zoom - 160;
        const viewMaxX = (w - panX) / zoom + 160;
        const viewMinY = -panY / zoom - 120;
        const viewMaxY = (h - panY) / zoom + 120;

        // Draw edges with 2D viewport frustum culling
        ctx.strokeStyle = isDark ? "rgba(148,163,184,0.22)" : "rgba(71,85,105,0.20)";
        ctx.lineWidth = 1.2 / Math.max(0.4, zoom);
        ctx.beginPath();

        const cap = Math.min(filteredIds.length, 6000);
        for (let idx = 0; idx < cap; idx++) {
          const n = arena[filteredIds[idx]];
          if (n.parentId < 0 || n.id === focusRootId) continue;
          const p = arena[n.parentId];
          const x1 = kind === "graph" ? p.gx : p.mx + 190;
          const y1 = kind === "graph" ? p.gy : p.my;
          const x2 = kind === "graph" ? n.gx : n.mx;
          const y2 = kind === "graph" ? n.gy : n.my;

          if (
            (x1 < viewMinX && x2 < viewMinX) ||
            (x1 > viewMaxX && x2 > viewMaxX) ||
            (y1 < viewMinY && y2 < viewMinY) ||
            (y1 > viewMaxY && y2 > viewMaxY)
          ) {
            continue;
          }

          ctx.moveTo(x1, y1);
          if (kind === "mindmap") {
            const midX = (x1 + x2) * 0.5;
            ctx.bezierCurveTo(midX, y1, midX, y2, x2, y2);
          } else {
            ctx.lineTo(x2, y2);
          }
        }
        ctx.stroke();

        // Draw nodes with viewport culling + zoom LOD
        ctx.font = "500 12px -apple-system, BlinkMacSystemFont, sans-serif";
        for (let idx = 0; idx < filteredIds.length; idx++) {
          const n = arena[filteredIds[idx]];
          const x = kind === "graph" ? n.gx : n.mx;
          const y = kind === "graph" ? n.gy : n.my;
          if (x < viewMinX || x > viewMaxX || y < viewMinY || y > viewMaxY) continue;

          const col = DEPTH_PALETTE_CSS[n.depth % DEPTH_PALETTE_CSS.length];
          const isSel = n.id === selectedId;

          if (kind === "mindmap") {
            ctx.fillStyle = isDark ? "#181818" : "#ffffff";
            ctx.strokeStyle = isSel ? "#10b981" : isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)";
            ctx.lineWidth = isSel ? 2 : 1;
            ctx.beginPath();
            ctx.roundRect(x, y - 16, 190, 32, 8);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(x + 12, y, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
            ctx.fillText(n.title.slice(0, 24), x + 22, y + 4);
          } else {
            const radius = n.children.length > 0 ? 7.5 : 4.2;
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(x, y, isSel ? radius + 3 : radius, 0, Math.PI * 2);
            ctx.fill();

            if (n.children.length > 0 || zoom > 0.95 || isSel) {
              ctx.fillStyle = isDark ? "#e2e8f0" : "#0f172a";
              ctx.fillText(n.title.slice(0, 28), x + radius + 5, y + 4);
            }
          }
        }

        ctx.restore();
      };

      renderFrame();

      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        panX += e.clientX - lastX;
        panY += e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        window.requestAnimationFrame(renderFrame);
      };
      const onUp = () => {
        dragging = false;
      };
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const factor = Math.exp(-e.deltaY * 0.0014);
        const nextZoom = Math.min(3.2, Math.max(0.12, zoom * factor));
        const wx = (mx - panX) / zoom;
        const wy = (my - panY) / zoom;
        zoom = nextZoom;
        panX = mx - wx * zoom;
        panY = my - wy * zoom;
        window.requestAnimationFrame(renderFrame);
      };
      const onClick = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const wx = (e.clientX - rect.left - panX) / zoom;
        const wy = (e.clientY - rect.top - panY) / zoom;
        for (let i = 0; i < filteredIds.length; i++) {
          const n = arena[filteredIds[i]];
          if (kind === "mindmap") {
            if (wx >= n.mx && wx <= n.mx + 190 && wy >= n.my - 16 && wy <= n.my + 16) {
              setSelectedId(n.id);
              window.requestAnimationFrame(renderFrame);
              return;
            }
          } else {
            if (Math.hypot(wx - n.gx, wy - n.gy) <= 14) {
              setSelectedId(n.id);
              window.requestAnimationFrame(renderFrame);
              return;
            }
          }
        }
      };

      canvas.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      canvas.addEventListener("wheel", onWheel, { passive: false });
      canvas.addEventListener("click", onClick);

      const ro = new ResizeObserver(() => window.requestAnimationFrame(renderFrame));
      ro.observe(parent);

      return () => {
        ro.disconnect();
        canvas.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("wheel", onWheel);
        canvas.removeEventListener("click", onClick);
      };
    },
    [arena, filteredIds, focusRootId, selectedId, theme]
  );

  useEffect(() => {
    if (mode === "graph") return drawCanvas2D("graph");
    if (mode === "mindmap") return drawCanvas2D("mindmap");
  }, [drawCanvas2D, mode]);

  // 120Hz Virtualized Explorer window math
  const ROW_H = 56;
  const VIEW_ROWS = 18;
  const startIndex = Math.max(0, Math.floor(explorerScrollTop / ROW_H) - 2);
  const endIndex = Math.min(filteredIds.length, startIndex + VIEW_ROWS + 4);

  return (
    <div className="fixed inset-0 z-[60] w-screen h-[100dvh] overflow-hidden bg-[var(--surface-canvas)] text-[var(--ink-primary)] select-none">
      {/* Stage Views */}
      <div className={`absolute inset-0 ${mode === "3d" ? "block" : "hidden"}`} ref={stage3dRef} />
      <div className={`absolute inset-0 ${mode === "graph" ? "block" : "hidden"}`}>
        <canvas ref={graphCanvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      </div>
      <div className={`absolute inset-0 ${mode === "mindmap" ? "block" : "hidden"}`}>
        <canvas
          ref={mindmapCanvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Mode 4: 120Hz Virtualized Ledger & Content Explorer */}
      {mode === "explorer" && (
        <div
          className="absolute inset-0 pt-24 pb-16 px-4 sm:px-8 overflow-y-auto select-text"
          onScroll={(e) => setExplorerScrollTop(e.currentTarget.scrollTop)}
        >
          <div className="mx-auto max-w-4xl surface-card rounded-3xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between caption-3 text-[var(--ink-secondary)]">
              <span>Virtualized Knowledge & Audit Arena ({filteredIds.length.toLocaleString()} nodes)</span>
              <span>120Hz Windowed DOM</span>
            </div>
            <div
              style={{ height: `${filteredIds.length * ROW_H}px`, position: "relative" }}
            >
              {filteredIds.slice(startIndex, endIndex).map((nodeId, offset) => {
                const idx = startIndex + offset;
                const n = arena[nodeId];
                const active = n.id === selectedId;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    style={{
                      position: "absolute",
                      top: `${idx * ROW_H}px`,
                      left: 0,
                      right: 0,
                      height: `${ROW_H}px`,
                    }}
                    className={`w-full px-5 flex items-center justify-between border-b border-[var(--border-subtle)] text-left transition-colors ${
                      active ? "bg-[var(--accent-emerald-soft)]" : "hover:bg-[var(--surface-subtle)]"
                    }`}
                  >
                    <div className="min-w-0 pr-4">
                      <p className="body-5 text-[var(--ink-primary)] truncate">{n.title}</p>
                      <p className="caption-5 text-[var(--ink-secondary)] truncate">{n.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {n.amountBdt > 0 && (
                        <span className="caption-3 font-mono text-[var(--accent-emerald)]">
                          ৳{n.amountBdt.toLocaleString()}
                        </span>
                      )}
                      <span className="caption-4 px-2 py-0.5 rounded-md bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                        {n.metricLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Glass HUD Layer */}
      <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Top-Left Spotlight Island */}
          <div className="pointer-events-auto glass-island rounded-full px-3 py-1.5 flex items-center gap-2.5">
            <Link
              href="/"
              className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
              aria-label="Return to We Do Charity homepage"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <span className="title-4 text-[var(--ink-primary)] pr-1">WDC Spatial Atlas</span>
            <div className="hidden sm:flex items-center gap-1 border-l border-[var(--border-subtle)] pl-2.5">
              <button
                type="button"
                onClick={() => setBenchmarkCount(0)}
                className={`px-2.5 py-1 rounded-full caption-4 ${
                  benchmarkCount === 0
                    ? "bg-[var(--ink-primary)] text-[var(--surface-card)]"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                Live ({seeds.length})
              </button>
              <button
                type="button"
                onClick={() => setBenchmarkCount(2500)}
                className={`px-2.5 py-1 rounded-full caption-4 ${
                  benchmarkCount === 2500
                    ? "bg-[var(--ink-primary)] text-[var(--surface-card)]"
                    : "text-[var(--ink-secondary)]"
                }`}
                title="Stress test 2,500 spatial nodes"
              >
                2.5k Test
              </button>
              <button
                type="button"
                onClick={() => setBenchmarkCount(25000)}
                className={`px-2.5 py-1 rounded-full caption-4 ${
                  benchmarkCount === 25000
                    ? "bg-[var(--ink-primary)] text-[var(--surface-card)]"
                    : "text-[var(--ink-secondary)]"
                }`}
                title="Stress test 25,000 spatial nodes"
              >
                25k Test
              </button>
            </div>
          </div>

          {/* Top-Center Sliding Segmented Mode Switcher */}
          <div className="pointer-events-auto glass-island rounded-full p-1 flex items-center gap-1">
            {[
              { id: "3d" as const, label: "3D World", icon: Box },
              { id: "graph" as const, label: "Knowledge Graph", icon: Network },
              { id: "mindmap" as const, label: "Mind Map", icon: GitBranch },
              { id: "explorer" as const, label: "Ledger List", icon: ListTree },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full caption-3 flex items-center gap-1.5 transition-all ${
                    active
                      ? "bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-sm"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Top-Right Search & Theme Utility Cluster */}
          <div className="pointer-events-auto glass-island rounded-full px-3 py-1.5 flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-[var(--ink-tertiary)]" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter nodes (⌘K)..."
              className="w-32 sm:w-44 bg-transparent caption-2 text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none select-text"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="text-[var(--ink-tertiary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)]"
              aria-label="Toggle Daylight or Midnight theme"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Subtree Focus Banner */}
        {focusRootId !== 0 && (
          <div className="pointer-events-auto mx-auto glass-island rounded-full px-4 py-1.5 flex items-center gap-3 caption-3">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
            <span>Subtree: {arena[focusRootId]?.title}</span>
            <button
              type="button"
              onClick={() => setFocusRootId(0)}
              className="text-[var(--accent-emerald)] hover:underline flex items-center gap-1"
            >
              <RotateCcw className="h-3 w-3" /> Reset Full View
            </button>
          </div>
        )}

        {/* Bottom-Left Telemetry Pill & Right Slide-Over Inspector */}
        <div className="flex items-end justify-between gap-4">
          <div className="pointer-events-auto glass-island rounded-full px-4 py-2 font-mono caption-4 text-[var(--ink-secondary)] flex items-center gap-3">
            <span>{arena.length.toLocaleString()} nodes</span>
            <span>•</span>
            <span>{filteredIds.length.toLocaleString()} visible</span>
            {mode === "3d" && (
              <>
                <span>•</span>
                <span className="text-[var(--accent-emerald)]">{fps} FPS</span>
              </>
            )}
          </div>

          {selectedNode && (
            <aside className="pointer-events-auto glass-island rounded-3xl p-5 w-full max-w-sm space-y-3.5 select-text">
              <div className="flex items-center justify-between gap-2">
                <span className="caption-3 px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                  {selectedNode.metricLabel}
                </span>
                <span className="caption-4 font-mono text-[var(--ink-tertiary)]">
                  Depth {selectedNode.depth} • {selectedNode.descendantCount} linked
                </span>
              </div>

              <div>
                <h2 className="title-2 text-[var(--ink-primary)]">{selectedNode.title}</h2>
                <p className="caption-2 text-[var(--ink-secondary)] mt-1 line-clamp-3">
                  {selectedNode.subtitle}
                </p>
              </div>

              {/* Ancestor Breadcrumbs */}
              <div className="flex flex-wrap items-center gap-1 caption-4 text-[var(--ink-tertiary)]">
                {breadcrumbs.map((b, idx) => (
                  <React.Fragment key={b.id}>
                    {idx > 0 && <span>/</span>}
                    <button
                      type="button"
                      onClick={() => setSelectedId(b.id)}
                      className="hover:text-[var(--ink-primary)] underline-offset-2 hover:underline"
                    >
                      {b.title.length > 28 ? `${b.title.slice(0, 27)}…` : b.title}
                    </button>
                  </React.Fragment>
                ))}
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                {selectedNode.children.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setFocusRootId(selectedNode.id)}
                    className="px-3 py-2 rounded-xl bg-[var(--surface-subtle)] caption-3 text-[var(--ink-primary)] hover:opacity-80"
                  >
                    Dive Into Subtree
                  </button>
                )}
                <Link
                  href={selectedNode.url}
                  className="ml-auto px-3.5 py-2 rounded-xl bg-[var(--accent-emerald)] text-white caption-3 flex items-center gap-1 hover:bg-[var(--accent-emerald-hover)] transition-colors"
                >
                  Open Page <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
