"use strict";

/* =========================================================
   1. 데이터 — 나중에 데이터베이스로 옮길 부분
   ========================================================= */

// 쇼핑몰 기본 설정
const SHOP = { name: "이내이내", homeTitle: "이내이내 | 감성 소품 쇼핑몰", signupPoint: 3000, slideSeconds: 6 };

// 상품 분류
const CATEGORIES = [
  { name: "책상 위", text: "쓰고, 붙이고, 가지런히", image: "./img/product-05.jpg" },
  { name: "방 안", text: "불빛과 향, 작은 풍경", image: "./img/product-09.jpg" },
  { name: "식탁 위", text: "매일 손이 가는 그릇", image: "./img/product-17.jpg" },
  { name: "외출할 때", text: "가방에 넣어 다니는 것", image: "./img/product-31.jpg" }
];

// 회원 등급 (minSpent: 지금까지 결제한 금액 기준, rate: 적립률 %)
const GRADES = [
  { id: 1, name: "노을", minSpent: 0, rate: 1 },
  { id: 2, name: "이내", minSpent: 100000, rate: 3 },
  { id: 3, name: "초저녁", minSpent: 300000, rate: 5 },
  { id: 4, name: "깊은 밤", minSpent: 600000, rate: 7 }
];

// 상품 (pick: 첫 화면에 보일 상품, memo: 사장 메모)
const PRODUCTS = [
  { id: 1, name: "무지 마스킹테이프 3색", category: "책상 위", price: 4800, stock: 60, pick: false, image: "./img/product-01.jpg", desc: "블루, 아이보리, 로즈 세 가지 색을 한 묶음으로 담았어요.", memo: "무늬가 없어서 어디에 붙여도 조용해요." },
  { id: 2, name: "유리 문진", category: "책상 위", price: 18000, stock: 12, pick: false, image: "./img/product-02.jpg", desc: "종이가 넘어가지 않게 눌러주는 둥근 유리 문진이에요.", memo: "오후 햇빛이 들면 책상에 물그림자가 생겨요." },
  { id: 3, name: "겹겹 메모지", category: "책상 위", price: 6500, stock: 45, pick: false, image: "./img/product-03.jpg", desc: "세 가지 색 종이를 층층이 쌓은 정사각 메모지예요.", memo: "쓰는 만큼 색이 바뀌는 게 좋아서 골랐어요." },
  { id: 4, name: "패브릭 무지 노트", category: "책상 위", price: 9800, stock: 40, pick: true, image: "./img/product-04.jpg", desc: "천으로 감싼 표지에 줄 없는 속지를 넣은 노트예요. 한 권씩 판매해요.", memo: "손때가 묻을수록 예뻐지는 쪽이에요." },
  { id: 5, name: "도자기 연필꽂이", category: "책상 위", price: 14000, stock: 25, pick: false, image: "./img/product-05.jpg", desc: "무광 아이보리 도자기 연필꽂이예요. 연필은 포함되지 않아요.", memo: "칫솔꽂이로 하나 더 샀습니다." },
  { id: 6, name: "황동 볼펜 세트", category: "책상 위", price: 26000, stock: 15, pick: false, image: "./img/product-06.jpg", desc: "황동과 먹색 볼펜 두 자루에 나무 받침을 더했어요.", memo: "묵직해서 글씨가 천천히 써져요." },
  { id: 7, name: "여백 탁상 달력", category: "책상 위", price: 12000, stock: 30, pick: false, image: "./img/product-07.jpg", desc: "날짜만 단정하게 넣은 스프링 탁상 달력이에요.", memo: "빈 곳이 많아야 약속을 적고 싶어지더라고요." },
  { id: 8, name: "둥근 탁상시계", category: "책상 위", price: 32000, stock: 18, pick: true, image: "./img/product-08.jpg", desc: "나무 받침 위에 올린 둥근 시계예요. 숫자 대신 눈금만 넣었어요.", memo: "휴대폰 대신 시계를 보면 딴짓이 줄어요." },

  { id: 9, name: "반달 무드등", category: "방 안", price: 58000, stock: 10, pick: true, image: "./img/product-09.jpg", desc: "뽀얀 유리 갓과 황동색 기둥으로 만든 작은 무드등이에요.", memo: "큰 불을 끄고 이것만 켜 두는 시간이 제일 좋아요." },
  { id: 10, name: "원목 스탠드 거울", category: "방 안", price: 29000, stock: 14, pick: false, image: "./img/product-10.jpg", desc: "얇은 나무 테를 두른 둥근 탁상 거울이에요.", memo: "창가에 두면 방이 조금 넓어 보여요." },
  { id: 11, name: "기둥 캔들 3종", category: "방 안", price: 21000, stock: 22, pick: false, image: "./img/product-11.jpg", desc: "높이가 다른 캔들 세 개를 한 세트로 묶었어요. 받침은 포함되지 않아요.", memo: "안 켜고 세워만 둬도 충분해요." },
  { id: 12, name: "도넛 화병", category: "방 안", price: 34000, stock: 9, pick: true, image: "./img/product-12.jpg", desc: "가운데가 뚫린 둥근 도자기 화병이에요. 꽃가지는 포함되지 않아요.", memo: "가지 하나만 꽂아도 그림이 됩니다." },
  { id: 13, name: "인센스 접시", category: "방 안", price: 16000, stock: 28, pick: false, image: "./img/product-13.jpg", desc: "재가 넓게 떨어지도록 만든 납작한 인센스 홀더예요.", memo: "연기가 올라가는 걸 멍하니 보려고 샀어요." },
  { id: 14, name: "토분 화분", category: "방 안", price: 19000, stock: 16, pick: false, image: "./img/product-14.jpg", desc: "연한 분홍빛 토분과 물받침 세트예요. 식물은 포함되지 않아요.", memo: "초록이 제일 예뻐 보이는 색을 오래 찾았어요." },
  { id: 15, name: "리넨 무지 쿠션", category: "방 안", price: 27000, stock: 20, pick: false, image: "./img/product-15.jpg", desc: "도톰한 솜을 채운 옅은 블루 쿠션이에요.", memo: "의자에도 침대에도 어울려서 두 개 두었어요." },
  { id: 16, name: "해 질 녘 액자", category: "방 안", price: 24000, stock: 0, pick: false, image: "./img/product-16.jpg", desc: "이내가 내려앉은 바다를 단순한 색면으로 그린 나무 액자예요.", memo: "가게 이름을 그림으로 그리면 이럴 것 같아요." },

  { id: 17, name: "무광 머그컵", category: "식탁 위", price: 15000, stock: 35, pick: true, image: "./img/product-17.jpg", desc: "이내 블루 색의 무광 도자기 머그컵이에요.", memo: "커피를 담았을 때 색이 제일 예뻐요." },
  { id: 18, name: "림 접시 3장 세트", category: "식탁 위", price: 38000, stock: 11, pick: false, image: "./img/product-18.jpg", desc: "크기와 색이 다른 접시 세 장을 겹쳐 쓰는 세트예요.", memo: "반찬이 하나여도 차려 먹은 기분이 나요." },
  { id: 19, name: "골지 유리컵 2개 세트", category: "식탁 위", price: 17000, stock: 24, pick: false, image: "./img/product-19.jpg", desc: "세로 골이 들어간 투명 컵과 블루 컵 한 세트예요.", memo: "물만 따라도 시원해 보여요." },
  { id: 20, name: "손잡이 원목 도마", category: "식탁 위", price: 28000, stock: 13, pick: false, image: "./img/product-20.jpg", desc: "걸어서 말릴 수 있게 구멍을 낸 나무 도마예요. 작은 볼은 포함되지 않아요.", memo: "도마라기보다 빵 접시로 씁니다." },
  { id: 21, name: "타원 수저받침 2개 세트", category: "식탁 위", price: 9000, stock: 40, pick: false, image: "./img/product-21.jpg", desc: "블루와 아이보리 수저받침 한 쌍이에요. 숟가락은 포함되지 않아요.", memo: "혼자 먹을 때 더 챙겨 놓게 돼요." },
  { id: 22, name: "나무 손잡이 티포트", category: "식탁 위", price: 42000, stock: 8, pick: true, image: "./img/product-22.jpg", desc: "둥근 몸통에 나무 손잡이를 단 아이보리 티포트예요.", memo: "차보다 이 모양을 보려고 물을 끓여요." },
  { id: 23, name: "포개는 볼 3개 세트", category: "식탁 위", price: 31000, stock: 17, pick: false, image: "./img/product-23.jpg", desc: "큰 볼 두 개와 작은 볼 하나를 포개어 보관하는 세트예요.", memo: "좁은 찬장에 고마운 그릇이에요." },
  { id: 24, name: "나무 뚜껑 양념통 2개 세트", category: "식탁 위", price: 18500, stock: 26, pick: false, image: "./img/product-24.jpg", desc: "소금과 후추를 나눠 담는 도자기 양념통이에요.", memo: "식탁에 꺼내 두어도 지저분해 보이지 않아요." },

  { id: 25, name: "가죽 키링", category: "외출할 때", price: 13000, stock: 33, pick: false, image: "./img/product-25.jpg", desc: "흰 실로 바느질한 브라운 가죽에 황동색 고리를 달았어요.", memo: "열쇠가 없어도 가방에 달고 다녀요." },
  { id: 26, name: "누빔 파우치", category: "외출할 때", price: 22000, stock: 21, pick: true, image: "./img/product-26.jpg", desc: "폭신하게 누빈 블루 지퍼 파우치예요.", memo: "충전기랑 립밤이 드디어 한곳에 모였어요." },
  { id: 27, name: "무광 그립톡", category: "외출할 때", price: 11000, stock: 38, pick: false, image: "./img/product-27.jpg", desc: "무늬 없는 아이보리 그립톡이에요. 휴대폰은 포함되지 않아요.", memo: "케이스를 가리지 않는 색으로 골랐어요." },
  { id: 28, name: "메탈 헤어핀 4종", category: "외출할 때", price: 12500, stock: 27, pick: false, image: "./img/product-28.jpg", desc: "골드, 실버, 짧은 골드, 진주 헤어핀을 한 장에 담았어요.", memo: "앞머리 기르는 중이라 매일 씁니다." },
  { id: 29, name: "새틴 머리끈 2개 세트", category: "외출할 때", price: 8000, stock: 50, pick: false, image: "./img/product-29.jpg", desc: "로즈와 네이비 새틴 머리끈 한 쌍이에요.", memo: "손목에 차고 있어도 팔찌 같아요." },
  { id: 30, name: "접이식 손거울", category: "외출할 때", price: 14500, stock: 19, pick: false, image: "./img/product-30.jpg", desc: "양쪽에 거울이 있는 황동색 접이식 손거울이에요.", memo: "세워 둘 수 있는지가 저한테는 중요했어요." },
  { id: 31, name: "무지 에코백", category: "외출할 때", price: 25000, stock: 23, pick: true, image: "./img/product-31.jpg", desc: "작은 네이비 라벨만 달아 둔 아이보리 에코백이에요.", memo: "노트북도 들어가고 옷도 안 가려요." },
  { id: 32, name: "가죽 카드지갑", category: "외출할 때", price: 33000, stock: 15, pick: false, image: "./img/product-32.jpg", desc: "앞면에 칸을 두 개 나눈 얇은 가죽 카드지갑이에요.", memo: "지갑을 줄였더니 가방도 작아졌어요." }
];

