"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import { ArrowUpRight, Compass, Layers, RotateCcw } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

export interface DioramaCampaignNode {
  id: string;
  project_number: number;
  name: string;
  geography: string;
  raised_bdt: number;
  spent_bdt: number;
  status: string;
  date_range: string;
}

interface HubCluster {
  key: string;
  label: string;
  regionSubtitle: string;
  x: number;
  z: number;
  colorHex: number;
  projects: DioramaCampaignNode[];
  totalRaised: number;
}

const PROJECT_HUB_MAP: Record<string, string> = {
  "sirajganj-family-madrasa-eid-packages": "sirajganj",
  "mr-benjamin-s-family-eye-surgery": "dhaka",
  "dukhuni-aunty-annual-support": "moulvibazar",
  "omar-faruk-university-enrollment": "sirajganj",
  "reshna-begum-backyard-renovation": "moulvibazar",
  "madrasa-second-support-kushtia": "kushtia",
  "project-winter-2024": "sirajganj",
  "sirajganj-madrasa-bookshelf-bedding-feast": "sirajganj",
  "mill-driver-family-annual-support": "sirajganj",
  "project-ramadan-2025": "sirajganj",
  "tara-banu-house-repair-sanitary-toilet": "moulvibazar",
  "project-mira": "gopalganj",
  "palestine-solidarity-fund": "solidarity",
  "madrasa-led-lights-eid-ul-adha-children": "sirajganj",
  "madrasa-loudspeaker-for-hifz": "sirajganj",
  "project-winter-2025": "sirajganj",
  "rahela-chachi-house-construction": "sirajganj",
  "project-ramadan-2026": "sirajganj",
  "orphan-iftar-eid-gifts-ssc-2020-batch-collaboration": "sirajganj",
  "madrasa-renovation-first-floor-extension": "sirajganj",
};

function classifyHubKey(id: string, geography: string): string {
  if (PROJECT_HUB_MAP[id]) return PROJECT_HUB_MAP[id];
  const g = (geography || "").toLowerCase();
  if (/sirajganj|সিরাজগঞ্জ|سراج|सिराजगंज|锡拉杰甘杰/.test(g)) return "sirajganj";
  if (/moulvibazar|sylhet|মৌলভীবাজার|সিলেট|مولفي|मौलवीबाज़ार|莫尔维巴扎尔/.test(g)) return "moulvibazar";
  if (/kushtia|কুষ্টিয়া|كوشتيا|कुश्तिया|库什蒂亚/.test(g)) return "kushtia";
  if (/gopalganj|গোপালগঞ্জ|غوبالغانج|गोपालगंज|戈帕尔甘杰/.test(g)) return "gopalganj";
  if (/gaza|palestine|গাজা|ফিলিস্তিন|غزة|فلسطين|गाज़ा|फ़िलिस्तीन|加沙|巴勒斯坦/.test(g)) return "solidarity";
  return "dhaka";
}

const LOCALIZED_HUB_TEXT: Record<
  LocaleCode,
  {
    hud: string;
    atlasBtn: string;
    activeLabel: string;
    campaigns: string;
    raised: string;
    auditBtn: string;
    graphLink: string;
    hubs: Record<string, [string, string]>;
  }
