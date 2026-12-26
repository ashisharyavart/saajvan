/**
 * Saajvan Design Studio — Portfolio Projects Registry & Helper Architecture
 * Automatically builds structured project objects from folder assets.
 */

(function () {
  // Raw project folder manifests
  const RAW_PROJECTS = [
    {
      folder: "cleo county -Noida",
      category: "Residential",
      location: "Noida, NCR",
      shortDesc: "Luxury contemporary residential design featuring bespoke millwork, curated lighting, and warm architectural textures.",
      narrative: "Conceived as a serene residential sanctuary, this Cleo County residence balances sculptural marble veining with fluted walnut panelling and layered indirect illumination—guiding movement effortlessly from an intimate foyer to sunlit living volumes.",
      quote: "True luxury lives in the quiet dialogue between natural stone, warm timber joinery, and unhurried afternoon light.",
      materials: [
        { label: "Italian Statuario", swatch: "#E5DFD5" },
        { label: "Fluted Walnut", swatch: "#6F4E37" },
        { label: "Brushed Brass", swatch: "#B4854F" }
      ],
      orientations: {"coverhall":"portrait","coverhall2":"landscape","coverhall3":"landscape","coverhall4":"portrait","coverhall5":"portrait","YKS--32":"landscape","YKS--34":"portrait","YKS--35":"portrait","YKS--36":"portrait","YKS--40":"portrait","YKS--41":"portrait","YKS--44":"portrait","YKS--52":"portrait","YKS--53":"landscape","YKS--54":"landscape","YKS--55":"portrait","YKS--57":"portrait","YKS--58":"portrait","YKS--61":"portrait","YKS--63":"portrait","YKS--64":"portrait","YKS--65":"portrait","YKS--66":"portrait","YKS--67":"portrait"},
      files: [
        "coverhall.jpg",
        "coverhall2.jpg",
        "coverhall3.jpg",
        "coverhall4.jpg",
        "coverhall5.jpg",
        "YKS--32.jpg",
        "YKS--34.jpg",
        "YKS--35.jpg",
        "YKS--36.jpg",
        "YKS--40.jpg",
        "YKS--41.jpg",
        "YKS--44.jpg",
        "YKS--52.jpg",
        "YKS--53.jpg",
        "YKS--54.jpg",
        "YKS--55.jpg",
        "YKS--57.jpg",
        "YKS--58.jpg",
        "YKS--61.jpg",
        "YKS--63.jpg",
        "YKS--64.jpg",
        "YKS--65.jpg",
        "YKS--66.jpg",
        "YKS--67.jpg"
      ]
    },
    {
      folder: "Deluxe Bedroom",
      category: "Residential",
      location: "Private Suite",
      shortDesc: "An intimate master suite blending custom upholstered wall elements, ambient perimeter illumination, and rich wood tones.",
      narrative: "Designed for stillness and tactile comfort, the Deluxe Bedroom pairs custom suede-upholstered headboard panelling with smoked teak millwork and soft 2700K perimeter cove lighting—turning architectural volume into an intimate private retreat.",
      quote: "Light grazes the smoked teak and soft bouclé, turning architectural volume into quiet sanctuary.",
      materials: [
        { label: "Smoked Teak", swatch: "#7A553A" },
        { label: "Bouclé & Suede", swatch: "#D8CEBE" },
        { label: "Warm Cove 2700K", swatch: "#C89B62" }
      ],
      orientations: {"coverbedroom":"landscape","coverbedroom2":"portrait","coverbedroom3":"portrait","YKS--11":"landscape","YKS--14":"landscape","YKS--17":"portrait","YKS--2":"portrait","YKS--20":"portrait","YKS--25":"portrait","YKS--26":"portrait","YKS--29":"portrait","YKS--4":"portrait","YKS--5":"portrait","YKS--6":"landscape","YKS--9":"portrait","YKS-":"portrait"},
      files: [
        "coverbedroom.jpg",
        "coverbedroom2.jpg",
        "coverbedroom3.jpg",
        "YKS--11.jpg",
        "YKS--14.jpg",
        "YKS--17.jpg",
        "YKS--2.jpg",
        "YKS--20.jpg",
        "YKS--25.jpg",
        "YKS--26.jpg",
        "YKS--29.jpg",
        "YKS--4.jpg",
        "YKS--5.jpg",
        "YKS--6.jpg",
        "YKS--9.jpg",
        "YKS-.jpg"
      ]
    },
    {
      folder: "Dwarka IDFL office",
      category: "Commercial",
      location: "Dwarka, New Delhi",
      shortDesc: "Modern corporate office space designed for agile collaboration, seamless client presentation, and high-performance workflow.",
      narrative: "An energetic yet composed corporate environment engineered for IDFL in Dwarka. Acoustic glass partitions, herringbone timber-toned flooring, and dedicated breakout lounges establish clarity across focused workspaces and client boardrooms.",
      quote: "Spatial clarity sharpens focus—where collaborative openness meets quiet executive poise.",
      materials: [
        { label: "Acoustic Glass", swatch: "#C9D0CE" },
        { label: "Herringbone Oak", swatch: "#9A7D60" },
        { label: "Matte Charcoal", swatch: "#2C2926" }
      ],
      orientations: {"20260611_232345":"landscape","20260611_233922":"landscape","cover":"landscape","cover2":"landscape"},
      files: [
        "cover.jpg",
        "cover2.jpg",
        "20260611_232345.jpg",
        "20260611_233922.jpg",
        "20260611_232248.mp4",
        "20260611_232308.mp4",
        "20260611_232350.mp4",
        "20260611_232408.mp4",
        "20260611_232600.mp4",
        "20260611_232629.mp4",
        "20260611_232744.mp4",
        "20260611_233116.mp4",
        "20260611_233144.mp4",
        "20260611_233201.mp4",
        "20260611_233222.mp4",
        "20260611_233420.mp4",
        "20260611_233450.mp4",
        "20260611_233702.mp4",
        "20260611_233720.mp4",
        "20260611_233813.mp4",
        "20260611_233839.mp4",
        "20260611_233928.mp4",
        "20260611_234337.mp4",
        "20260611_234416.mp4",
        "20260611_234438.mp4",
        "20260611_234505.mp4",
        "20260611_234554.mp4"
      ]
    },
    {
      folder: "Omaxe noida",
      category: "Commercial",
      location: "Noida, NCR",
      shortDesc: "Sophisticated interior architecture harmonizing sleek architectural forms, custom materials, and refined modern aesthetics.",
      narrative: "A refined commercial statement in Omaxe Noida where crisp architectural geometry, custom cabinetry, and warm metallic accents create an inviting, high-trust atmosphere for visitors and teams alike.",
      quote: "Proportion and restraint give commercial interiors the enduring presence of fine residential craft.",
      materials: [
        { label: "Veneered Timber", swatch: "#845E3E" },
        { label: "Travertine Stone", swatch: "#DDD3C2" },
        { label: "Patinated Bronze", swatch: "#8C5E36" }
      ],
      orientations: {"cover":"portrait","cover0":"portrait","cover11":"portrait","IMG-20220930-WA0000":"portrait","IMG-20220930-WA0001":"portrait","IMG-20220930-WA0003":"portrait","IMG-20220930-WA0005":"portrait","IMG-20220930-WA0007":"portrait","jeeKj3nsgIF_hVMlr3Ucv18zalD0-vEAFNfqrNNPQ8Q=_plaintext_638134479970797931":"portrait","JN8BoVpwE2XLuLCPomYh18sn1dbioCXC3SD83hT-Hnw=_plaintext_638134479970797931":"portrait","SHq1GxyXc1p70E_ynDLrFtf6loUayjNwk8ex3wAqHUo=_plaintext_638134479970797931":"portrait","VID-20220930-WA0009":"portrait"},
      files: [
        "cover.jpg",
        "cover0.jpg",
        "cover11.jpg",
        "IMG-20220930-WA0000.jpg",
        "IMG-20220930-WA0001.jpg",
        "IMG-20220930-WA0003.jpg",
        "IMG-20220930-WA0005.jpg",
        "IMG-20220930-WA0007.jpg",
        "jeeKj3nsgIF_hVMlr3Ucv18zalD0-vEAFNfqrNNPQ8Q=_plaintext_638134479970797931.jpg",
        "JN8BoVpwE2XLuLCPomYh18sn1dbioCXC3SD83hT-Hnw=_plaintext_638134479970797931.jpg",
        "SHq1GxyXc1p70E_ynDLrFtf6loUayjNwk8ex3wAqHUo=_plaintext_638134479970797931.jpg",
        "VID-20220930-WA0009.jpg",
        "BJ1yjmdeD95M-p1Wqad9ElXN0gGdvCTF9pvVrnTO4is=_plaintext_638134479938505480.mp4",
        "sV9RUXvEH4sxdQukMGkxeh9k0ANqq2r-r8ZoOqFoLAg=_plaintext_638134479830881965.mp4",
        "UILhX3NnlGM6zjKVc9q-7GXU0F8TFJZvfq4rwC7Cos0=_plaintext_638134479970787939.mp4",
        "wdAAqSqyARPNS0RM_ps1-Picdr9at8vXdWsNZbsB2_I=_plaintext_638134479970787939.mp4",
        "Y0aBU0qNuWXt1fakxOJI75j8lHTV107E7dYwc1-buJQ=_plaintext_638134479970787939.mp4"
      ]
    }
  ];

  // Helper functions
  function isVideo(filename) {
    return /\.(mp4|webm|mov|m4v)$/i.test(filename);
  }

  function isCover(filename) {
    return /^cover/i.test(filename);
  }

  // Convert folder name to clean readable title
  function formatFolderToTitle(folder) {
    if (!folder) return "";
    // Handle specific punctuation / separator formatting
    let clean = folder.replace(/\s*-\s*/g, " – ");
    return clean
      .split(" ")
      .map(word => {
        if (!word) return "";
        if (word === "–" || word === "-") return "–";
        // Preserve common uppercase acronyms like IDFL, NCR, 3D
        if (/^(IDFL|NCR|3D|UI|UX|HQ)$/i.test(word)) return word.toUpperCase();
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(" ");
  }

  // Convert folder name to slug
  function generateSlug(folder) {
    return folder
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // Normalize single project
  function buildProject(raw) {
    const folder = raw.folder;
    const name = raw.title || formatFolderToTitle(folder);
    const slug = raw.slug || generateSlug(folder);
    const category = raw.category || "Residential";
    const shortDesc = raw.shortDesc || "";
    const rawFiles = raw.files || [];

    // Filter unique valid assets
    const uniqueFiles = Array.from(
      new Set(
        rawFiles.filter(f =>
          /\.(jpg|jpeg|png|webp|avif|mp4|webm|mov|m4v)$/i.test(f)
        )
      )
    );

    // Filter covers vs other media
    const coverFiles = uniqueFiles.filter(f => isCover(f));
    const otherFiles = uniqueFiles.filter(f => !isCover(f));

    // Effective covers for 4s card slideshow
    const effectiveCovers =
      coverFiles.length > 0
        ? coverFiles
        : uniqueFiles.length > 0
        ? [uniqueFiles[0]]
        : [];

    // Complete media for detail page (covers first, then remaining assets)
    const allMediaFiles = [...coverFiles, ...otherFiles];

    const covers = effectiveCovers.map(filename => {
      const base = filename.replace(/\.(jpg|jpeg|png)$/i, "");
      const isImg = !isVideo(filename);
      return {
        filename,
        url: `assets/projects/${encodeURIComponent(folder)}/${encodeURIComponent(
          filename
        )}`,
        thumb480: isImg
          ? `assets/projects/${encodeURIComponent(folder)}/${encodeURIComponent(
              base + "-480w.webp"
            )}`
          : null,
        thumb960: isImg
          ? `assets/projects/${encodeURIComponent(folder)}/${encodeURIComponent(
              base + "-960w.webp"
            )}`
          : null,
        type: isVideo(filename) ? "video" : "image"
      };
    });

    const media = allMediaFiles.map(filename => {
      const base = filename.replace(/\.(jpg|jpeg|png|mp4|webm|mov|m4v)$/i, "");
      const isVid = isVideo(filename);
      const encodedFolder = encodeURIComponent(folder);
      const orientation = isVid
        ? "landscape"
        : (raw.orientations && raw.orientations[base]) || "portrait";
      return {
        filename,
        url: `assets/projects/${encodedFolder}/${encodeURIComponent(filename)}`,
        thumbUrl: `assets/projects/${encodedFolder}/${encodeURIComponent(base + "-thumb.webp")}`,
        viewerUrl: isVid
          ? `assets/projects/${encodedFolder}/${encodeURIComponent(filename)}`
          : `assets/projects/${encodedFolder}/${encodeURIComponent(base + "-viewer.webp")}`,
        type: isVid ? "video" : "image",
        orientation,
        isCover: isCover(filename)
      };
    });

    return {
      folder,
      name,
      title: name, // alias
      slug,
      id: slug,    // alias
      category,
      location: raw.location || "Delhi NCR",
      shortDesc,
      narrative: raw.narrative || shortDesc,
      quote: raw.quote || "",
      materials: raw.materials || [],
      covers,
      media
    };
  }

  const PROCESSED_PROJECTS = RAW_PROJECTS.map(buildProject);

  // Global registry and lookup utilities
  window.SAAJVAN_PROJECTS_DATA = PROCESSED_PROJECTS;

  window.getSaajvanProjects = function () {
    return PROCESSED_PROJECTS;
  };

  window.getSaajvanProjectBySlug = function (slugOrId) {
    if (!slugOrId) return null;
    const clean = String(slugOrId).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return (
      PROCESSED_PROJECTS.find(
        p => p.slug === clean || generateSlug(p.folder) === clean
      ) || null
    );
  };
})();
