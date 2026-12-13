"use strict";

const objects = {
  pillars: {
    name: "창조의 기둥",
    subtitle: "독수리성운 M16 · 뱀자리",
    photo: "pillars-visible.jpg",
    alt: "푸른 빛을 배경으로 솟아 있는 독수리성운의 어두운 가스와 먼지 기둥",
    photoPage: "https://esahubble.org/images/heic1501a/",
    credit: [
      ["NASA", "https://www.nasa.gov/"],
      ", ",
      ["ESA/Hubble", "https://esahubble.org/"],
      " and the Hubble Heritage Team",
    ],
    observation:
      "허블이 가시광으로 본 독수리성운입니다. 짙은 먼지가 뒤쪽 별빛을 가립니다.",
    guidePoint: 1,
    introTitle: "기둥의 끝은 왜 밝을까요?",
    intro:
      "성운은 우주에 떠 있는 가스와 먼지 구름입니다. 가장 높은 기둥의 금빛 테두리에서 시작해 별빛을 가리는 어두운 안쪽까지 내려가 보세요.",
    group: "성운",
    question: "사진에는 셋, 모형에는 왜 넷일까요?",
    finding:
      "연구진은 가스가 우리 쪽으로 다가오거나 멀어지는 속도를 재서 기둥의 앞뒤 위치를 추정했습니다. NASA의 입체 모형에서는 왼쪽 기둥 위아래의 두 구름이 따로 보입니다.",
    citation: "Mc Leod 외 · 2015",
    next: "bubble",
    compare: "가스와 먼지가 별바람에 밀려 둥글게 부푼 모습도 살펴보세요.",
    overview: "https://esahubble.org/news/heic1501/",
    paper: "https://arxiv.org/abs/1504.03323",
    further: [
      [
        "Hester 외 · 초기 허블 관측 (1996)",
        "https://authors.library.caltech.edu/records/4bhy2-nkt06",
      ],
      [
        "NASA · 기둥의 입체 구조 해설",
        "https://science.nasa.gov/asset/hubble/the-pillars-of-creation-a-3d-multiwavelength-exploration/",
      ],
    ],
    points: [
      {
        x: 0.398,
        y: 0.147,
        zoom: 2.7,
        title: "빛에 깎이는 가장자리",
        body: "가장 높은 기둥 끝에 가느다란 금빛 선이 보입니다. 주변의 젊고 뜨거운 별들이 내보내는 자외선이 표면의 가스를 빛나게 하고 서서히 깎아 냅니다.",
        url: "https://esahubble.org/news/heic1501/",
        source: "ESA/Hubble · 기둥과 주변 별빛",
      },
      {
        x: 0.5,
        y: 0.62,
        zoom: 2.5,
        title: "빛을 가리는 먼지",
        body: "짙은 갈색 부분과 바로 옆의 푸른 하늘을 비교해 보세요. 먼지가 뒤에서 오는 가시광선을 가려서, 물질이 빽빽한 곳일수록 어둡게 보입니다.",
        url: "https://esahubble.org/images/heic1501a/",
        source: "ESA/Hubble · 가시광 사진 설명",
      },
      {
        x: 0.36,
        y: 0.45,
        zoom: 1.55,
        title: "겹쳐 보이는 기둥",
        body: "왼쪽 기둥 중간에 밝은 경계가 한 번 더 나타납니다. 위쪽과 아래쪽은 서로 다른 거리에 놓인 구름으로 해석됩니다. 입체 모형을 옆으로 돌려 간격을 확인해 보세요.",
        url: "https://arxiv.org/abs/1504.03323",
        source: "Mc Leod 외 · 연구 논문",
      },
    ],
    film: {
      title: "별하늘에서 창조의 기둥까지",
      src: "pillars-film.mp4",
      poster: "pillars-film-poster.jpg",
      page: "https://esahubble.org/videos/heic1501f/",
      seconds: 56,
      description:
        "넓은 별하늘에서 독수리성운을 거쳐 허블이 가시광으로 촬영한 창조의 기둥까지 다가갑니다. 지상 망원경과 허블의 관측 사진을 이어 만든 영상입니다.",
      extra: [
        "지상 관측 이미지 · ESO",
        "https://www.eso.org/public/images/eso0926a/",
      ],
      pointChapters: [44, 44, 44],
      chapters: [
        [13, "은하수의 짙은 먼지 띠"],
        [28, "붉게 빛나는 독수리성운"],
        [44, "별빛 속에 드러난 세 기둥"],
      ],
    },
  },
  bubble: {
    name: "거품성운",
    subtitle: "NGC 7635 · 카시오페이아자리",
    photo: "media/nebula/photo.jpg",
    alt: "푸르고 둥근 기체 껍질 안에서 밝은 별이 빛나고 주변을 황금빛 가스와 먼지가 감싸는 성운",
    photoPage: "https://esahubble.org/images/heic1608a/",
    credit: ["NASA, ESA, Hubble Heritage Team"],
    observation:
      "허블이 산소·수소·황 가스에서 나오는 빛을 각각 관측해 색으로 합친 사진입니다.",
    guidePoint: 1,
    introTitle: "거품을 만든 별은 어디 있을까요?",
    intro:
      "별에서 쏟아져 나온 입자들이 주변 가스를 밀어내며 거품을 키웁니다. 둥근 윤곽의 한가운데와 왼쪽의 밝은 별을 번갈아 보세요.",
    group: "성운",
    question: "둥근 테두리는 하나의 막일까요?",
    finding:
      "가스의 속도를 나눠 살펴보니 여러 겹의 껍질이 드러났습니다. 연구진은 서로 다른 껍질이 우리 시선에서 겹쳐 둥근 거품처럼 보일 수 있다고 설명합니다.",
    citation: "Toalá 외 · 2020",
    next: "m74",
    compare: "나선팔 위에 흩어진 분홍빛 가스 구름을 찾아보세요.",
    overview: "https://esahubble.org/news/heic1608/",
    paper: "https://arxiv.org/abs/2003.06371",
    points: [
      {
        x: 0.433,
        y: 0.498,
        zoom: 2.8,
        title: "중심에서 비껴난 별",
        body: "왼쪽으로 비껴난 밝은 별이 SAO 20575입니다. 이 별에서 불어오는 강한 별바람이 가스를 밀어냅니다. 별에서 거품의 왼쪽과 오른쪽 끝까지 거리를 눈으로 비교해 보세요.",
        url: "https://esahubble.org/news/heic1608/",
        source: "ESA/Hubble · 거품 속의 별",
      },
      {
        x: 0.28,
        y: 0.65,
        zoom: 2.5,
        title: "푸른 가스 껍질",
        body: "둥근 가장자리에는 별바람에 밀려난 가스가 모여 있습니다. 밝은 테두리를 따라가면 흐릿한 쪽에서도 거품의 윤곽을 찾을 수 있습니다.",
        url: "https://esahubble.org/news/heic1608/",
        source: "ESA/Hubble · 성운의 구조",
      },
    ],
    film: {
      title: "거품성운의 가장자리를 따라",
      src: "media/nebula/film.mp4",
      poster: "media/nebula/poster.jpg",
      seconds: 50,
      page: "https://esahubble.org/videos/heic1608c/",
      credit: ["ESA/Hubble"],
      originalMusic: "Johan B. Monell",
      description:
        "허블이 촬영한 거품성운의 표면을 따라갑니다. 얇은 막처럼 보이는 가스 껍질과 별 가까이의 조밀한 가스 덩어리를 큰 화면에서 살펴보세요.",
      pointChapters: [39, 11],
      chapters: [
        [11, "거품의 희미한 오른쪽 가장자리"],
        [25, "금빛으로 빛나는 가스 덩어리"],
        [39, "중심을 비껴난 밝은 별"],
      ],
    },
  },
  m74: {
    name: "유령은하 M74",
    subtitle: "NGC 628 · 물고기자리",
    photo: "media/galaxy/photo.jpg",
    alt: "노란 중심에서 푸른 나선팔이 감겨 나오고 팔을 따라 분홍색 가스 구름이 흩어져 있는 은하",
    photoPage: "https://esahubble.org/images/heic0719a/",
    credit: [
      ["NASA", "https://www.nasa.gov/"],
      ", ",
      ["ESA", "https://www.esa.int/"],
      ", and The Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration",
    ],
    observation:
      "허블의 가시광·적외선과 수소 방출선 관측을 합쳤습니다. 일부 영역에는 지상 망원경 자료도 쓰였습니다.",
    guidePoint: 2,
    introTitle: "나선팔에 흩어진 분홍빛은 뭘까요?",
    intro:
      "수많은 별과 가스, 먼지가 중력으로 묶여 은하를 이룹니다. 지구에서 거의 정면으로 보이는 유령은하의 밝은 중심부터 푸른 나선팔 끝까지 따라가 보세요.",
    group: "은하",
    question: "별이 태어난 자리에는 무엇이 남을까요?",
    finding:
      "연구진은 별이 태어나는 분자 구름 738개와 젊은 별 주변의 빛나는 수소 영역 1,502개를 비교했습니다. 두 단계가 겹친 사례는 74개로, 별과 그 별을 만든 구름이 함께 보이는 시기는 짧다고 해석했습니다.",
    citation: "Kreckel 외 · 2018",
    next: "westerlund2",
    compare:
      "우리 은하 안에서 젊은 별들이 얼마나 가까이 모여 있는지 살펴보세요.",
    overview: "https://esahubble.org/news/heic0719/",
    paper: "https://arxiv.org/abs/1807.11506",
    points: [
      {
        x: 0.32,
        y: 0.67,
        zoom: 2.3,
        title: "팔을 휘감는 먼지 띠",
        body: "은하 중심 아래로 어두운 띠가 굽어 있습니다. 밝은 별빛을 가리는 먼지 띠를 따라가면 나선팔의 곡선이 드러납니다.",
        url: "https://esahubble.org/news/heic0719/",
        source: "ESA/Hubble · M74 해설",
      },
      {
        x: 0.705,
        y: 0.41,
        zoom: 3.2,
        title: "나선팔의 분홍빛 가스",
        body: "뜨겁고 젊은 별이 주변의 수소 가스를 이온화해 빛나게 합니다. 사진에서는 나선팔을 따라 흩어진 분홍빛으로 보입니다.",
        url: "https://esahubble.org/images/heic0719a/",
        source: "ESA/Hubble · 별 형성 영역",
      },
    ],
    film: {
      title: "M74의 나선팔을 따라",
      src: "media/galaxy/film.mp4",
      poster: "media/galaxy/poster.jpg",
      seconds: 30,
      page: "https://esahubble.org/videos/heic0719d/",
      credit: [
        ["ESA", "https://www.esa.int/"],
        "/",
        ["Hubble", "https://esahubble.org/"],
        " (M. Kornmesser & L. L. Christensen)",
      ],
      description:
        "M74의 관측 사진 위를 천천히 이동하는 영상입니다. 푸른 나선팔과 분홍색 가스 구름이 밝은 은하 중심에서 얼마나 멀리까지 이어지는지 살펴보세요.",
      pointChapters: [15, 23],
      chapters: [
        [7, "밝은 중심을 휘감는 나선팔"],
        [15, "별빛을 가로지르는 먼지 띠"],
        [23, "가까이 다가간 분홍빛 가스 구름"],
      ],
    },
  },
  westerlund2: {
    name: "웨스터룬드 2",
    subtitle: "Gum 29 · 용골자리",
    photo: "media/cluster/photo.jpg",
    alt: "푸른빛과 붉은빛 가스 구름 사이에 젊고 밝은 별들이 한데 모인 웨스터룬드 2 성단",
    photoPage: "https://esahubble.org/images/heic1509a/",
    credit: [
      "NASA, ESA, the Hubble Heritage Team (STScI/AURA), A. Nota (ESA/STScI), and the Westerlund 2 Science Team",
    ],
    observers: [
      "원 관측팀 · Antonella Nota (ESA/STScI), Elena Sabbi (STScI), Eva Grebel and Peter Zeidler (Astronomisches Rechen-Institut Heidelberg), Monica Tosi (INAF, Osservatorio Astronomico di Bologna), Alceste Bonanos (National Observatory of Athens, Astronomical Institute), Carol Christian (STScI/AURA) and Selma de Mink (University of Amsterdam).",
      "후속 관측팀 · Zoltan Levay (STScI), Max Mutchler, Jennifer Mack, Lisa Frattare, Shelly Meyett, Mario Livio, Carol Christian (STScI/AURA), and Keith Noll (NASA/GSFC).",
    ],
    observation:
      "성단 중심은 가시광과 근적외선을 합쳐 먼지 속 별까지 보여줍니다. 주변 구름은 가시광으로 본 모습입니다.",
    guidePoint: 1,
    introTitle: "별이 가장 빽빽한 곳은 어디일까요?",
    intro:
      "웨스터룬드 2는 약 3천 개의 젊은 별이 모인 산개성단입니다. 푸른 구름에서 오른쪽으로 시선을 옮기면 별과 별 사이의 틈이 점점 좁아집니다.",
    group: "성단",
    question: "별들이 모인 중심이 두 곳이라면?",
    finding:
      "허블이 관측한 별의 분포를 지도로 그리자 별이 특히 빽빽한 곳이 두 군데 나타났습니다. 연구진은 두 무리 모두 나이가 약 50만~200만 년으로 비슷하다고 추정했습니다.",
    citation: "Zeidler 외 · 2015",
    next: "pillars",
    compare: "다른 별 탄생 지역에서도 별빛을 향해 솟은 먼지 기둥을 찾아보세요.",
    overview: "https://esahubble.org/news/heic1509/",
    paper: "https://arxiv.org/abs/1506.08887",
    points: [
      {
        x: 0.58,
        y: 0.43,
        zoom: 2.7,
        title: "별들이 모인 중심",
        body: "구름 사이에 어린 별들이 빼곡합니다. 허블은 먼지를 더 잘 통과하는 근적외선으로도 이곳을 관측했습니다. 가시광 사진에 가려진 별까지 함께 보이는 이유입니다.",
        url: "https://esahubble.org/images/heic1509c/",
        source: "ESA/Hubble · 성단 중심 확대 사진",
      },
      {
        x: 0.45,
        y: 0.65,
        zoom: 2.8,
        title: "성단을 향한 먼지 기둥",
        body: "밝은 가스 구름 앞에 짙은 기둥이 솟아 있습니다. 기둥 끝에서 시선을 더 옮기면 젊은 별들이 모여 있는 방향을 찾을 수 있습니다.",
        url: "https://esahubble.org/news/heic1509/",
        source: "ESA/Hubble · 성단과 먼지 기둥",
      },
    ],
    film: {
      title: "웨스터룬드 2의 별들 사이로",
      src: "media/cluster/film.mp4",
      poster: "media/cluster/poster.jpg",
      seconds: 56,
      page: "https://esahubble.org/videos/heic1509d/",
      originalMusic: "Johan Back Monell",
      description:
        "허블의 관측 사진을 따라 시야가 움직입니다. 별들이 모인 밝은 영역과 그 주위를 둘러싼 가스·먼지 구름의 무늬를 가까이서 볼 수 있습니다.",
      pointChapters: [28, 44],
      chapters: [
        [13, "푸른 구름 너머의 별빛"],
        [28, "밝은 별들이 모인 성단과 먼지 기둥"],
        [44, "붉은 가스 속 어두운 기둥"],
      ],
    },
  },
};

