import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Search,
  Camera,
  Scale,
  Image as ImageIcon,
  Wand2,
  Store,
  Server,
  Cpu,
  Users,
  Megaphone,
  TrendingUp,
  Wrench,
  CheckCircle2,
  Play,
  Gift,
  Layers,
  Award,
  Laptop,
  ZoomIn
} from 'lucide-react';

// ============================================================================
// 1. ملف الإعدادات والمحتوى المركزي (قابلة للتعديل بسهولة دون المساس بالكود)
// ============================================================================
export const APP_DEMO_VIDEO_URL = `/images/vid.mp4`; // ضع الفيديو داخل public/images/vid.mp4

export const MEDIA_ASSETS = {
  // شاب وفتاة يحملان أكياس تسوق بإضاءة استوديو دافئة وأنيقة
  slide1Couple:
    "/images/p1.jpg",
  // نفس الفتاة في الشرائح 3، 4، 5، 8 (إطلالة أنيقة ومتناسقة بإضاءة دافئة)
  protagonistThinking:
    "/images/p3.jpg",
  protagonistWithPhone:
    "/images/p2.jpg",
  protagonistSmiling:
    "/images/g.avif",

  // منتجات الشريحة الثانية بتصوير تجاري احترافي
  products: [
    {
      id: "bag",
      label: "حقيبة",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=85",
    },
    {
      id: "satin-roses",
      label: "باقة ورود ساتان",
      image:
        "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=85",
    },
    {
      id: "3d-medallion",
      label: "ميدالية مطبوعة بطابعة 3D",
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85",
    },
    {
      id: "books-stories",
      label: "كتب وقصص",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=85",
    },
    {
      id: "ring-stand",
      label: "ستاند محابس",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85",
    },
    {
      id: "wool-tailoring",
      label: "منتجات حياكة صوف وخياطة ملابس",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=85",
    },
  ],
};

export const PRESENTATION_CONTENT = {
  loaderText: "جارٍ تجهيز تجربة التسوق...",
  slides: [
    {
      id: 1,
      title: "اتنور",
      tagline: "اسواق حلب أقرب مما تتخيل",
    },
    {
      id: 2,
      title: "كل ما تحتاجه في مكان واحد",
      lines: [
        "كل ما تريده في منصة واحدة",
        "ملابس، هدايا، قصص، أعمال يدوية، طباعة 3D، حياكة صوف وخياطة ملابس",
        "اسواق حلب أقرب مما تتخيل",
        "اكتشف منتجات مدينتك وادعم أصحاب الحرف اليدوية",
      ],
    },
    {
      id: 3,
      title: "المشاكل التي نسعى لحلها",
      subtitle: "ما هي المشاكل التي يعاني منها الأشخاص ونسعى لحلها",
      items: [
        "صعوبة البحث عن منتجات (هدايا، ألبسة،.. إلخ)",
        "صعوبة تجهيز وتصوير المنتجات باحترافية لعرضها بالمنصات",
        "صعوبة الشراء في ظل تفاوت الأسعار بين المتاجر وأصحاب الأعمال الحرة.",
      ],
    },
    {
      id: 4,
      title: "حلول ذكية لتجربة تسوق أفضل",
      items: [
        "توفير ميزة البحث عن طريق الصورة.",
        "مساعدة المتجر بانشاء صوره عبر أداة ذكية بما يوفر عى البائع وجود خبرة في مونتاج الصور لعرض منتجاته",
        "توفير سوق تنافسي يخدم المستهلك والبائع في المنصة",
      ],
    },
    {
      id: 5,
      title: "اكتشف تطبيق اتنور",
    },
    {
      id: 6,
      title: "باقات الاشتراك والأسعار",
      systemHeader: "الباقات المتاحة",
      plans: [
        {
          name: "الباقة المجانية",
          description: "باقة مجانية بالكامل لأصحاب المتاجر الصغيرة وأصحاب الأعمال الحرة الجدد",
          price: "0 $",
          period: "/ سنة واحدة",
          features: [
            "الحصول على مساحة لإضافة منتجات للمتجر تقدر ب 20 منتج.",
            "الحصول على توليد 10 صور تحسينية للمنتجات في الشهر.",
          ],
          featured: false,
        },
        {
          name: "باقة احترافية",
          description: "باقة مدفوعة احترافية لأصحاب المتاجر المتوسطة وأصحاب الأعمال الحرة المتمرسين.",
          price: "5 $",
          period: "/ شهر واحد",
          features: [
            "الحصول على مساحة لإضافة منتجات للمتجر تقدر ب 50 منتج.",
            "الحصول على توليد 50 صور تحسينية للمنتجات في الشهر.",
            "الحصول على ظهور أعلى في المنصة.",
          ],
          featured: true,
        },
      ],
    },
    {
      id: 7,
      title: "تكاليف إطلاق المشروع",
      headers: ["البند", "التكلفة السنوية"],
      rows: [
        { item: "الاستضافة", cost: "100$" },
        { item: "اشتراك AI", cost: "96$" },
        { item: "الإعلانات الممولة", cost: "لم يتم تحديد التكلفة", unpriced: true },
        { item: "حملات التسويق", cost: "150$" },
        { item: "تكلفة الصيانة والتشغيل", cost: "100$" },
      ],
      total: "المجموع للبنود التي تم تحديد تكلفتها: 446$",
    },
    {
      id: 8,
      title: "شكراً لحسن استماعكم",
      brand: "اتنور",
      tagline: "اسواق حلب أقرب مما تتخيل",
    },
  ],
};