> = {
  en: {
    hud: "3D Regional Operations",
    atlasBtn: "Full Atlas",
    activeLabel: "Active Regional Hub",
    campaigns: "Campaigns",
    raised: "Verified Raised",
    auditBtn: "Inspect Audit",
    graphLink: "Explore Knowledge Graph (129 Nodes)",
    hubs: {
      dhaka: ["Dhaka HQ & National", "Mirpur Operations & Multi-District"],
      sirajganj: ["Sirajganj Hub", "Jamuna Riverine & Madrasa Network"],
      moulvibazar: ["Moulvibazar Hub", "Sylhet Division Shelter & WASH"],
      kushtia: ["Kushtia Hub", "Western Community Madrasas"],
      gopalganj: ["Gopalganj Outreach", "Southern Rural Household Aid"],
      solidarity: ["Humanitarian Solidarity", "Emergency Cross-Border Relief"],
    },
  },
  bn: {
    hud: "ত্রিমাত্রিক আঞ্চলিক কার্যক্রম",
    atlasBtn: "পূর্ণ অ্যাটলাস",
    activeLabel: "সক্রিয় আঞ্চলিক কেন্দ্র",
    campaigns: "ক্যাম্পেইন",
    raised: "যাচাইকৃত সংগৃহীত",
    auditBtn: "অডিট দেখুন",
    graphLink: "নলেজ গ্রাফ অন্বেষণ করুন (১২৯টি নোড)",
    hubs: {
      dhaka: ["ঢাকা সদর দপ্তর ও জাতীয়", "মিরপুর অপারেশনস ও আন্তঃজেলা"],
      sirajganj: ["সিরাজগঞ্জ কেন্দ্র", "যমুনা নদীবেষ্টিত ও মাদ্রাসা নেটওয়ার্ক"],
      moulvibazar: ["মৌলভীবাজার কেন্দ্র", "সিলেট বিভাগ বাসস্থান ও স্যানিটেশন"],
      kushtia: ["কুষ্টিয়া কেন্দ্র", "পশ্চিমাঞ্চলীয় কমিউনিটি মাদ্রাসা"],
      gopalganj: ["গোপালগঞ্জ কার্যক্রম", "দক্ষিণাঞ্চলীয় গ্রামীণ পরিবার সহায়তা"],
      solidarity: ["মানবিক সংহতি তহবিল", "জরুরি আন্তঃসীমান্ত ত্রাণ"],
    },
  },
  ar: {
    hud: "العمليات الإقليمية ثلاثية الأبعاد",
    atlasBtn: "الأطلس الكامل",
    activeLabel: "المركز الإقليمي النشط",
    campaigns: "الحملات",
    raised: "التبرعات الموثقة",
    auditBtn: "فحص التدقيق",
    graphLink: "استكشاف الرسم البياني المعرفي (129 عقدة)",
    hubs: {
      dhaka: ["مقر دكا والعمليات الوطنية", "مركز ميربور والتنسيق المركزي"],
      sirajganj: ["مركز سراج غانج", "حوض نهر جامونا والمدارس المجتمعية"],
      moulvibazar: ["مركز مولفيبازار", "المأوى والصرف الصحي في سيلهيت"],
      kushtia: ["مركز كوشتيا", "المدارس المجتمعية الغربية"],
      gopalganj: ["مكتب غوبالغانج", "رعاية الأسر الريفية الجنوبية"],
      solidarity: ["التضامن الإنساني", "الإغاثة الإنسانية العاجلة"],
    },
  },
  es: {
    hud: "Operaciones Regionales 3D",
    atlasBtn: "Atlas Completo",
    activeLabel: "Centro Regional Activo",
    campaigns: "Campañas",
    raised: "Recaudación Verificada",
    auditBtn: "Ver Auditoría",
    graphLink: "Explorar Grafo de Conocimiento (129 nodos)",
    hubs: {
      dhaka: ["Sede Daca y Nacional", "Operaciones Mirpur"],
      sirajganj: ["Centro Sirajganj", "Cuenca del Jamuna y Escuelas"],
      moulvibazar: ["Centro Moulvibazar", "Vivienda y Saneamiento Sylhet"],
      kushtia: ["Centro Kushtia", "Escuelas Comunitarias del Oeste"],
      gopalganj: ["Alcance Gopalganj", "Apoyo Familiar del Sur"],
      solidarity: ["Solidaridad Humanitaria", "Ayuda Transfronteriza"],
    },
  },
  fr: {
    hud: "Opérations Régionales 3D",
    atlasBtn: "Atlas Complet",
    activeLabel: "Pôle Régional Actif",
    campaigns: "Campagnes",
    raised: "Collecte Vérifiée",
    auditBtn: "Voir l'Audit",
    graphLink: "Explorer le Graphe de Connaissances (129 nœuds)",
    hubs: {
      dhaka: ["Siège Dhaka & National", "Opérations Mirpur"],
      sirajganj: ["Pôle Sirajganj", "Bassin de la Jamuna & Écoles"],
      moulvibazar: ["Pôle Moulvibazar", "Habitat & Assainissement Sylhet"],
      kushtia: ["Pôle Kushtia", "Écoles Communautaires de l'Ouest"],
      gopalganj: ["Antenne Gopalganj", "Aide Familiale du Sud"],
      solidarity: ["Solidarité Humanitaire", "Secours d'Urgence"],
    },
  },
  zh: {
    hud: "3D 区域行动分布",
    atlasBtn: "完整图谱",
    activeLabel: "当前区域中心",
    campaigns: "审计项目",
    raised: "核实筹款",
    auditBtn: "查看审计",
    graphLink: "探索知识图谱 (129 个节点)",
    hubs: {
      dhaka: ["达卡总部及全国协调", "米尔布尔运营中心"],
      sirajganj: ["锡拉杰甘杰中心", "贾木纳河流域与社区学校"],
      moulvibazar: ["莫尔维巴扎尔中心", "锡尔赫特住房与卫生设施"],
      kushtia: ["库什蒂亚中心", "西部社区学堂支持"],
      gopalganj: ["戈帕尔甘杰站点", "南部农村家庭援助"],
      solidarity: ["国际人道声援", "跨境紧急救援"],
    },
  },
  hi: {
    hud: "3D क्षेत्रीय संचालन",
    atlasBtn: "पूर्ण एटलस",
    activeLabel: "सक्रिय क्षेत्रीय केंद्र",
    campaigns: "अभियान",
    raised: "सत्यापित राशि",
    auditBtn: "ऑडिट देखें",
    graphLink: "नॉलेज ग्राफ़ देखें (129 नोड्स)",
    hubs: {
      dhaka: ["ढाका मुख्यालय एवं राष्ट्रीय", "मिरपुर संचालन केंद्र"],
      sirajganj: ["सिराजगंज केंद्र", "जमुना नदी क्षेत्र और मदरसा नेटवर्क"],
      moulvibazar: ["मौलवीबाज़ार केंद्र", "सिलहट आवास एवं स्वच्छता"],
      kushtia: ["कुश्तिया केंद्र", "पश्चिमी सामुदायिक मदरसे"],
      gopalganj: ["गोपालगंज केंद्र", "दक्षिणी ग्रामीण परिवार सहायता"],
      solidarity: ["मानवीय एकजुटता", "आपातकालीन राहत"],
    },
  },
  pt: {
    hud: "Operações Regionais 3D",
    atlasBtn: "Atlas Completo",
    activeLabel: "Polo Regional Ativo",
    campaigns: "Campanhas",
    raised: "Arrecadação Verificada",
    auditBtn: "Ver Auditoria",
    graphLink: "Explorar Grafo de Conhecimento (129 nós)",
    hubs: {
      dhaka: ["Sede Daca e Nacional", "Operações Mirpur"],
      sirajganj: ["Polo Sirajganj", "Bacia do Jamuna e Escolas"],
      moulvibazar: ["Polo Moulvibazar", "Habitação e Saneamento Sylhet"],
      kushtia: ["Polo Kushtia", "Escolas Comunitárias do Oeste"],
      gopalganj: ["Núcleo Gopalganj", "Apoio Familiar do Sul"],
      solidarity: ["Solidariedade Humanitária", "Auxílio Emergencial"],
    },
  },
};