/* =========================================================
   2. 저장소 — 지금은 브라우저에 저장, 나중에 데이터베이스로 교체
      members · orders · points · carts · stock · session
   ========================================================= */
const memoryStore = {};
const db = {
  get(table, empty) {
    try {
      const saved = localStorage.getItem("inaeinae." + table);
      return saved === null ? empty : JSON.parse(saved);
    } catch (e) {
      return table in memoryStore ? memoryStore[table] : empty;
    }
  },
  set(table, value) {
    memoryStore[table] = value;
    try { localStorage.setItem("inaeinae." + table, JSON.stringify(value)); } catch (e) { /* 저장이 막힌 브라우저에서는 화면을 닫을 때까지만 기억 */ }
  }
};

/* =========================================================
   3. 자주 쓰는 도구
   ========================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const won = (n) => n.toLocaleString("ko-KR") + "원";
const point = (n) => n.toLocaleString("ko-KR") + "P";
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const two = (n) => String(n).padStart(2, "0");
const showDate = (iso) => { const d = new Date(iso); return `${d.getFullYear()}.${two(d.getMonth() + 1)}.${two(d.getDate())}`; };

// 받침에 맞춰 을/를 고르기
function withObject(word) {
  const code = word.charCodeAt(word.length - 1) - 0xAC00;
  if (code < 0 || code > 11171) return word + "을(를)";
  return word + (code % 28 ? "을" : "를");
}

let toastTimer;
function toast(message, link) {
  const box = $("#toast");
  box.innerHTML = esc(message) + (link ? `<a href="${link.href}">${esc(link.text)}</a>` : "");
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), 3500);
}

function showErrors(form, errors) {
  $$("[data-error]", form).forEach((el) => { el.textContent = errors[el.dataset.error] || ""; });
  $$("input", form).forEach((input) => {
    if (errors[input.name]) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  });
  const first = $("[aria-invalid]", form);
  if (first) first.focus();
}

/* =========================================================
   4. 회원 · 등급 · 포인트
   ========================================================= */