// شعار اتنور (ETNWAR) المتجهي المطابق للهوية المرفقة
const EtnwarLogo = ({ className = "w-14 h-14", showText = false }) => (
  <div className="inline-flex flex-col items-center justify-center select-none">
    <svg
      viewBox="0 0 160 130"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="شعار اتنور ETNWAR"
    >
      <defs>
        <linearGradient id="etnwarGrad" x1="20" y1="115" x2="140" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2C1A24" />
          <stop offset="52%" stopColor="#6E494E" />
          <stop offset="100%" stopColor="#B88B83" />
        </linearGradient>
      </defs>
      {/* النجمة العلوية والذرة */}
      <path
        d="M80 8C81.8 15.5 84.5 18.2 92 20C84.5 21.8 81.8 24.5 80 32C78.2 24.5 75.5 21.8 68 20C75.5 18.2 78.2 15.5 80 8Z"
        fill="url(#etnwarGrad)"
      />
      <circle cx="99" cy="18" r="2.6" fill="url(#etnwarGrad)" />
      {/* ورقتا البرعم المتداخلتان */}
      <path
        d="M78 46C67 43 60 35 61 27C70 27 77 34 79 44"
        fill="url(#etnwarGrad)"
      />
      <path
        d="M82 46C93 43 100 35 99 27C90 27 83 34 81 44"
        fill="url(#etnwarGrad)"
      />
      {/* الحقيبة اليسرى المتشابكة */}
      <path
        d="M76 47L42 54L51 106C52 111 56 113 61 111L82 101C88 97 90 88 87 77L80 48"
        stroke="url(#etnwarGrad)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* مقبض الحقيبة اليسرى */}
      <path
        d="M50 52C48 41 53 35 60 36C66 37 68 42 68 48"
        stroke="url(#etnwarGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* الحقيبة اليمنى المتشابكة */}
      <path
        d="M84 47L118 54L109 106C108 111 104 113 99 111L78 101C72 97 70 88 73 77L80 48"
        stroke="url(#etnwarGrad)"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* مقبض الحقيبة اليمنى */}
      <path
        d="M110 52C112 41 107 35 100 36C94 37 92 42 92 48"
        stroke="url(#etnwarGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
    {showText && (
      <div className="flex flex-col items-center -mt-1">
        <span
          className="text-4xl md:text-5xl font-black tracking-tight"
          style={{
            background: "linear-gradient(90deg, #2C1A24 0%, #6E494E 55%, #A77A74 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          اتنور
        </span>
        <span
          dir="ltr"
          className="text-sm md:text-base font-extrabold tracking-[0.28em] text-[#3B2330] mt-0.5"
        >
          ETNWAR
        </span>
      </div>
    )}
  </div>
);

// ============================================================================
// 2. المشهد ثلاثي الأبعاد الخلفي (Three.js Studio Stage + Camera Choreography)
// ============================================================================
const ThreeStudioBackdrop = ({ currentSlide, mousePos }) => {
  const mountRef = useRef(null);
  const targetCameraRef = useRef({ x: 0, y: 0, z: 9, rotY: 0, rotX: 0 });
  const currentCameraRef = useRef({ x: 0, y: 0, z: 9, rotY: 0, rotX: 0 });

  // تحديث إحداثيات الكاميرا السينمائية لكل شريحة
  useEffect(() => {
    const cameraPresets = [
      { x: 0, y: 0.2, z: 9.2, rotY: 0, rotX: 0 },       // 1: الافتتاحية
      { x: -1.4, y: 0.4, z: 8.2, rotY: 0.14, rotX: -0.04 }, // 2: المنتجات
      { x: 1.3, y: -0.2, z: 8.6, rotY: -0.12, rotX: 0.03 }, // 3: المشاكل
      { x: -1.1, y: 0.3, z: 7.8, rotY: 0.1, rotX: -0.02 },  // 4: الحل
      { x: 0, y: 0, z: 6.4, rotY: 0, rotX: 0 },             // 5: عرض التطبيق (Zoom In)
      { x: 0, y: 0.5, z: 9.5, rotY: 0, rotX: -0.05 },       // 6: الباقات
      { x: 0.8, y: -0.3, z: 9.0, rotY: -0.08, rotX: 0.02 }, // 7: التكاليف
      { x: 0, y: 0.1, z: 8.5, rotY: 0, rotX: 0 },           // 8: الختام
    ];
    targetCameraRef.current = cameraPresets[currentSlide] || cameraPresets[0];
  }, [currentSlide]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // إضاءة استوديو ناعمة مستوحاة من الصورة المرجعية
    const ambientLight = new THREE.AmbientLight(0xfff5f3, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe8e4, 1.4);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6b8be, 0.9);
    rimLight.position.set(-6, 4, -4);
    scene.add(rimLight);

    // خامات باستيل وذهبي دافئ ناعم
    const blushMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf4c2c6,
      roughness: 0.35,
      metalness: 0.05,
      clearcoat: 0.4,
      transparent: true,
      opacity: 0.55,
    });

    const creamMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfff8f6,
      roughness: 0.25,
      metalness: 0.05,
      clearcoat: 0.5,
      transparent: true,
      opacity: 0.65,
    });

    const goldRingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd99b82,
      roughness: 0.28,
      metalness: 0.45,
      transparent: true,
      opacity: 0.42,
    });

    // عناصر هندسية ناعمة تسبح في عمق الاستوديو (بدون تشتيت بصري)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // حلقة استوديو كبيرة ناعمة في الخلفية
    const mainTorus = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.045, 32, 120),
      goldRingMaterial
    );
    mainTorus.position.set(-2.6, 0.3, -2.5);
    mainTorus.rotation.set(0.35, -0.25, 0);
    stageGroup.add(mainTorus);

    const secondaryTorus = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.035, 24, 96),
      blushMaterial
    );
    secondaryTorus.position.set(3.2, -1.1, -1.8);
    secondaryTorus.rotation.set(-0.4, 0.3, 0.2);
    stageGroup.add(secondaryTorus);

    // كرات لؤلؤية ناعمة للعمق البصري
    const spheres = [];
    const sphereConfigs = [
      { r: 0.42, pos: [-4.2, 2.1, -1.5], mat: creamMaterial, speed: 0.7 },
      { r: 0.28, pos: [4.3, 2.2, -2.2], mat: blushMaterial, speed: 0.9 },
      { r: 0.55, pos: [3.8, -2.1, -3.0], mat: creamMaterial, speed: 0.55 },
      { r: 0.22, pos: [-3.6, -1.9, -1.2], mat: goldRingMaterial, speed: 1.1 },
      { r: 0.18, pos: [0.4, 2.6, -2.8], mat: blushMaterial, speed: 0.8 },
    ];

    sphereConfigs.forEach((cfg) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(cfg.r, 32, 32),
        cfg.mat
      );
      mesh.position.set(...cfg.pos);
      stageGroup.add(mesh);
      spheres.push({ mesh, baseY: cfg.pos[1], speed: cfg.speed });
    });

    // جزيئات ضوئية دقيقة جداً (Warm Studio Dust)
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xd97b84,
      size: 0.055,
      transparent: true,
      opacity: 0.35,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    stageGroup.add(particles);

    let animFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // حركة طفو هادئة ومستمرة
      mainTorus.rotation.z = elapsed * 0.08;
      secondaryTorus.rotation.z = -elapsed * 0.1;

      spheres.forEach((item, idx) => {
        item.mesh.position.y =
          item.baseY + Math.sin(elapsed * item.speed + idx) * 0.18;
      });

      particles.rotation.y = elapsed * 0.02;

      // استيفاء ناعم لحركة الكاميرا (GSAP-like Damping) + Parallax الماوس
      const target = targetCameraRef.current;
      const curr = currentCameraRef.current;
      const lerpFactor = 0.055;

      const parallaxX = (mousePos.current?.x || 0) * 0.35;
      const parallaxY = (mousePos.current?.y || 0) * 0.25;

      curr.x += (target.x + parallaxX - curr.x) * lerpFactor;
      curr.y += (target.y + parallaxY - curr.y) * lerpFactor;
      curr.z += (target.z - curr.z) * lerpFactor;
      curr.rotY += (target.rotY - parallaxX * 0.08 - curr.rotY) * lerpFactor;
      curr.rotX += (target.rotX + parallaxY * 0.06 - curr.rotX) * lerpFactor;

      camera.position.set(curr.x, curr.y, curr.z);
      camera.rotation.set(curr.rotX, curr.rotY, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// 3. شاشة التحميل الافتتاحية السينمائية (تظهر مرة واحدة فقط لمدة 2.5 ثانية)
// ============================================================================
const CinematicIntroLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2400; // 2.4 ثانية
    const startTime = performance.now();

    const updateProgress = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        requestAnimationFrame(updateProgress);
      } else {
        setTimeout(onComplete, 250);
      }
    };

    const raf = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.div
      key="intro-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF0EE] via-[#F7E1DF] to-[#EED1CF] text-[#1E1C21]"
    >
      {/* هالة ضوئية خلف الشعار */}
      <div className="absolute w-[34rem] h-[34rem] rounded-full bg-white/50 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        {/* شعار اتنور الرسمي */}
        <div className="relative mb-6 flex items-center justify-center">
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="px-7 py-5 rounded-3xl bg-white/95 shadow-[0_20px_50px_rgba(110,73,78,0.2)] border border-[#F3D5D2] flex flex-col items-center justify-center"
          >
            <EtnwarLogo className="w-24 h-20" showText={true} />
          </motion.div>
        </div>

        {/* عبارة التحميل المحددة */}
        <p className="text-lg md:text-xl font-medium text-[#5A4F51] mb-8">
          {PRESENTATION_CONTENT.loaderText}
        </p>

        {/* شريط تقدم ناعم */}
        <div className="w-64 md:w-80 h-2 bg-white/80 rounded-full overflow-hidden shadow-inner border border-[#EAD0CE]">
          <motion.div
            className="h-full bg-gradient-to-l from-[#3B2330] via-[#8B5D61] to-[#C9646F] rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