const HUB_DEFINITIONS: Array<{
  key: string;
  label: string;
  regionSubtitle: string;
  x: number;
  z: number;
  colorHex: number;
}> = [
  { key: "dhaka", label: "Dhaka HQ & National", regionSubtitle: "Mirpur Operations & Multi-District", x: 0, z: 0.4, colorHex: 0x059669 },
  { key: "sirajganj", label: "Sirajganj Hub", regionSubtitle: "Jamuna Riverine & Madrasa Network", x: -3.6, z: -2.1, colorHex: 0x10b981 },
  { key: "moulvibazar", label: "Moulvibazar Hub", regionSubtitle: "Sylhet Division Shelter & Relief", x: 4.1, z: -1.8, colorHex: 0x0d9488 },
  { key: "kushtia", label: "Kushtia Hub", regionSubtitle: "Western Community Madrasas", x: -4.2, z: 1.9, colorHex: 0x2563eb },
  { key: "gopalganj", label: "Gopalganj Outreach", regionSubtitle: "Southern Rural Household Aid", x: -1.3, z: 3.4, colorHex: 0x6366f1 },
  { key: "solidarity", label: "Humanitarian Solidarity", regionSubtitle: "Emergency Cross-Border Relief", x: 3.6, z: 2.8, colorHex: 0xd97706 },
];

const GOLDEN_ANGLE = 2.399963229728653;