const requestedObject = new URLSearchParams(window.location.search).get(
  "target",
);
const currentKey = Object.hasOwn(objects, requestedObject)
  ? requestedObject
  : "pillars";
const currentObject = objects[currentKey];
function objectPage(page, key = currentKey) {
  return key === "pillars" ? page : page + "?target=" + encodeURIComponent(key);
}
function externalLink(label, url) {
  const a = document.createElement("a");
  a.textContent = label;
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
function writeCredit(element, parts) {
  element.replaceChildren(
    ...parts.map((part) =>
      Array.isArray(part) ? externalLink(...part) : part,
    ),
  );
}

// Rows follow the four objects in the preview sheet. Column zero is the photo.
function previewTile(key, column) {
  const row = ["pillars", "bubble", "m74", "westerlund2"].indexOf(key);
  const preview = document.createElement("span");
  preview.className = "preview-tile";
  preview.setAttribute("aria-hidden", "true");
  preview.style.backgroundPosition =
    (column * 100) / 3 + "% " + (row * 100) / 3 + "%";
  return preview;
}

function clockLabel(seconds) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}

const icons = {
  play: '<path d="M6 4.1a1 1 0 0 1 1.5-.86l13 7.9a1 1 0 0 1 0 1.72l-13 7.9a1 1 0 0 1-1.5-.86Z" fill="currentColor" stroke="none"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:
    '<path d="m3 3 18 18M10.5 5.1 12 5c6.5 0 10 7 10 7s-.8 1.6-2.6 3.4M6.1 6.9A19 19 0 0 0 2 12s3.5 7 10 7c1.6 0 3.2-.4 4.6-1.2M10 10a3 3 0 0 0 4 4"/>',
  link: '<path d="m10 13a4.5 4.5 0 0 0 6.8.6l3.1-3.1a4.5 4.5 0 0 0-6.4-6.4l-1.8 1.8M14 11a4.5 4.5 0 0 0-6.8-.6l-3.1 3.1a4.5 4.5 0 0 0 6.4 6.4l1.8-1.8"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="m10 5-7 7 7 7M3 12h18"/>',
  fit: '<path d="M4 9a8.5 8.5 0 1 1 .6 7.4M4 4v5h5"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3.5 7.25 12 12l8.5-4.75M12 12v10"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  photo:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 5-5 4 4 4-5 5 5"/><circle cx="9" cy="8.5" r="1"/>',
  book: '<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
};
function icon(name) {
  return (
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
    icons[name] +
    "</svg>"
  );
}