const currentMember = () => db.get("members", []).find((m) => m.id === db.get("session", null)) || null;

// 비밀번호는 그대로 저장하지 않고 알아볼 수 없는 값으로 바꿔서 저장
async function hashPassword(password, salt) {
  const text = new TextEncoder();
  if (window.crypto && crypto.subtle) {
    const key = await crypto.subtle.importKey("raw", text.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: text.encode(salt), iterations: 100000 }, key, 256);
    return "s:" + [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 5381; // 보안 기능이 없는 환경(http 주소 등)에서만 쓰는 간단한 방식
  for (const c of salt + password) h = (h * 33 + c.codePointAt(0)) >>> 0;
  return "b:" + h;
}

const myOrders = (memberId) => db.get("orders", []).filter((o) => o.memberId === memberId);
const spentTotal = (memberId) => myOrders(memberId).reduce((sum, o) => sum + o.payTotal, 0);
const gradeOf = (spent) => [...GRADES].reverse().find((g) => spent >= g.minSpent);
const myPointLog = (memberId) => db.get("points", []).filter((p) => p.memberId === memberId);
const pointBalance = (memberId) => myPointLog(memberId).reduce((sum, p) => sum + p.amount, 0);

function addPoint(memberId, amount, reason) {
  if (!amount) return;
  db.set("points", [...db.get("points", []), { id: newId(), memberId, amount, reason, createdAt: new Date().toISOString() }]);
}

/* =========================================================
   5. 상품 · 재고 · 장바구니
   ========================================================= */
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
// 팔린 수량(stock 표)을 처음 재고에서 빼서 남은 재고를 계산
const stockOf = (product) => Math.max(0, product.stock - (db.get("stock", {})[product.id] || 0));

const cartKey = () => (currentMember() ? currentMember().id : "guest");
const getCart = () => db.get("carts", {})[cartKey()] || [];
function setCart(items, key = cartKey()) {
  const carts = db.get("carts", {});
  carts[key] = items;
  db.set("carts", carts);
  drawHeader();
}
const cartQty = () => getCart().reduce((sum, item) => sum + item.qty, 0);
const cartTotal = () => getCart().reduce((sum, item) => sum + findProduct(item.productId).price * item.qty, 0);

// 재고보다 많이 담긴 상품을 바로잡기
function fixCart() {
  const before = getCart();
  const after = before
    .filter((item) => findProduct(item.productId))
    .map((item) => ({ productId: item.productId, qty: Math.min(item.qty, stockOf(findProduct(item.productId))) }))
    .filter((item) => item.qty > 0);
  if (JSON.stringify(before) === JSON.stringify(after)) return false;
  setCart(after);
  return true;
}

function addToCart(productId, qty) {
  const product = findProduct(productId);
  const items = getCart();
  const found = items.find((item) => item.productId === productId);
  const already = found ? found.qty : 0;
  const next = Math.min(already + qty, stockOf(product));
  if (next <= already) {
    toast(`남은 ${stockOf(product)}개를 이미 모두 담았어요.`, { href: "#/cart", text: "장바구니 보기" });
    return;
  }
  if (found) found.qty = next; else items.push({ productId, qty: next });
  setCart(items);
  const message = next - already < qty ? `재고가 ${stockOf(product)}개라 ${next - already}개만 담았어요.` : "장바구니에 담았어요.";
  toast(message, { href: "#/cart", text: "장바구니 보기" });
}

function changeCartQty(productId, qty) {
  const max = stockOf(findProduct(productId));
  const next = Math.min(Math.max(1, Math.floor(qty) || 1), max);
  if (qty > max) toast(`재고가 ${max}개 남아 있어요.`);
  setCart(getCart().map((item) => (item.productId === productId ? { ...item, qty: next } : item)));
  drawCart();
}

// 로그인하면 비회원 때 담은 상품을 회원 장바구니로 합치기
function mergeGuestCart(memberId) {
  const carts = db.get("carts", {});
  const merged = [...(carts[memberId] || [])];
  (carts.guest || []).forEach((guest) => {
    const same = merged.find((item) => item.productId === guest.productId);
    if (same) same.qty += guest.qty; else merged.push(guest);
  });
  delete carts.guest;
  carts[memberId] = merged;
  db.set("carts", carts);
  fixCart();
}

/* =========================================================
   6. 화면 그리기
   ========================================================= */
const shopLink = (category, q) => {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (q) query.set("q", q);
  const text = query.toString();
  return "#/shop" + (text ? "?" + text : "");
};

function productCard(p) {
  const left = stockOf(p);
  const badge = left === 0 ? '<span class="badge">품절</span>' : "";
  return `<li class="product-card${left === 0 ? " sold-out" : ""}">
    <a href="#/product/${p.id}">
      <div class="photo"><img src="${p.image}" alt="" width="600" height="600" loading="lazy">${badge}</div>
      <h3 class="name">${esc(p.name)}</h3>
      <p class="price">${won(p.price)}</p>
    </a>
  </li>`;
}

function stepper(value, max, label) {
  return `<div class="stepper" role="group" aria-label="${esc(label)} 수량">
    <button type="button" data-step="-1" aria-label="수량 줄이기"${value <= 1 ? " disabled" : ""}>−</button>
    <input type="number" inputmode="numeric" min="1" max="${max}" value="${value}" aria-label="수량">
    <button type="button" data-step="1" aria-label="수량 늘리기"${value >= max ? " disabled" : ""}>+</button>
  </div>`;
}

function drawHeader(category) {
  if (category !== undefined) {
    $("#mainNav").innerHTML = [{ name: "" }, ...CATEGORIES]
      .map((c) => `<a href="${shopLink(c.name)}"${category === c.name ? ' aria-current="page"' : ""}>${c.name || "전체"}</a>`).join("");
  }
  $("#accountLink").textContent = currentMember() ? "마이페이지" : "로그인";
  $("#cartCount").textContent = cartQty();
}

const gradeRule = (g) => (g.minSpent === 0 ? "가입하면 바로" : `누적 ${g.minSpent / 10000}만원부터`);

function drawHome() {
  $("#homePicks").innerHTML = PRODUCTS.filter((p) => p.pick).map(productCard).join("");
  $("#placeList").innerHTML = CATEGORIES.map((c) => `<li><a href="${shopLink(c.name)}">
      <img src="${c.image}" alt="" width="600" height="600" loading="lazy">
      <strong>${c.name}</strong><span>${c.text}</span></a></li>`).join("");
  $("#homeGrades").innerHTML = GRADES.map((g) => `<li><strong>${g.name}</strong><b>${g.rate}%</b><span>${gradeRule(g)}</span></li>`).join("");
  $("#signupPointText").textContent = `가입하면 ${point(SHOP.signupPoint)}를 바로 드려요.`;
}

function drawShop(params) {
  const category = params.get("category") || "";
  const q = (params.get("q") || "").trim();
  const word = q.replace(/\s/g, "").toLowerCase();
  const sort = $("#shopSort").value;
  const list = PRODUCTS.filter((p) => (!category || p.category === category)
    && (!word || (p.name + p.category + p.desc).replace(/\s/g, "").toLowerCase().includes(word)));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ko"));

  $("#shopTitle").textContent = q ? `‘${q}’ 검색 결과` : category || "전체 상품";
  $("#shopFilters").innerHTML = ["", ...CATEGORIES.map((c) => c.name)]
    .map((name) => `<a href="${esc(shopLink(name, q))}"${name === category ? ' aria-current="true"' : ""}>${name || "전체"}</a>`).join("");
  $("#shopCount").textContent = `상품 ${list.length}개`;
  $("#shopGrid").innerHTML = list.map(productCard).join("");
  $("#shopEmpty").hidden = list.length > 0;
  $("#searchInput").value = q;
}

function drawProduct(id) {
  const p = findProduct(id);
  if (!p) return false;
  const left = stockOf(p);
  const member = currentMember();
  const grade = member ? gradeOf(spentTotal(member.id)) : GRADES[0];
  $("#productDetail").innerHTML = `<article class="detail" data-id="${p.id}">
    <img src="${p.image}" alt="${esc(p.name)}" width="600" height="600">
    <div>
      <a class="cat" href="${shopLink(p.category)}">${p.category}</a>
      <h1>${esc(p.name)}</h1>
      <p class="price">${won(p.price)}</p>
      <p class="desc">${esc(p.desc)}</p>
      <div class="memo"><strong>사장 메모</strong>${esc(p.memo)}</div>
      <dl class="facts">
        <div><dt>재고</dt><dd>${left === 0 ? "품절" : left + "개"}</dd></div>
        <div><dt>${member ? grade.name + " 등급 적립" : "회원 적립"}</dt><dd>${grade.rate}% (${point(Math.floor(p.price * grade.rate / 100))})</dd></div>
      </dl>
      <div class="buy">
        ${left === 0 ? "" : stepper(1, left, p.name)}
        <button type="button" class="btn btn-main" id="addCartBtn"${left === 0 ? " disabled" : ""}>${left === 0 ? "품절됐어요" : "장바구니에 담기"}</button>
      </div>
    </div>
  </article>`;
  const others = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id);
  const start = others.findIndex((x) => x.id > p.id);
  const from = start < 0 ? 0 : start;
  $("#relatedGrid").innerHTML = [...others.slice(from), ...others.slice(0, from)].slice(0, 4).map(productCard).join("");
  return p.name;
}