export default function BangladeshImpactDiorama3D({
  projects,
  locale = "en",
}: {
  projects: DioramaCampaignNode[];
  locale?: LocaleCode;
}) {
  const lt = LOCALIZED_HUB_TEXT[locale] || LOCALIZED_HUB_TEXT.en;
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const [webglReady, setWebglReady] = useState(true);
  const [selectedHubKey, setSelectedHubKey] = useState<string>("sirajganj");
  const [selectedProject, setSelectedProject] = useState<DioramaCampaignNode | null>(
    projects[0] || null
  );
  const [hoverInfo, setHoverInfo] = useState<{
    title: string;
    subtitle: string;
    x: number;
    y: number;
  } | null>(null);
  const resetCamRef = useRef<(() => void) | null>(null);

  // Group projects deterministically by immutable project ID + multilingual fallback
  const hubs: HubCluster[] = React.useMemo(() => {
    const map = new Map<string, HubCluster>();
    for (let i = 0; i < HUB_DEFINITIONS.length; i++) {
      const def = HUB_DEFINITIONS[i];
      const pair = lt.hubs[def.key] || [def.label, def.regionSubtitle];
      map.set(def.key, {
        ...def,
        label: pair[0],
        regionSubtitle: pair[1],
        projects: [],
        totalRaised: 0,
      });
    }
    for (let i = 0; i < projects.length; i++) {
      const p = projects[i];
      const key = classifyHubKey(p.id, p.geography);
      const hub = map.get(key) || map.get("dhaka")!;
      hub.projects.push(p);
      hub.totalRaised += Number(p.raised_bdt) || 0;
    }
    const list: HubCluster[] = [];
    map.forEach((v) => list.push(v));
    return list;
  }, [projects, lt]);

  const activeHub = hubs.find((h) => h.key === selectedHubKey) || hubs[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const initW = Math.max(1, container.clientWidth);
    const initH = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const isDark = theme === "dark";
    const bgHex = isDark ? 0x111317 : 0xeff2f6;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.032);

    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 120);
    camera.position.set(0, 8.8, 12.6);
    camera.lookAt(0, 0, 0);

    // Tactile Apple diorama lighting rig
    const hemiLight = new THREE.HemisphereLight(
      isDark ? 0x93c5fd : 0xffffff,
      isDark ? 0x090d16 : 0xdbe4f0,
      isDark ? 0.85 : 1.05
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, isDark ? 1.25 : 1.4);
    keyLight.position.set(12, 22, 14);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6ee7b7, 0.45);
    rimLight.position.set(-14, 10, -12);
    scene.add(rimLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Subtle reference coordinate ring
    const ringGeo = new THREE.RingGeometry(5.6, 5.66, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x27272a : 0xcbd5e1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const baseRing = new THREE.Mesh(ringGeo, ringMat);
    baseRing.position.y = -0.42;
    worldGroup.add(baseRing);

    // 1. GPU Instanced Hexagonal Hub Islands & Caps & Spires
    const hubCount = hubs.length;
    const baseGeo = new THREE.CylinderGeometry(1.05, 0.62, 0.76, 6);
    const capGeo = new THREE.CylinderGeometry(1.1, 1.05, 0.16, 6);
    const spireGeo = new THREE.ConeGeometry(0.28, 0.95, 5);
    const crystalGeo = new THREE.OctahedronGeometry(0.23, 0);

    const ceramicMat = new THREE.MeshStandardMaterial({
      flatShading: true,
      roughness: 0.68,
      metalness: 0.08,
    });
    const capMat = new THREE.MeshStandardMaterial({
      flatShading: true,
      roughness: 0.48,
      metalness: 0.12,
    });
    const crystalMat = new THREE.MeshStandardMaterial({
      flatShading: true,
      roughness: 0.35,
      metalness: 0.18,
    });

    const islandMesh = new THREE.InstancedMesh(baseGeo, ceramicMat, hubCount);
    const capMesh = new THREE.InstancedMesh(capGeo, capMat, hubCount);
    const spireMesh = new THREE.InstancedMesh(spireGeo, capMat, hubCount);

    const totalCrystals = Math.max(1, projects.length);
    const crystalMesh = new THREE.InstancedMesh(crystalGeo, crystalMat, totalCrystals);

    const islandToHubIdx = new Int32Array(hubCount);
    const crystalToProjIdx = new Int32Array(totalCrystals);
    const crystalBaseMatrices: THREE.Matrix4[] = [];

    const dummy = new THREE.Object3D();
    const tmpColor = new THREE.Color();

    let crystalCursor = 0;
    const arcSegments = 14;
    const bridgeCount = Math.max(1, hubCount - 1);
    const linePositions = new Float32Array(bridgeCount * arcSegments * 2 * 3);
    const lineColors = new Float32Array(bridgeCount * arcSegments * 2 * 3);
    let lineOffset = 0;

    const hqHub = hubs[0];

    for (let i = 0; i < hubCount; i++) {
      const hub = hubs[i];
      const scale = 0.85 + Math.log2(hub.projects.length + 1) * 0.24;

      dummy.position.set(hub.x, 0, hub.z);
      dummy.scale.set(scale, 1, scale);
      dummy.rotation.set(0, (i * Math.PI) / 6, 0);
      dummy.updateMatrix();
      islandMesh.setMatrixAt(i, dummy.matrix);
      islandMesh.setColorAt(i, tmpColor.setHex(isDark ? 0x27272a : 0xffffff));
      islandToHubIdx[i] = i;

      dummy.position.set(hub.x, 0.44, hub.z);
      dummy.scale.set(scale, 1, scale);
      dummy.updateMatrix();
      capMesh.setMatrixAt(i, dummy.matrix);
      capMesh.setColorAt(i, tmpColor.setHex(hub.colorHex));

      const spireHeight = 0.7 + Math.min(1.3, hub.totalRaised / 160000);
      dummy.position.set(hub.x, 0.52 + spireHeight * 0.42, hub.z);
      dummy.scale.set(0.9, spireHeight, 0.9);
      dummy.updateMatrix();
      spireMesh.setMatrixAt(i, dummy.matrix);
      spireMesh.setColorAt(i, tmpColor.setHex(hub.colorHex));

      // Parabolic spline bridge from Dhaka HQ to regional hub
      if (i > 0) {
        const p0x = hqHub.x;
        const p0y = 0.55;
        const p0z = hqHub.z;
        const p2x = hub.x;
        const p2y = 0.55;
        const p2z = hub.z;
        const midX = (p0x + p2x) * 0.5;
        const midZ = (p0z + p2z) * 0.5;
        const dist = Math.hypot(p2x - p0x, p2z - p0z);
        const apexY = 0.9 + dist * 0.24;

        const c = tmpColor.setHex(hub.colorHex);

        for (let s = 0; s < arcSegments; s++) {
          const t0 = s / arcSegments;
          const t1 = (s + 1) / arcSegments;
          const u0 = 1 - t0;
          const u1 = 1 - t1;

          const xA = u0 * u0 * p0x + 2 * u0 * t0 * midX + t0 * t0 * p2x;
          const yA = u0 * u0 * p0y + 2 * u0 * t0 * apexY + t0 * t0 * p2y;
          const zA = u0 * u0 * p0z + 2 * u0 * t0 * midZ + t0 * t0 * p2z;

          const xB = u1 * u1 * p0x + 2 * u1 * t1 * midX + t1 * t1 * p2x;
          const yB = u1 * u1 * p0y + 2 * u1 * t1 * apexY + t1 * t1 * p2y;
          const zB = u1 * u1 * p0z + 2 * u1 * t1 * midZ + t1 * t1 * p2z;

          linePositions[lineOffset] = xA;
          linePositions[lineOffset + 1] = yA;
          linePositions[lineOffset + 2] = zA;
          linePositions[lineOffset + 3] = xB;
          linePositions[lineOffset + 4] = yB;
          linePositions[lineOffset + 5] = zB;

          for (let k = 0; k < 2; k++) {
            lineColors[lineOffset + k * 3] = c.r;
            lineColors[lineOffset + k * 3 + 1] = c.g;
            lineColors[lineOffset + k * 3 + 2] = c.b;
          }
          lineOffset += 6;
        }
      }

      // Golden-Angle Phyllotaxis campaign crystals orbiting each hub
      for (let j = 0; j < hub.projects.length; j++) {
        const proj = hub.projects[j];
        const projGlobalIdx = projects.findIndex((item) => item.id === proj.id);
        const angle = j * GOLDEN_ANGLE;
        const orbitR = scale * 1.15 + 0.35 + Math.sqrt(j) * 0.28;
        const cx = hub.x + Math.cos(angle) * orbitR;
        const cz = hub.z + Math.sin(angle) * orbitR;
        const cy = 0.78 + (j % 4) * 0.16;

        const cScale = 0.78 + Math.min(0.65, (Number(proj.raised_bdt) || 10000) / 140000);
        dummy.position.set(cx, cy, cz);
        dummy.scale.set(cScale, cScale, cScale);
        dummy.rotation.set(0.2, angle, 0.15);
        dummy.updateMatrix();

        if (crystalCursor < totalCrystals) {
          crystalMesh.setMatrixAt(crystalCursor, dummy.matrix);
          crystalMesh.setColorAt(crystalCursor, tmpColor.setHex(hub.colorHex));
          crystalToProjIdx[crystalCursor] = projGlobalIdx >= 0 ? projGlobalIdx : 0;
          crystalBaseMatrices.push(dummy.matrix.clone());
          crystalCursor += 1;
        }
      }
    }

    islandMesh.instanceMatrix.needsUpdate = true;
    if (islandMesh.instanceColor) islandMesh.instanceColor.needsUpdate = true;
    capMesh.instanceMatrix.needsUpdate = true;
    if (capMesh.instanceColor) capMesh.instanceColor.needsUpdate = true;
    spireMesh.instanceMatrix.needsUpdate = true;
    if (spireMesh.instanceColor) spireMesh.instanceColor.needsUpdate = true;
    crystalMesh.count = crystalCursor;
    crystalMesh.instanceMatrix.needsUpdate = true;
    if (crystalMesh.instanceColor) crystalMesh.instanceColor.needsUpdate = true;

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.55 : 0.45,
    });
    const bridges = new THREE.LineSegments(lineGeo, lineMat);

    // Selection Halo Ring (reused single mesh — zero buffer re-uploads on hover)
    const haloGeo = new THREE.RingGeometry(0.38, 0.5, 24);
    haloGeo.rotateX(-Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      side: THREE.DoubleSide,
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.visible = false;

    worldGroup.add(islandMesh, capMesh, spireMesh, crystalMesh, bridges, haloRing);

    // Pointer orbit + raycasting state
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    let pointerMoved = false;
    let pointerScreenX = 0;
    let pointerScreenY = 0;

    let isDragging = false;
    let prevX = 0;
    let targetRotY = 0.28;
    let currentRotY = 0.28;
    let autoRotate = true;

    resetCamRef.current = () => {
      targetRotY = 0.28;
      autoRotate = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      autoRotate = false;
      prevX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer!.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerScreenX = e.clientX - rect.left;
      pointerScreenY = e.clientY - rect.top;
      pointerNdc.x = (pointerScreenX / rect.width) * 2 - 1;
      pointerNdc.y = -(pointerScreenY / rect.height) * 2 + 1;
      pointerMoved = true;

      if (isDragging) {
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        targetRotY += dx * 0.008;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = () => {
      raycaster.setFromCamera(pointerNdc, camera);
      const crystalHits = raycaster.intersectObject(crystalMesh, false);
      if (crystalHits.length > 0 && crystalHits[0].instanceId !== undefined) {
        const pIdx = crystalToProjIdx[crystalHits[0].instanceId];
        const proj = projects[pIdx];
        if (proj) {
          setSelectedProject(proj);
          setSelectedHubKey(classifyHubKey(proj.id, proj.geography));
          return;
        }
      }
      const islandHits = raycaster.intersectObject(capMesh, false);
      if (islandHits.length > 0 && islandHits[0].instanceId !== undefined) {
        const hIdx = islandToHubIdx[islandHits[0].instanceId];
        const hub = hubs[hIdx];
        if (hub) {
          setSelectedHubKey(hub.key);
          if (hub.projects[0]) setSelectedProject(hub.projects[0]);
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    domEl.addEventListener("click", onClick);
    domEl.addEventListener("pointerleave", () => setHoverInfo(null));

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    const tmpPos = new THREE.Vector3();
    const tmpMat = new THREE.Matrix4();

    const renderLoop = (now: number) => {
      animId = window.requestAnimationFrame(renderLoop);
      const motionPaused =
        prefersReduced || document.documentElement.dataset.reduceMotion === "true";

      if (autoRotate && !motionPaused) {
        targetRotY += 0.0016;
      }
      currentRotY += (targetRotY - currentRotY) * 0.08;
      worldGroup.rotation.y = currentRotY;

      // Gentle float on crystals without allocating per-frame objects
      if (!motionPaused) {
        const t = now * 0.0018;
        for (let i = 0; i < crystalCursor; i++) {
          tmpMat.copy(crystalBaseMatrices[i]);
          tmpPos.setFromMatrixPosition(tmpMat);
          tmpPos.y += Math.sin(t + i * 0.7) * 0.06;
          tmpMat.setPosition(tmpPos);
          crystalMesh.setMatrixAt(i, tmpMat);
        }
        crystalMesh.instanceMatrix.needsUpdate = true;
      }

      if (pointerMoved) {
        pointerMoved = false;
        raycaster.setFromCamera(pointerNdc, camera);
        const crystalHits = raycaster.intersectObject(crystalMesh, false);
        if (crystalHits.length > 0 && crystalHits[0].instanceId !== undefined) {
          const id = crystalHits[0].instanceId;
          const proj = projects[crystalToProjIdx[id]];
          crystalMesh.getMatrixAt(id, tmpMat);
          tmpPos.setFromMatrixPosition(tmpMat);
          haloRing.position.set(tmpPos.x, tmpPos.y - 0.18, tmpPos.z);
          haloRing.visible = true;
          if (proj) {
            setHoverInfo({
              title: `#${proj.project_number} • ${proj.name}`,
              subtitle: `৳${(Number(proj.raised_bdt) || 0).toLocaleString()} BDT • ${proj.geography}`,
              x: pointerScreenX,
              y: pointerScreenY,
            });
          }
        } else {
          const capHits = raycaster.intersectObject(capMesh, false);
          if (capHits.length > 0 && capHits[0].instanceId !== undefined) {
            const hub = hubs[islandToHubIdx[capHits[0].instanceId]];
            haloRing.position.set(hub.x, 0.54, hub.z);
            haloRing.visible = true;
            setHoverInfo({
              title: hub.label,
              subtitle: `${hub.projects.length} campaigns • ৳${hub.totalRaised.toLocaleString()} BDT`,
              x: pointerScreenX,
              y: pointerScreenY,
            });
          } else {
            haloRing.visible = false;
            setHoverInfo(null);
          }
        }
      }

      renderer!.render(scene, camera);
    };

    animId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("click", onClick);

      // Strict WebGL VRAM disposal
      baseGeo.dispose();
      capGeo.dispose();
      spireGeo.dispose();
      crystalGeo.dispose();
      lineGeo.dispose();
      haloGeo.dispose();
      ringGeo.dispose();
      ceramicMat.dispose();
      capMat.dispose();
      crystalMat.dispose();
      lineMat.dispose();
      haloMat.dispose();
      ringMat.dispose();
      renderer?.dispose();
    };
  }, [hubs, projects, theme]);

  return (
    <div className="surface-card rounded-3xl p-2 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2">
        {/* 3D Interactive Stage (inner radius = 24 - 8 = 16px -> rounded-2xl) */}
        <div className="lg:col-span-8 relative h-[420px] sm:h-[480px] rounded-2xl overflow-hidden bg-[var(--surface-subtle)] select-none">
          {webglReady ? (
            <div
              ref={mountRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
              role="img"
              aria-label="Interactive 3D map of We Do Charity regional hubs and 20 verified campaigns across Bangladesh"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <Compass className="h-8 w-8 text-[var(--accent-emerald)] mb-3" />
              <p className="title-3 text-[var(--ink-primary)]">
                Regional Operations Matrix
              </p>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1 max-w-md">
                Select any regional hub on the right to inspect verified campaign allocations across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka.
              </p>
            </div>
          )}

          {/* Top Floating Glass HUD Badge */}
          <div className="pointer-events-none absolute top-4 inset-x-4 flex items-center justify-between gap-2">
            <div className="glass-island pointer-events-auto rounded-full px-3.5 py-1.5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
              <span className="caption-3 text-[var(--ink-primary)] truncate">{lt.hud}</span>
            </div>

            <div className="flex items-center gap-2 pointer-events-auto shrink-0">
              <button
                type="button"
                onClick={() => resetCamRef.current?.()}
                className="glass-island rounded-full p-2 text-[var(--ink-primary)] hover:opacity-80 transition-opacity cursor-pointer"
                aria-label="Reset 3D camera orientation"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <Link
                href={localizeHref("/atlas", locale)}
                className="glass-island rounded-full px-3.5 py-1.5 caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] transition-colors flex items-center gap-1"
              >
                <span>{lt.atlasBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Bottom Hub Selector Pills */}
          <div className="absolute bottom-4 inset-x-4 flex flex-wrap gap-1.5 pointer-events-auto">
            {hubs.map((h) => {
              const active = h.key === selectedHubKey;
              return (
                <button
                  key={h.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedHubKey(h.key);
                    if (h.projects[0]) setSelectedProject(h.projects[0]);
                  }}
                  className={`px-3 py-1.5 rounded-full caption-3 transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-[var(--ink-primary)] text-[var(--surface-card)] shadow-sm"
                      : "glass-island text-[var(--ink-primary)] hover:opacity-90"
                  }`}
                >
                  {h.label} ({h.projects.length})
                </button>
              );
            })}
          </div>

          {/* 3D Pointer Hover Pill */}
          {hoverInfo && (
            <div
              style={{
                transform: `translate3d(${Math.min(hoverInfo.x + 14, 460)}px, ${Math.max(
                  hoverInfo.y - 44,
                  12
                )}px, 0)`,
              }}
              className="pointer-events-none absolute top-0 left-0 z-20 glass-island rounded-xl px-3 py-2 max-w-[260px]"
            >
              <p className="caption-3 text-[var(--ink-primary)] truncate">{hoverInfo.title}</p>
              <p className="caption-5 font-mono text-[var(--ink-secondary)] truncate">
                {hoverInfo.subtitle}
              </p>
            </div>
          )}
        </div>

        {/* Contextual Inspector Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-[var(--surface-canvas)] p-6 flex flex-col justify-between border border-[var(--border-subtle)]">
          <div className="space-y-5">
            <div>
              <span className="caption-3 uppercase tracking-wider text-[var(--ink-tertiary)]">
                {lt.activeLabel}
              </span>
              <h3 className="heading-5 mt-1 text-[var(--ink-primary)]">{activeHub.label}</h3>
              <p className="caption-2 text-[var(--ink-secondary)] mt-1">
                {activeHub.regionSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] p-3.5">
                <span className="caption-4 text-[var(--ink-tertiary)]">{lt.campaigns}</span>
                <p className="title-1 font-mono text-[var(--ink-primary)] mt-0.5" dir="ltr">
                  {activeHub.projects.length}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] p-3.5">
                <span className="caption-4 text-[var(--ink-tertiary)]">{lt.raised}</span>
                <p className="title-2 font-mono text-[var(--accent-emerald)] mt-0.5" dir="ltr">
                  ৳{activeHub.totalRaised.toLocaleString()}
                </p>
              </div>
            </div>

            {selectedProject && (
              <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="caption-3 font-mono text-[var(--ink-tertiary)]" dir="ltr">
                    #{selectedProject.project_number}
                  </span>
                  <span className="caption-4 px-2 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)]">
                    {selectedProject.status}
                  </span>
                </div>
                <h4 className="title-3 text-[var(--ink-primary)]">{selectedProject.name}</h4>
                <p className="caption-2 text-[var(--ink-secondary)]">
                  {selectedProject.geography} • {selectedProject.date_range}
                </p>
                <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <span className="caption-3 font-mono text-[var(--ink-primary)]" dir="ltr">
                    ৳{(Number(selectedProject.raised_bdt) || 0).toLocaleString()} BDT
                  </span>
                  <Link
                    href={localizeHref(`/projects/${selectedProject.id}`, locale)}
                    className="caption-3 text-[var(--accent-emerald)] hover:underline flex items-center gap-1 shrink-0"
                  >
                    <span>{lt.auditBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}

            <div className="space-y-1.5 max-h-[145px] overflow-y-auto pe-1">
              {activeHub.projects.map((p) => {
                const isSel = selectedProject?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    className={`w-full text-start px-3 py-2 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                      isSel
                        ? "bg-[var(--surface-card)] border border-[var(--border-strong)]"
                        : "hover:bg-[var(--surface-card)]/60"
                    }`}
                  >
                    <span className="caption-1 truncate pe-2 text-[var(--ink-primary)]">
                      #{p.project_number} {p.name}
                    </span>
                    <span className="caption-4 font-mono text-[var(--ink-secondary)] shrink-0" dir="ltr">
                      ৳{(Number(p.raised_bdt) || 0).toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <Link
              href={localizeHref("/atlas", locale)}
              className="caption-3 text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] flex items-center gap-1.5"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{lt.graphLink}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