function showHeader(page) {
  const header = document.querySelector(".gallery-bar");
  header.innerHTML =
    '<a class="brand" href="index.html"><svg viewBox="0 0 42 42" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" transform="rotate(-34 21 21)"><circle cx="21" cy="21" r="13"/><ellipse cx="21" cy="21" rx="22" ry="5.3"/></g><path d="M32 1c.6 4.2 1.5 5.1 5.7 5.7-4.2.6-5.1 1.5-5.7 5.7-.6-4.2-1.5-5.1-5.7-5.7C30.5 6.1 31.4 5.2 32 1Z" fill="currentColor"/></svg>집구석 천체망원경</a>' +
    '<nav class="object-nav" aria-label="천체 선택"></nav>' +
    '<div class="header-actions"><button id="open-guide" aria-haspopup="dialog">' +
    icon("book") +
    "천체 가이드</button>" +
    '<button id="copy-link" title="현재 화면 링크 복사" aria-label="현재 화면 링크 복사">' +
    icon("link") +
    '<span>링크 복사</span></button></div><div class="toast" role="status"></div>';
  setupGuide(header.querySelector("#open-guide"));
  const nav = header.querySelector("nav");
  for (const [key, object] of Object.entries(objects)) {
    const link = document.createElement("a");
    link.textContent = object.name;
    link.href = objectPage(page, key);
    link.title = object.group + " · " + object.name;
    if (key === currentKey) link.setAttribute("aria-current", "page");
    nav.append(link);
  }
  const copy = header.querySelector("#copy-link");
  copy.hidden = location.protocol === "file:";
  const toast = header.querySelector(".toast");
  let timer;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      toast.textContent = "링크를 복사했습니다";
      clearTimeout(timer);
      timer = setTimeout(() => {
        toast.textContent = "";
      }, 2200);
    } catch {
      window.prompt("이 주소를 복사해 공유하세요.", location.href);
    }
  });
  for (const slot of document.querySelectorAll("[data-icon]")) {
    slot.outerHTML = icon(slot.dataset.icon);
  }
}