function drawCart() {
  const items = getCart();
  $("#cartFilled").hidden = items.length === 0;
  $("#cartEmpty").hidden = items.length > 0;
  $("#cartList").innerHTML = items.map(({ productId, qty }) => {
    const p = findProduct(productId);
    return `<li data-id="${p.id}">
      <a class="thumb" href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="600" height="600"></a>
      <div class="info-text"><a href="#/product/${p.id}">${esc(p.name)}</a><p class="unit">${won(p.price)}</p></div>
      <p class="line-total">${won(p.price * qty)}</p>
      <div class="row-tools">${stepper(qty, stockOf(p), p.name)}<button type="button" class="text-btn" data-remove aria-label="${esc(p.name)} 삭제">삭제</button></div>
    </li>`;
  }).join("");
  $("#cartQty").textContent = cartQty() + "개";
  $("#cartTotal").textContent = won(cartTotal());
}

function drawCheckout() {
  const member = currentMember();
  const form = $("#checkoutForm");
  const last = myOrders(member.id).slice(-1)[0];
  form.reset();
  showErrors(form, {});
  form.elements.receiver.value = last ? last.receiver.name : member.name;
  form.elements.phone.value = last ? last.receiver.phone : "";
  form.elements.address.value = last ? last.receiver.address : "";
  $("#checkoutItems").innerHTML = getCart().map(({ productId, qty }) => {
    const p = findProduct(productId);
    return `<li><span>${esc(p.name)} × ${qty}</span><span>${won(p.price * qty)}</span></li>`;
  }).join("");
  drawPayment();
}