// ============================================================================
// 4. مكونات الشرائح الثماني (تصميم متوازن وخالٍ تماماً من أي تداخل)
// ============================================================================

// الشريحة 1: الافتتاحية
const Slide1Hero = () => {
  const slide = PRESENTATION_CONTENT.slides[0];
  return (
    <div className="w-full h-full grid grid-cols-12 items-center px-12 lg:px-20 py-10 gap-8">
      {/* منطقة النصوص (اليمين في RTL - 6 أعمدة) */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 30 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-6 flex flex-col items-start justify-center space-y-6 pr-2"
      >
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/90 border border-[#EDD1CE] shadow-sm">
          <EtnwarLogo className="w-9 h-8" />
          <span dir="ltr" className="text-sm font-black text-[#3B2330] tracking-[0.22em]">
            ETNWAR
          </span>
        </div>

        <h1 className="text-6xl xl:text-7xl font-black text-[#2C1A24] leading-tight tracking-tight">
          {slide.title}
        </h1>

        <div className="w-24 h-1.5 rounded-full bg-gradient-to-l from-[#3B2330] to-[#B88B83]" />

        <p className="text-3xl xl:text-4xl font-bold text-[#4A3F42] leading-relaxed">
          {slide.tagline}
        </p>
      </motion.div>

      {/* منطقة الصورة التجارية (اليسار في RTL - 6 أعمدة منفصلة تماماً) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-6 h-full flex items-center justify-center"
      >
        <div className="relative w-full max-w-[33rem] aspect-[4/4.3] rounded-[2.5rem] bg-gradient-to-b from-white/90 to-[#F9E7E5] p-3.5 shadow-[0_30px_70px_rgba(168,104,110,0.2)] border border-white">
          <img
            src={MEDIA_ASSETS.slide1Couple}
            alt="شاب وفتاة يحملان أكياس تسوق - اتنور"
            className="w-full h-full object-cover object-top rounded-[2rem]"
          />
          {/* ظل استوديو ناعم أسفل الإطار */}
          <div className="absolute -bottom-5 left-10 right-10 h-6 bg-[#C9646F]/15 blur-xl rounded-full pointer-events-none" />
        </div>
      </motion.div>
    </div>
  );
};

// الشريحة 2: المنتجات
const Slide2Products = () => {
  const slide = PRESENTATION_CONTENT.slides[1];
  const products = MEDIA_ASSETS.products;

  // زوايا دخول المنتجات من أطراف الشاشة واستقرارها في شبكة دائرية/منظمة في الجانب الأيمن
  const entryOffsets = [
    { x: 120, y: -90 },
    { x: 0, y: -120 },
    { x: -120, y: -90 },
    { x: 120, y: 90 },
    { x: 0, y: 120 },
    { x: -120, y: 90 },
  ];

  return (
    <div className="w-full h-full grid grid-cols-12 items-center px-12 lg:px-16 py-10 gap-8">
      {/* الجانب الأيمن: المنتجات بتكوين دائري/منظم (6 أعمدة) */}
      <div className="col-span-6 h-full flex flex-col justify-center">
        <div className="grid grid-cols-3 gap-4">
          {products.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{
                opacity: 0,
                x: entryOffsets[idx].x,
                y: entryOffsets[idx].y,
                scale: 0.85,
              }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white/95 rounded-2xl p-2.5 shadow-[0_14px_32px_rgba(168,104,110,0.13)] border border-white flex flex-col items-center text-center"
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#FAF0EE] mb-2.5">
                <img
                  src={prod.image}
                  alt={prod.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-bold text-[#2B2628] leading-snug line-clamp-2 min-h-[2.4rem] flex items-center justify-center px-1">
                {prod.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* الجانب الأيسر: العنوان والنصوص الحرفية المطلوبة بمسافات واضحة (6 أعمدة) */}
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-6 flex flex-col items-start justify-center space-y-5 pr-4"
      >
        <h2 className="text-4xl xl:text-5xl font-black text-[#1E1C21] leading-tight">
          {slide.title}
        </h2>

        <div className="w-20 h-1.5 rounded-full bg-[#C9646F]" />

        <div className="w-full space-y-3.5 pt-1">
          {slide.lines.map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
              className={`px-5 py-3.5 rounded-2xl border ${
                idx === 2
                  ? "bg-[#C9646F] text-white border-[#C9646F] shadow-md font-extrabold text-xl"
                  : "bg-white/90 text-[#2B2628] border-[#F0D7D5] shadow-sm font-bold text-lg xl:text-xl"
              } leading-relaxed`}
            >
              {line}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// الشريحة 3: المشاكل
const Slide3Problems = () => {
  const slide = PRESENTATION_CONTENT.slides[2];
  const problemIcons = [Search, Camera, Scale];

  return (
    <div className="w-full h-full grid grid-cols-12 items-center px-12 lg:px-16 py-10 gap-8">
      {/* الجانب الأيمن: صورة الفتاة وهي تبحث بهاتفها بتعبير حيرة طبيعي (5 أعمدة) */}
      <motion.div
        initial={{ opacity: 0, x: 35, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-5 h-full flex items-center justify-center"
      >
        <div className="relative w-full max-w-[27rem] aspect-[3.7/4.4] rounded-[2.25rem] bg-white p-3 shadow-[0_25px_60px_rgba(168,104,110,0.18)] border border-white">
          <img
            src={MEDIA_ASSETS.protagonistThinking}
            alt="فتاة تبحث باستخدام هاتفها عن فستان"
            className="w-full h-full object-cover object-top rounded-[1.85rem]"
          />
        </div>
      </motion.div>

      {/* الجانب الأيسر: العنوان والنصوص الأصلية (7 أعمدة منفصلة) */}
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-7 flex flex-col items-start justify-center space-y-5 pr-2"
      >
        <h2 className="text-4xl xl:text-5xl font-black text-[#1E1C21] leading-tight">
          {slide.title}
        </h2>

        <p className="text-xl xl:text-2xl font-bold text-[#C9646F]">
          {slide.subtitle}
        </p>

        <div className="w-full space-y-4 pt-1">
          {slide.items.map((text, idx) => {
            const IconComponent = problemIcons[idx] || Search;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.12, duration: 0.5 }}
                className="flex items-center gap-4 bg-white/95 px-6 py-4 rounded-2xl border border-[#F0D6D4] shadow-[0_10px_28px_rgba(168,104,110,0.09)]"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#FCECEB] text-[#C9646F] flex items-center justify-center">
                  <IconComponent className="w-6 h-6" />
                </div>
                <p className="text-lg xl:text-xl font-bold text-[#262224] leading-relaxed">
                  {text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

// الشريحة 4: الحل
const Slide4Solutions = () => {
  const slide = PRESENTATION_CONTENT.slides[3];
  const solutionIcons = [ImageIcon, Wand2, Store];

  return (
    <div className="w-full h-full grid grid-cols-12 items-center px-12 lg:px-16 py-10 gap-8">
      {/* منطقة النصوص والحلول (7 أعمدة) */}
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-7 flex flex-col items-start justify-center space-y-6"
      >
        <h2 className="text-4xl xl:text-5xl font-black text-[#1E1C21] leading-tight">
          {slide.title}
        </h2>

        <div className="w-20 h-1.5 rounded-full bg-[#C9646F]" />

        <div className="w-full space-y-4">
          {slide.items.map((text, idx) => {
            const IconComponent = solutionIcons[idx] || Sparkles;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + idx * 0.12, duration: 0.5 }}
                className="flex items-center gap-4 bg-white/95 px-6 py-4 rounded-2xl border border-[#EED3D0] shadow-[0_12px_30px_rgba(168,104,110,0.1)]"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#C9646F] text-white flex items-center justify-center shadow-sm">
                  <IconComponent className="w-6 h-6" />
                </div>
                <p className="text-lg xl:text-xl font-bold text-[#262224] leading-relaxed">
                  {text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* الجانب الآخر: الفتاة نفسها مع واجهة تطبيق اتنور (5 أعمدة منفصلة) */}
      <motion.div
        initial={{ opacity: 0, x: -35, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-5 h-full flex items-center justify-center"
      >
        <div className="relative w-full max-w-[27rem] flex items-center justify-center">
          {/* صورة الفتاة */}
          <div className="w-[82%] aspect-[3.6/4.4] rounded-[2.25rem] bg-white p-3 shadow-[0_25px_60px_rgba(168,104,110,0.18)] border border-white mr-auto">
            <img
              src={MEDIA_ASSETS.protagonistWithPhone}
              alt="الفتاة تستخدم تطبيق اتنور"
              className="w-full h-full object-cover object-top rounded-[1.85rem]"
            />
          </div>

          {/* هاتف مجسم أنيق يعرض واجهة تطبيق اتنور دون تغطية وجه الفتاة */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-3 right-0 w-44 rounded-[1.75rem] bg-[#1E1C21] p-2 shadow-[0_20px_45px_rgba(30,28,33,0.32)] border-2 border-white"
          >
            <div className="w-full bg-[#FFF9F8] rounded-[1.35rem] p-3 flex flex-col items-center text-center space-y-2.5">
              <div className="w-10 h-1 rounded-full bg-[#E5D0CE]" />
              <div className="flex items-center gap-1.5 text-[#3B2330] font-black text-sm">
                <EtnwarLogo className="w-5 h-4" />
                <span>اتنور</span>
              </div>
              <div className="w-full h-20 rounded-xl overflow-hidden bg-[#F7E2E0]">
                <img
                  src={MEDIA_ASSETS.products[0].image}
                  alt="معاينة التطبيق"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full py-1.5 px-2 rounded-lg bg-[#FCECEB] text-[#C9646F] text-xs font-bold flex items-center justify-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>AI Studio</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

// الشريحة 5: عرض التطبيق (حركة Zoom In سينمائية للهاتف + مكان الفيديو المخصص)
// 1. تأكد من إضافة هذه المتغيرات والأيقونات في أعلى الملف إذا لم تكن موجودة
// تأكد من وجود هذه الاستيرادات في أعلى ملف App.jsx:
// import React, { useState, useRef, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Laptop, Minimize2, Play, ZoomIn } from 'lucide-react';

export function Slide5AppShowcase({ isActive }) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  // تشغيل الفيديو عند فتح الشريحة وإيقافه عند مغادرتها
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isActive) {
      setIsZoomed(false);
      video.pause();
      return;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.log("تعذر التشغيل التلقائي للفيديو:", error);
      });
    }
  }, [isActive]);

  const handleZoomToggle = () => {
    setIsZoomed((current) => !current);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 md:p-12 lg:p-16 z-10 overflow-hidden">
      {/* العناوين والترويسة */}
      <div className="text-right relative z-10">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-amber-600 font-bold tracking-wider text-xs md:text-sm bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 inline-block mb-3"
        >
          تجربة حية وتفاعلية
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, x: 30 }}
          animate={isActive ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-2xl md:text-4xl lg:text-5xl font-black text-[#4A1E1A] leading-tight flex items-center gap-3 justify-end"
        >
          <span>اكتشف تطبيق اتنور</span>
          <Laptop className="w-6 h-6 md:w-10 md:h-10 lg:w-12 lg:h-12 text-[#8A3A32]" />
        </motion.h2>
      </div>

      {/* المحتوى الرئيسي: شخصية بجانب لابتوب يعرض الفيديو */}
      <div className="flex-1 flex flex-col lg:flex-row-reverse items-center justify-center gap-6 lg:gap-12 max-h-[60vh] mt-4 relative">
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={isActive && !isZoomed
            ? { opacity: 1, x: 0, scale: 1 }
            : { opacity: 0, x: 100, scale: 0.9 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-1/3 max-w-[280px] hidden lg:flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-amber-200/40 to-rose-200/40 rounded-full blur-3xl opacity-75 group-hover:opacity-100 transition duration-1000" />
            <img
              src={MEDIA_ASSETS.protagonistWithPhone}
              alt="شخصية تتفاعل مع اللابتوب"
              className="w-full h-auto max-h-[45vh] object-contain relative drop-shadow-2xl rounded-2xl"
              onError={(e) => { e.currentTarget.style.opacity = 0; }}
            />
          </div>
        </motion.div>

        {/* إطار اللابتوب؛ يتحول إلى مشغل كبير يغطي مساحة الشريحة عند التكبير */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className={isZoomed
            ? "fixed inset-0 z-[100] w-screen h-screen bg-black p-0 flex items-center justify-center"
            : "relative z-20 w-full lg:w-2/3 max-w-[750px] aspect-[16/10] px-4 flex flex-col items-center justify-center"}
        >
          {!isZoomed && (
            <div className="absolute -inset-10 bg-gradient-to-tr from-rose-100/30 to-amber-100/20 rounded-xl blur-3xl -z-10 pointer-events-none" />
          )}

          <div className={isZoomed
            ? "relative w-full h-full"
            : "relative w-full aspect-[16/10] hover:scale-[1.01] transition-transform duration-500"}
          >
            {/* شاشة اللابتوب */}
            <div className={isZoomed
              ? "relative w-full h-full bg-black overflow-hidden rounded-none border-0 shadow-none"
              : "relative w-full h-[90%] bg-[#080708] rounded-t-2xl border-4 border-[#3a3538] shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden flex items-center justify-center"}
            >
              {!isZoomed && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#151515] rounded-full border border-gray-800 z-30" />
              )}

              <div className="relative w-full h-full bg-[#080708] flex items-center justify-center">
                {!videoError ? (
                  <video
                    ref={videoRef}
                    src={APP_DEMO_VIDEO_URL}
                    className="w-full h-full bg-black object-cover"
                    loop
                    muted
                    autoPlay
                    controls
                    playsInline
                    preload="auto"
                    onError={() => {
                      console.log("تعذر تحميل الفيديو، تحقق من مسار الملف");
                      setVideoError(true);
                    }}
                  />
                ) : (
                  <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#1d1a1c] to-[#120f11] flex flex-col items-center justify-center gap-4 text-center p-6 select-none">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400 border border-rose-500/20">
                      <Play className="w-6 h-6 md:w-8 md:h-8 fill-current" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-base md:text-lg mb-1">تعذر تحميل فيديو التطبيق</p>
                      <p className="text-gray-400 text-xs md:text-sm">تأكد من وجود الملف public/images/vid.mp4</p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none mix-blend-overlay z-10" />

                <button
                  type="button"
                  onClick={handleZoomToggle}
                  aria-label={isZoomed ? "إنهاء تكبير الفيديو" : "تكبير الفيديو"}
                  className={`absolute ${isZoomed ? "bottom-5 left-5 md:bottom-8 md:left-8" : "bottom-4 left-4"} z-30 p-2 md:p-2.5 rounded-xl bg-black/80 hover:bg-[#8A3A32] text-white backdrop-blur-md transition-all border border-white/10 hover:border-[#A64A3F] flex items-center gap-2 shadow-lg group cursor-pointer`}
                >
                  {isZoomed ? (
                    <>
                      <Minimize2 className="w-4 h-4 md:w-5 md:h-5" />
                      <span className="text-xs font-semibold">العودة إلى اللابتوب</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-semibold">تكبير الفيديو</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* قاعدة اللابتوب تظهر فقط قبل تكبير الفيديو */}
            {!isZoomed && (
              <div className="relative w-[106%] -left-[3%] h-[10%] bg-gradient-to-b from-[#2a2628] via-[#3a3538] to-[#1e1a1c] rounded-b-xl border-t border-[#4e484b] shadow-[0_15px_30px_rgba(0,0,0,0.5)] flex items-center justify-center">
                <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-1/4 h-[4px] bg-[#1a1718] rounded-b" />
                <div className="w-12 md:w-16 h-1 md:h-1.5 bg-[#151314] rounded-b-md" />
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 rounded-b-xl" />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* الملاحظات أسفل الشريحة */}
      <div className="text-right mt-2 md:mt-4 relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isActive && !isZoomed ? { opacity: 0.7 } : { opacity: 0 }}
          transition={{ delay: 0.4 }}
          className="text-[10px] md:text-xs lg:text-sm text-[#5C4D4A] font-medium max-w-xl ml-auto"
        >
          * اضغط على زر تكبير الفيديو لعرض تجربة التطبيق بحجم كبير، ثم اضغط «العودة إلى اللابتوب» للرجوع إلى العرض.
        </motion.p>
      </div>
    </div>
  );
}


// الشريحة 6: الباقات والخطط
const Slide6Pricing = () => {
  const slide = PRESENTATION_CONTENT.slides[5];

  return (
    <div className="w-full h-full flex flex-col justify-between px-12 lg:px-20 py-10">
      {/* رأس الشريحة */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center space-y-2"
      >
        <h2 className="text-4xl xl:text-5xl font-black text-[#1E1C21]">
          {slide.title}
        </h2>
        <div className="inline-block px-5 py-1.5 rounded-full bg-white/90 border border-[#ECD0CD] text-lg font-extrabold text-[#C9646F]">
          {slide.systemHeader}
        </div>
      </motion.div>

      {/* شبكة الباقتين بتباعد متوازن وفصل بصري تام بين الاسم والوصف والسعر والمزايا */}
      <div className="grid grid-cols-2 gap-10 max-w-5xl w-full mx-auto items-stretch my-auto py-3">
        {slide.plans.map((plan, idx) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + idx * 0.12, duration: 0.6 }}
            className={`rounded-[2rem] p-8 flex flex-col justify-between transition-transform ${
              plan.featured
                ? "bg-white border-2 border-[#C9646F] shadow-[0_25px_60px_rgba(201,100,111,0.22)]"
                : "bg-white/95 border border-[#EED3D0] shadow-[0_18px_45px_rgba(168,104,110,0.12)]"
            }`}
          >
            {/* القسم العلوي: اسم الباقة والوصف */}
            <div className="text-center pb-4 border-b border-[#F3DFDD] space-y-2">
              <h3 className="text-3xl font-black text-[#1E1C21] tracking-tight">
                {plan.name}
              </h3>
              <p className="text-sm xl:text-base font-bold text-[#6E6365] leading-relaxed">
                {plan.description}
              </p>
            </div>

            {/* القسم الأوسط: السعر والمدة منفصلان بوضوح */}
            <div className="py-4 border-b border-[#F3DFDD] flex items-baseline justify-center gap-2">
              <span className="text-4xl xl:text-5xl font-black text-[#C9646F]">
                {plan.price}
              </span>
              <span className="text-lg font-extrabold text-[#5E5557]">
                {plan.period}
              </span>
            </div>

            {/* القسم السفلي: المزايا */}
            <div className="pt-5 flex-1 flex flex-col justify-center space-y-3.5">
              {plan.features.map((feat, fIdx) => (
                <div
                  key={fIdx}
                  className="flex items-start gap-3 text-base xl:text-lg font-bold text-[#383234] leading-snug"
                >
                  <CheckCircle2 className="w-5 h-5 mt-1 shrink-0 text-[#C9646F]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// الشريحة 7: تكاليف إطلاق المشروع
const Slide7Costs = () => {
  const slide = PRESENTATION_CONTENT.slides[6];
  const rowIcons = [
    Server,
    Cpu,
    Megaphone,
    TrendingUp,
    Wrench,
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between px-12 lg:px-20 py-8">
      {/* العنوان الرئيسي */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-4xl xl:text-5xl font-black text-[#1E1C21]">
          {slide.title}
        </h2>
      </motion.div>

      {/* جدول التكاليف المنظم */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1 }}
        className="w-full max-w-4xl mx-auto bg-white/95 rounded-[2rem] shadow-[0_22px_55px_rgba(168,104,110,0.14)] border border-[#EED3D0] overflow-hidden"
      >
        {/* ترويسة الجدول */}
        <div className="grid grid-cols-12 bg-[#FCECEB] px-8 py-3.5 border-b border-[#EED3D0] text-lg font-black text-[#1E1C21]">
          <div className="col-span-7 text-right">{slide.headers[0]}</div>
          <div className="col-span-5 text-left">{slide.headers[1]}</div>
        </div>

        {/* صفوف البنود */}
        <div className="divide-y divide-[#F5E4E2]">
          {slide.rows.map((row, idx) => {
            const IconComponent = rowIcons[idx] || Layers;
            return (
              <motion.div
                key={row.item}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + idx * 0.05, duration: 0.4 }}
                className="grid grid-cols-12 items-center px-8 py-2.5 hover:bg-[#FFF9F8] transition-colors"
              >
                <div className="col-span-7 flex items-center gap-3.5 text-lg xl:text-xl font-bold text-[#262224]">
                  <div className="w-9 h-9 rounded-lg bg-[#FCECEB] text-[#C9646F] flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span>{row.item}</span>
                </div>

                <div className="col-span-5 text-left">
                  {row.unpriced ? (
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#F7ECEB] text-[#6D5D60] text-base font-bold">
                      {row.cost}
                    </span>
                  ) : (
                    <span
                      dir="ltr"
                      className="text-xl xl:text-2xl font-black text-[#1E1C21]"
                    >
                      {row.cost}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* صف المجموع المميز بوضوح تام */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="w-full max-w-4xl mx-auto rounded-2xl bg-[#C9646F] text-white px-8 py-4 shadow-[0_16px_38px_rgba(201,100,111,0.28)] flex items-center justify-center text-center"
      >
        <p className="text-2xl xl:text-3xl font-black tracking-wide">
          {slide.total}
        </p>
      </motion.div>
    </div>
  );
};

// الشريحة 8: الختام
const Slide8Closing = () => {
  const slide = PRESENTATION_CONTENT.slides[7];

  return (
    <div className="w-full h-full grid grid-cols-12 items-center px-12 lg:px-20 py-10 gap-8">
      {/* منطقة النصوص الختامية (6 أعمدة) */}
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-6 flex flex-col items-start justify-center space-y-6"
      >
        <h2 className="text-5xl xl:text-6xl font-black text-[#1E1C21] leading-tight">
          {slide.title}
        </h2>

        <div className="w-24 h-1.5 rounded-full bg-gradient-to-l from-[#3B2330] to-[#B88B83]" />

        <div className="pt-2 space-y-3">
          <div className="inline-flex items-center gap-4 px-6 py-3.5 rounded-2xl bg-white/95 border border-[#EED3D0] shadow-md">
            <EtnwarLogo className="w-12 h-10" />
            <div className="flex flex-col items-start">
              <span className="text-3xl font-black text-[#2C1A24] tracking-tight leading-none">
                {slide.brand}
              </span>
              <span
                dir="ltr"
                className="text-xs font-extrabold tracking-[0.25em] text-[#6E494E] mt-1"
              >
                ETNWAR
              </span>
            </div>
          </div>

          <p className="text-3xl xl:text-4xl font-bold text-[#4A3F42] pt-2">
            {slide.tagline}
          </p>
        </div>
      </motion.div>

      {/* صورة الفتاة نفسها مبتسمة وتحمل الهاتف في نهاية هادئة (6 أعمدة) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="col-span-6 h-full flex items-center justify-center"
      >
        <div className="relative w-full max-w-[31rem] aspect-[4/4.3] rounded-[2.5rem] bg-white p-3.5 shadow-[0_30px_70px_rgba(168,104,110,0.2)] border border-white">
          <img
            src={MEDIA_ASSETS.protagonistSmiling}
            alt="شكراً لحسن استماعكم - اتنور"
            className="w-full h-full object-cover object-top rounded-[2rem]"
          />
        </div>
      </motion.div>
    </div>
  );
};

// ============================================================================
// 5. المكون الرئيسي للتطبيق (إدارة العرض 16:9، الاختصارات، وأدوات التحكم)
// ============================================================================
export default function App() {
  const [hasLoadedIntro, setHasLoadedIntro] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExpandedViewport, setIsExpandedViewport] = useState(false);
  const [hudVisible, setHudVisible] = useState(true);

  const stageContainerRef = useRef(null);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const hideHudTimerRef = useRef(null);

  const totalSlides = PRESENTATION_CONTENT.slides.length;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const restartPresentation = useCallback(() => {
    // يعود إلى الشريحة الأولى مباشرة دون إعادة شاشة التحميل
    setCurrentSlide(0);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const nextState = !isExpandedViewport;
    setIsExpandedViewport(nextState);

    try {
      if (nextState && !document.fullscreenElement) {
        if (stageContainerRef.current?.requestFullscreen) {
          await stageContainerRef.current.requestFullscreen();
        } else if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (!nextState && document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (err) {
      // في حال حظر المتصفح لواجهة Fullscreen API داخل إطار المعاينة، يستمر وضع ملء الشاشة الممتد بسلاسة
    }
  }, [isExpandedViewport]);

  // مراقبة تغيرات وضع Fullscreen (بما في ذلك الضغط على Escape)
  useEffect(() => {
    const handleFsChange = () => {
      const fsActive = Boolean(document.fullscreenElement);
      setIsFullscreen(fsActive);
      if (!fsActive) {
        setIsExpandedViewport(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // اختصارات لوحة المفاتيح مع مراعاة RTL (السهم الأيسر = التالي، السهم الأيمن = السابق)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!hasLoadedIntro) return;

      if (e.key === "ArrowLeft" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "Escape" && isExpandedViewport && !document.fullscreenElement) {
        e.preventDefault();
        setIsExpandedViewport(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasLoadedIntro, goNext, goPrev, toggleFullscreen, isExpandedViewport]);

  // تتبع حركة الماوس للتحكم في Parallax وإظهار شريط الأدوات
  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mousePosRef.current = { x: normX, y: normY };

    setHudVisible(true);
    if (hideHudTimerRef.current) clearTimeout(hideHudTimerRef.current);
    hideHudTimerRef.current = setTimeout(() => {
      setHudVisible(false);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (hideHudTimerRef.current) clearTimeout(hideHudTimerRef.current);
    };
  }, []);

  const renderCurrentSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Hero key="slide-1" />;
      case 1:
        return <Slide2Products key="slide-2" />;
      case 2:
        return <Slide3Problems key="slide-3" />;
      case 3:
        return <Slide4Solutions key="slide-4" />;
      case 4:
        return <Slide5AppShowcase key="slide-5" isActive={currentSlide === 4} />;
      case 5:
        return <Slide6Pricing key="slide-6" />;
      case 6:
        return <Slide7Costs key="slide-7" />;
      case 7:
        return <Slide8Closing key="slide-8" />;
      default:
        return <Slide1Hero key="slide-1" />;
    }
  };

  return (
    <div
      ref={stageContainerRef}
      dir="rtl"
      onMouseMove={handleMouseMove}
      className={`${
        isExpandedViewport
          ? "fixed inset-0 z-50 w-screen h-screen"
          : "w-screen h-screen"
      } bg-[#161315] flex items-center justify-center overflow-hidden select-none`}
      style={{ fontFamily: "'Cairo', 'Tajawal', sans-serif" }}
    >
      {/* تحميل خطوط Cairo و Tajawal العربية */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Tajawal:wght@500;700;800&display=swap');
      `}</style>

      {/* مسرح العرض: يملأ الشاشة بالكامل عند تفعيل زر التكبير، أو يحافظ على نسبة 16:9 في الوضع العادي */}
      <div
        className={`relative overflow-hidden transition-all duration-300 ${
          isExpandedViewport
            ? "w-screen h-screen max-w-none max-h-none rounded-none"
            : "w-full h-full max-w-[177.78vh] max-h-[56.25vw] aspect-video shadow-[0_0_90px_rgba(0,0,0,0.65)]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 72% 45%, #FFF8F7 0%, #F8E3E1 48%, #ECCBC8 100%)",
        }}
      >
        {/* المشهد ثلاثي الأبعاد الخلفي */}
        <ThreeStudioBackdrop
          currentSlide={currentSlide}
          mousePos={mousePosRef}
        />

        {/* شاشة التحميل الافتتاحية (تظهر مرة واحدة فقط عند التشغيل) */}
        <AnimatePresence>
          {!hasLoadedIntro && (
            <CinematicIntroLoader
              onComplete={() => setHasLoadedIntro(true)}
            />
          )}
        </AnimatePresence>

        {/* محتوى الشريحة النشطة */}
        {hasLoadedIntro && (
          <main className="relative z-10 w-full h-full">
            <AnimatePresence mode="wait">
              {renderCurrentSlide()}
            </AnimatePresence>
          </main>
        )}

        {/* مؤشر التقدم العلوي الدقيق */}
        {hasLoadedIntro && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/40 z-30">
            <motion.div
              className="h-full bg-[#C9646F]"
              initial={false}
              animate={{
                width: `${((currentSlide + 1) / totalSlides) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
          </div>
        )}

        {/* شريط أدوات التحكم العائم (يختفي تلقائياً عند السكون ولا يغطي المحتوى) */}
        {hasLoadedIntro && (
          <motion.div
            initial={false}
            animate={{
              opacity: hudVisible ? 1 : 0,
              y: hudVisible ? 0 : 16,
            }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#EBD0CD] shadow-[0_12px_32px_rgba(30,28,33,0.14)]"
          >
            {/* زر الشريحة السابقة (في RTL السهم الأيمن للرجوع) */}
            <button
              onClick={goPrev}
              disabled={currentSlide === 0}
              title="الشريحة السابقة (السهم الأيمن)"
              className="p-2 rounded-full text-[#1E1C21] hover:bg-[#FCECEB] disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* نقاط التنقل السريع */}
            <div className="flex items-center gap-1.5 px-1">
              {PRESENTATION_CONTENT.slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`الانتقال إلى الشريحة ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === currentSlide
                      ? "w-6 bg-[#C9646F]"
                      : "w-2 bg-[#DFC3C0] hover:bg-[#C9646F]/60"
                  }`}
                />
              ))}
            </div>

            {/* زر الشريحة التالية (في RTL السهم الأيسر للتقدم) */}
            <button
              onClick={goNext}
              disabled={currentSlide === totalSlides - 1}
              title="الشريحة التالية (السهم الأيسر أو Space)"
              className="p-2 rounded-full text-[#1E1C21] hover:bg-[#FCECEB] disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-px h-5 bg-[#EAD0CE]" />

            {/* رقم الشريحة الحالية */}
            <span
              dir="ltr"
              className="text-xs font-extrabold text-[#5E5557] px-1 tabular-nums"
            >
              {currentSlide + 1} / {totalSlides}
            </span>

            <div className="w-px h-5 bg-[#EAD0CE]" />

            {/* زر إعادة العرض من البداية */}
            <button
              onClick={restartPresentation}
              title="إعادة العرض من البداية"
              className="p-2 rounded-full text-[#5E5557] hover:text-[#C9646F] hover:bg-[#FCECEB] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* زر ملء الشاشة */}
            <button
              onClick={toggleFullscreen}
              title={isExpandedViewport || isFullscreen ? "إنهاء ملء الشاشة (Esc)" : "ملء الشاشة بالكامل (F)"}
              className="p-2 rounded-full text-[#5E5557] hover:text-[#C9646F] hover:bg-[#FCECEB] transition-colors cursor-pointer"
            >
              {isExpandedViewport || isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}