const groupGuides = {
  성운: {
    title: "별빛이 깎은 기둥과 별바람이 부풀린 거품",
    intro:
      "성운은 별 사이에 놓인 가스와 먼지 구름입니다. 창조의 기둥에서는 빛나는 가장자리를, 거품성운에서는 별을 둘러싼 둥근 껍질을 따라 보세요.",
  },
  은하: {
    title: "나선팔을 따라 별이 태어나는 곳으로",
    intro:
      "은하에는 별과 가스, 먼지가 중력으로 모여 있습니다. 거의 정면으로 보이는 M74에서는 어두운 먼지 띠 곁에 젊은 별들이 밝힌 분홍빛 수소 구름이 흩어져 있습니다.",
  },
  성단: {
    title: "먼지 사이로 드러나는 어린 별들의 무리",
    intro:
      "웨스터룬드 2는 우리 은하 안에 있는 젊은 성단입니다. 별이 빽빽한 중심에서 바깥쪽 구름으로 시선을 옮기며 별 사이의 간격을 비교해 보세요.",
  },
};
function guideObject(key, object) {
  const card = document.createElement("article");
  card.className = "guide-object";
  const point = object.guidePoint;
  const photo = document.createElement("a");
  photo.className = "guide-photo";
  photo.href = objectPage("index.html", key) + "#point-" + point;
  const subject = document.createElement("span");
  subject.className = "guide-subject";
  const name = document.createElement("strong");
  name.textContent = object.name;
  const question = document.createElement("span");
  question.textContent = object.introTitle;
  subject.append(name, question);
  photo.append(previewTile(key, 0), subject);
  photo.insertAdjacentHTML("beforeend", icon("right"));
  const film = document.createElement("a");
  film.className = "guide-film";
  film.href = objectPage("film.html", key);
  film.innerHTML =
    icon("play") + "영상 보기 · " + clockLabel(object.film.seconds);
  film.setAttribute("aria-label", object.name + " " + film.textContent);
  const credit = document.createElement("p");
  credit.className = "guide-credit credit";
  writeCredit(credit, object.credit);
  credit.append(" · ", externalLink("사진 원본", object.photoPage));
  card.append(photo, film, credit);
  return card;
}