// 결제 금액 계산: 상품 금액 − 포인트 = 결제 금액, 적립은 결제 금액 기준
function calcPayment() {
  const member = currentMember();
  const productTotal = cartTotal();
  const balance = pointBalance(member.id);
  const maxPoint = Math.min(balance, productTotal);
  const input = $("#checkoutForm").elements.point;
  const raw = input.value.trim() === "" && !input.validity.badInput ? 0 : Number(input.value || NaN);
  const valid = Number.isInteger(raw) && raw >= 0 && raw <= maxPoint;
  const usedPoint = valid ? raw : 0;
  const payTotal = productTotal - usedPoint;
  const grade = gradeOf(spentTotal(member.id));
  return { productTotal, balance, maxPoint, valid, usedPoint, payTotal, grade, earnedPoint: Math.floor(payTotal * grade.rate / 100) };
}

function drawPayment() {
  const pay = calcPayment();
  $("#pointHint").textContent = `가진 포인트 ${point(pay.balance)}, 이번 주문에 ${point(pay.maxPoint)}까지 쓸 수 있어요.`;
  $('[data-error="point"]').textContent = pay.valid ? "" : `0부터 ${pay.maxPoint.toLocaleString("ko-KR")} 사이의 숫자를 적어주세요.`;
  $("#coProduct").textContent = won(pay.productTotal);
  $("#coPoint").textContent = (pay.usedPoint ? "−" : "") + point(pay.usedPoint);
  $("#coPay").textContent = won(pay.payTotal);
  $("#coEarnLabel").textContent = `적립 예정 (${pay.grade.name} ${pay.grade.rate}%)`;
  $("#coEarn").textContent = point(pay.earnedPoint);
  return pay;
}

function placeOrder(form) {
  const member = currentMember();
  if (!member) { location.hash = "#/login?next=" + encodeURIComponent("#/checkout"); return; }
  if (fixCart()) {
    toast("재고가 바뀌어 장바구니를 고쳤어요. 확인하고 다시 주문해주세요.");
    location.hash = "#/cart";
    return;
  }
  const value = (name) => form.elements[name].value.trim();
  const pay = drawPayment();
  const errors = {};
  if (!value("receiver")) errors.receiver = "받는 분 이름을 적어주세요.";
  if (!/^01\d{8,9}$/.test(value("phone").replace(/\D/g, ""))) errors.phone = "휴대폰 번호를 010-0000-0000 형태로 적어주세요.";
  if (value("address").length < 5) errors.address = "받는 주소를 적어주세요.";
  if (!pay.valid) errors.point = `0부터 ${pay.maxPoint.toLocaleString("ko-KR")} 사이의 숫자를 적어주세요.`;
  showErrors(form, errors);
  if (Object.keys(errors).length || getCart().length === 0) return;

  const now = new Date();
  const orders = db.get("orders", []);
  const day = `${now.getFullYear()}${two(now.getMonth() + 1)}${two(now.getDate())}`;
  const orderNo = `${day}-${String(orders.filter((o) => o.id.startsWith(day)).length + 1).padStart(4, "0")}`;
  const items = getCart().map(({ productId, qty }) => {
    const p = findProduct(productId);
    return { productId, name: p.name, price: p.price, qty };
  });
  db.set("orders", [...orders, {
    id: orderNo, memberId: member.id, items,
    productTotal: pay.productTotal, usedPoint: pay.usedPoint, payTotal: pay.payTotal,
    gradeName: pay.grade.name, earnRate: pay.grade.rate, earnedPoint: pay.earnedPoint,
    receiver: { name: value("receiver"), phone: value("phone"), address: value("address"), memo: value("memo") },
    status: "체험 결제 완료", createdAt: now.toISOString()
  }]);
  const sold = db.get("stock", {});
  items.forEach((item) => { sold[item.productId] = (sold[item.productId] || 0) + item.qty; });
  db.set("stock", sold);
  addPoint(member.id, -pay.usedPoint, `주문 ${orderNo} 사용`);
  addPoint(member.id, pay.earnedPoint, `주문 ${orderNo} 적립`);
  setCart([]);
  location.replace(`#/order/${orderNo}?done=1`);
}

function drawOrder(id, done) {
  const member = currentMember();
  const order = myOrders(member.id).find((o) => o.id === id);
  if (!order) return false;
  const row = (dt, dd) => `<div><dt>${dt}</dt><dd>${esc(dd)}</dd></div>`;
  $("#orderDetail").innerHTML = `
    <h1 class="page-title">${done ? "주문이 완료됐어요" : "주문 상세"}</h1>
    <p class="order-sub">주문번호 ${order.id}, ${showDate(order.createdAt)}</p>
    <div class="order-box"><h2>주문 상품</h2><ul class="order-items">${order.items.map((item) => {
      const p = findProduct(item.productId);
      return `<li>${p ? `<img src="${p.image}" alt="" width="600" height="600">` : ""}<div class="grow">${esc(item.name)}<span>${won(item.price)} × ${item.qty}개</span></div><span class="o-price">${won(item.price * item.qty)}</span></li>`;
    }).join("")}</ul></div>
    <div class="order-box"><h2>결제</h2><dl class="info">
      ${row("상품 금액", won(order.productTotal))}${row("포인트 사용", point(order.usedPoint))}
      ${row("결제 금액", won(order.payTotal))}${row("포인트 적립", `${point(order.earnedPoint)} (${order.gradeName} ${order.earnRate}%)`)}${row("상태", order.status)}
    </dl></div>
    <div class="order-box"><h2>받는 분</h2><dl class="info">
      ${row("이름", order.receiver.name)}${row("휴대폰 번호", order.receiver.phone)}${row("주소", order.receiver.address)}${order.receiver.memo ? row("배송 메모", order.receiver.memo) : ""}
    </dl></div>
    <div class="order-actions"><a class="btn btn-main" href="#/mypage">주문 내역 보기</a><a class="btn" href="#/shop">쇼핑 계속하기</a></div>`;
  return done ? "주문 완료" : "주문 상세";
}

function drawMypage() {
  const member = currentMember();
  const spent = spentTotal(member.id);
  const grade = gradeOf(spent);
  const next = GRADES.find((g) => g.minSpent > spent);
  const percent = next ? Math.floor((spent - grade.minSpent) / (next.minSpent - grade.minSpent) * 100) : 100;
  $("#myTitle").textContent = `${member.name}님`;
  $("#myGrade").innerHTML = `<p>회원 등급</p><strong>${grade.name}, ${grade.rate}% 적립</strong>
    <div class="bar"><span style="width:${percent}%"></span></div>
    <p>${next ? `${won(next.minSpent - spent)} 더 결제하면 ${next.name} 등급(${next.rate}%)이 돼요.` : "가장 높은 등급이에요."} 누적 결제 ${won(spent)}</p>`;
  $("#myPoint").innerHTML = `<p>쓸 수 있는 포인트</p><strong>${point(pointBalance(member.id))}</strong><p>주문할 때 1P를 1원처럼 써요.</p>`;

  const orders = myOrders(member.id).reverse();
  $("#myOrders").innerHTML = orders.map((o) => {
    const p = findProduct(o.items[0].productId);
    const name = o.items[0].name + (o.items.length > 1 ? ` 외 ${o.items.length - 1}종` : "");
    return `<li><a href="#/order/${o.id}"><img src="${p ? p.image : "./img/logo.svg"}" alt="" width="600" height="600">
      <span><span class="o-name">${esc(name)}</span><span class="o-sub">${showDate(o.createdAt)} 주문번호 ${o.id}</span><span class="o-sub">${o.status}</span></span>
      <span class="o-price">${won(o.payTotal)}</span></a></li>`;
  }).join("") || '<li class="list-empty">아직 주문 내역이 없어요. <a href="#/shop">상품 보러 가기</a></li>';

  $("#myPoints").innerHTML = myPointLog(member.id).reverse().map((log) => `<li><span>${esc(log.reason)}<span class="o-sub">${showDate(log.createdAt)}</span></span>
    <b class="${log.amount > 0 ? "plus" : ""}">${log.amount > 0 ? "+" : "−"}${point(Math.abs(log.amount))}</b></li>`).join("");
  $("#myInfo").innerHTML = `<div><dt>이름</dt><dd>${esc(member.name)}</dd></div><div><dt>이메일</dt><dd>${esc(member.email)}</dd></div><div><dt>가입한 날</dt><dd>${showDate(member.createdAt)}</dd></div>`;
}