function setupGuide(open) {
  const guide = document.createElement("dialog");
  guide.className = "guide-dialog";
  guide.setAttribute("aria-labelledby", "guide-title");
  guide.innerHTML =
    '<header class="guide-heading"><h2 id="guide-title">천체 가이드</h2><button aria-label="가이드 닫기" autofocus>' +
    icon("close") +
    '</button></header><fieldset class="group-picker"><legend class="visually-hidden">천체 종류</legend></fieldset><section class="guide-panel"></section>';
  const picker = guide.querySelector("fieldset");
  const panel = guide.querySelector(".guide-panel");
  const license = document.createElement("p");
  license.className = "guide-license";
  license.append(
    "미리보기는 원본 사진의 일부입니다. ",
    externalLink("CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
  );
  guide.append(license);
  function showGroup(group) {
    const { title, intro } = groupGuides[group];
    const heading = document.createElement("h3");
    heading.textContent = title;
    const summary = document.createElement("p");
    summary.textContent = intro;
    const cards = document.createElement("div");
    cards.className = "guide-objects";
    for (const [key, object] of Object.entries(objects)) {
      if (object.group === group) cards.append(guideObject(key, object));
    }
    panel.replaceChildren(heading, summary, cards);
  }
  for (const group of Object.keys(groupGuides)) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "guide-group";
    radio.value = group;
    radio.checked = currentObject.group === group;
    radio.addEventListener("change", () => showGroup(group));
    label.append(radio, group);
    picker.append(label);
  }
  document.body.append(guide);
  open.addEventListener("click", () => {
    showGroup(picker.querySelector(":checked").value);
    guide.showModal();
    guide.scrollTop = 0;
  });
  guide.querySelector("button").addEventListener("click", () => guide.close());
  guide.addEventListener("close", () => open.focus({ preventScroll: true }));
  guide.addEventListener("click", (event) => {
    if (event.target !== guide) return;
    const rect = guide.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      guide.close();
  });
}

function showNext(page) {
  const target = objects[currentObject.next];
  const link = document.querySelector(".next-object");
  link.href = objectPage(page, currentObject.next);
  link.querySelector("strong").textContent = target.name;
  link.querySelector("small").textContent =
    page === "film.html"
      ? "다음 영상 · " + clockLabel(target.film.seconds)
      : "다음 천체 · " + target.group;
}