/* =========================================================
   7. 화면 이동 (주소의 # 뒤를 보고 알맞은 section 하나만 보여주기)
   ========================================================= */
const safeNext = (params) => { const next = params.get("next") || ""; return next.startsWith("#/") ? next : "#/mypage"; };
function readAddress() {
  const [path, query = ""] = (location.hash.slice(1) || "/").split("?");
  const [, name = "", id = ""] = path.split("/");
  return { name: name || "home", id: decodeURIComponent(id), params: new URLSearchParams(query) };
}

let firstDraw = true;
function route() {
  if (location.hash && !location.hash.startsWith("#/")) return; // '본문으로 바로가기'
  const { name, id, params } = readAddress();
  const member = currentMember();
  let view = name;
  let title = "";

  if (["mypage", "checkout", "order"].includes(name) && !member) {
    location.replace("#/login?next=" + encodeURIComponent(location.hash));
    return;
  }
  if (["login", "signup"].includes(name) && member) { location.replace(safeNext(params)); return; }
  if (["cart", "checkout"].includes(name) && fixCart()) toast("재고가 바뀌어 장바구니 수량을 고쳤어요.");
  if (name === "checkout" && getCart().length === 0) { location.replace("#/cart"); return; }

  if (name === "home") drawHome();
  else if (name === "shop") { drawShop(params); title = $("#shopTitle").textContent; }
  else if (name === "product") { title = drawProduct(id); if (!title) view = "notfound"; }
  else if (name === "cart") { drawCart(); title = "장바구니"; }
  else if (name === "checkout") { drawCheckout(); title = "주문하기"; }
  else if (name === "order") { title = drawOrder(id, params.has("done")); if (!title) view = "notfound"; }
  else if (name === "mypage") { drawMypage(); title = "마이페이지"; }
  else if (name === "login" || name === "signup") {
    title = name === "login" ? "로그인" : "회원가입";
    const form = $(`#${name}Form`);
    form.reset();
    showErrors(form, {});
    const next = params.get("next") ? "?next=" + encodeURIComponent(params.get("next")) : "";
    $("#toSignup").href = "#/signup" + next;
    $("#toLogin").href = "#/login" + next;
    $("#signupLead").textContent = `가입하면 ${point(SHOP.signupPoint)}를 드리고, 등급에 따라 ${GRADES[0].rate}~${GRADES[GRADES.length - 1].rate}%를 적립해드려요.`;
  } else view = "notfound";

  $$(".view").forEach((section) => { section.hidden = section.dataset.view !== view; });
  drawHeader(name === "shop" ? params.get("category") || "" : null);
  document.title = title ? `${title} | ${SHOP.name}` : SHOP.homeTitle;
  toggleSearch(false);
  startSlides();
  window.scrollTo(0, 0);
  if (!firstDraw) $("#main").focus({ preventScroll: true });
  firstDraw = false;
}

/* =========================================================
   8. 첫 화면 슬라이드 (6초마다 교차)
   ========================================================= */
const slides = $$(".slide");
const dots = $$("#slideDots button");
let slideIndex = 0;
let slideTimer = null;
let slidePaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === slideIndex));
  dots.forEach((dot, i) => (i === slideIndex ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current")));
  $("#hero").classList.toggle("dark-now", slides[slideIndex].classList.contains("is-dark"));
}
function startSlides() {
  clearInterval(slideTimer);
  $("#slidePause").textContent = slidePaused ? "재생" : "멈춤";
  const homeOpen = !$('[data-view="home"]').hidden;
  if (homeOpen && !slidePaused) slideTimer = setInterval(() => showSlide(slideIndex + 1), SHOP.slideSeconds * 1000);
}

/* =========================================================
   9. 누르고 입력했을 때의 동작
   ========================================================= */
function toggleSearch(open) {
  $("#searchPanel").hidden = !open;
  $("#searchToggle").setAttribute("aria-expanded", String(open));
  if (open) $("#searchInput").focus();
}

// 수량 버튼 (상품 상세와 장바구니에서 함께 사용)
function stepperChanged(box, qty) {
  const row = box.closest("[data-id]");
  const id = Number(row.dataset.id);
  if (row.closest("#cartList")) { changeCartQty(id, qty); return; }
  const input = $("input", box);
  const max = stockOf(findProduct(id));
  if (qty > max) toast(`재고가 ${max}개 남아 있어요.`);
  input.value = Math.min(Math.max(1, Math.floor(qty) || 1), max);
  $('[data-step="-1"]', box).disabled = Number(input.value) <= 1;
  $('[data-step="1"]', box).disabled = Number(input.value) >= max;
}

document.addEventListener("click", (event) => {
  const target = event.target;
  const step = target.closest("[data-step]");
  if (step) {
    const box = step.closest(".stepper");
    const id = box.closest("[data-id]").dataset.id;
    const inCart = Boolean(box.closest("#cartList"));
    stepperChanged(box, Number($("input", box).value) + Number(step.dataset.step));
    if (inCart) { // 다시 그린 뒤에도 누르던 버튼에 초점 유지
      const again = $(`#cartList [data-id="${id}"] [data-step="${step.dataset.step}"]`);
      if (again) (again.disabled ? $("input", again.parentNode) : again).focus();
    }
  } else if (target.closest("[data-remove]")) {
    const id = Number(target.closest("[data-id]").dataset.id);
    setCart(getCart().filter((item) => item.productId !== id));
    drawCart();
    toast(`${withObject(findProduct(id).name)} 장바구니에서 뺐어요.`);
    $("#main").focus({ preventScroll: true });
  } else if (target.closest("#addCartBtn")) {
    const detail = target.closest(".detail");
    addToCart(Number(detail.dataset.id), Number($(".stepper input", detail).value) || 1);
  } else if (target.closest(".skip")) {
    event.preventDefault();
    $("#main").focus();
  }
});

document.addEventListener("change", (event) => {
  if (event.target.matches(".stepper input")) stepperChanged(event.target.closest(".stepper"), Number(event.target.value));
});

$("#searchToggle").addEventListener("click", () => toggleSearch($("#searchPanel").hidden));
$("#searchPanel").addEventListener("submit", (event) => {
  event.preventDefault();
  const next = shopLink("", $("#searchInput").value.trim());
  if (location.hash === next) toggleSearch(false); else location.hash = next;
});
$("#shopSort").addEventListener("change", () => drawShop(readAddress().params));

dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); startSlides(); }));
$("#slidePause").addEventListener("click", () => { slidePaused = !slidePaused; startSlides(); });

$("#signupForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const errors = {};
  if (!name) errors.name = "이름을 적어주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "이메일을 name@example.com 형태로 적어주세요.";
  else if (db.get("members", []).some((m) => m.email === email)) errors.email = "이미 가입한 이메일이에요. 로그인해주세요.";
  if (password.length < 8) errors.password = "비밀번호를 8자 이상으로 적어주세요.";
  if (password !== form.elements.password2.value) errors.password2 = "비밀번호가 서로 달라요.";
  showErrors(form, errors);
  if (Object.keys(errors).length) return;

  const button = $("button[type=submit]", form);
  button.disabled = true;
  try {
    const salt = newId();
    const member = { id: newId(), name, email, salt, passwordHash: await hashPassword(password, salt), createdAt: new Date().toISOString() };
    db.set("members", [...db.get("members", []), member]);
    addPoint(member.id, SHOP.signupPoint, "회원가입 축하");
    db.set("session", member.id);
    mergeGuestCart(member.id);
    toast(`가입을 축하해요. ${point(SHOP.signupPoint)}를 드렸어요.`);
    location.replace(safeNext(readAddress().params));
  } finally { button.disabled = false; }
});

$("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = form.elements.email.value.trim().toLowerCase();
  const member = db.get("members", []).find((m) => m.email === email);
  const ok = member && member.passwordHash === await hashPassword(form.elements.password.value, member.salt);
  if (!ok) { showErrors(form, { form: "이메일이나 비밀번호가 맞지 않아요. 다시 확인해주세요." }); return; }
  db.set("session", member.id);
  mergeGuestCart(member.id);
  toast(`${member.name}님, 반가워요.`);
  location.replace(safeNext(readAddress().params));
});

$("#logoutBtn").addEventListener("click", () => {
  db.set("session", null);
  toast("로그아웃했어요.");
  location.hash = "#/";
});

const checkoutForm = $("#checkoutForm");
checkoutForm.addEventListener("submit", (event) => { event.preventDefault(); placeOrder(checkoutForm); });
checkoutForm.elements.point.addEventListener("input", drawPayment);
checkoutForm.elements.phone.addEventListener("input", (event) => {
  const n = event.target.value.replace(/\D/g, "").slice(0, 11);
  event.target.value = n.length < 4 ? n : n.length < 8 ? `${n.slice(0, 3)}-${n.slice(3)}` : `${n.slice(0, 3)}-${n.slice(3, n.length - 4)}-${n.slice(-4)}`;
});
$("#useAllPoint").addEventListener("click", () => {
  checkoutForm.elements.point.value = calcPayment().maxPoint;
  drawPayment();
});

// 틀린 칸을 고치기 시작하면 오류 문구 지우기
document.addEventListener("input", (event) => {
  if (!event.target.matches('[aria-invalid="true"]')) return;
  event.target.removeAttribute("aria-invalid");
  const message = $(`[data-error="${event.target.name}"]`, event.target.form);
  if (message && event.target.name !== "point") message.textContent = "";
});

window.addEventListener("hashchange", route);
showSlide(0);
route();
