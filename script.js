
// =========================================================
// BOOST RANK VALORANT BY PHATCHUU
// ระบบคำนวณราคาและเอฟเฟกต์เว็บไซต์
// =========================================================

"use strict";


// =========================================================
// 01. ตารางราคาบูสแรงค์ทั้งหมด
//
// คิดราคาตามแรงค์ที่เลื่อนขึ้นไปถึง
// เช่น Diamond 3 → Ascendant 1 = 300 บาท
//
// หากต้องการปรับราคาในอนาคต
// ให้แก้ตัวเลขในส่วนนี้ได้เลย
// =========================================================

const prices = {

    // IRON
    "Iron 1": 25,
    "Iron 2": 30,
    "Iron 3": 35,

    // BRONZE
    "Bronze 1": 40,
    "Bronze 2": 45,
    "Bronze 3": 60,

    // SILVER
    "Silver 1": 65,
    "Silver 2": 70,
    "Silver 3": 75,

    // GOLD
    "Gold 1": 80,
    "Gold 2": 85,
    "Gold 3": 90,

    // PLATINUM
    "Platinum 1": 95,
    "Platinum 2": 105,
    "Platinum 3": 115,

    // DIAMOND
    "Diamond 1": 150,
    "Diamond 2": 200,
    "Diamond 3": 250,

    // ASCENDANT
    "Ascendant 1": 300,
    "Ascendant 2": 350,
    "Ascendant 3": 400,

    // IMMORTAL
    "Immortal 1": 400,
    "Immortal 2": 500,
    "Immortal 3": 600

    // RADIANT ให้ติดต่อสอบถามราคา

};


// =========================================================
// 02. ตั้งค่าร้าน
//
// สามารถแก้ชื่อร้าน ลิงก์ Discord
// ข้อความโปรโมชั่น และค่าบริการงานเร่งได้
// =========================================================

const settings = {

    shopName:
        "Boost Rank Valorant by Phatchuu",

    discord:
        "https://discord.gg/twYHKVTC",

    // ค่าบริการงานเร่ง 20%

    urgentRate: 0.20,

    // ข้อความโปรโมชั่น

discountMessage:
    "ยิ่งบูสเยอะ",

    // เงื่อนไขการให้บริการ

    notice:
        "กรณี ELO ไม่ดี แพ้มาเยอะ ชนะได้แต้มน้อย แพ้เสียแต้มเยอะ อาจมีส่วนต่างเล็กน้อยและใช้เวลานานขึ้น",

    // แรงค์เริ่มต้นเมื่อเปิดเว็บไซต์

    defaultCurrent: "Iron 1",

    defaultTarget: "Iron 2",

    // จำนวนประกายดาวฝั่งแรงค์ที่ต้องการ

    targetParticlesDesktop: 26,

    targetParticlesMobile: 14

};


// =========================================================
// 03. ลำดับแรงค์ทั้งหมด
//
// เรียงจากแรงค์ต่ำสุดไปสูงสุด
// ไม่ควรเปลี่ยนลำดับในส่วนนี้
// =========================================================

const tiers = [

    "Iron",
    "Bronze",
    "Silver",
    "Gold",
    "Platinum",
    "Diamond",
    "Ascendant",
    "Immortal"

];

const ranks = tiers.flatMap(tier => [

    tier + " 1",
    tier + " 2",
    tier + " 3"

]).concat("Radiant");


// =========================================================
// 04. สีเรืองแสงและรูปแรงค์
//
// สามารถเปลี่ยนสีของแต่ละแรงค์ได้
// ชื่อรูปต้องตรงกับไฟล์ใน GitHub
// =========================================================

const rankColors = {

    Iron: "#A7A7A7",

    Bronze: "#D99855",

    Silver: "#D5E0E9",

    Gold: "#FFD557",

    Platinum: "#49E2DC",

    Diamond: "#C58BFF",

    Ascendant: "#53ED9D",

    Immortal: "#FF527B",

    Radiant: "#FFF0A4"

};


const rankImages = {

    Iron: "./Iron.png",

    Bronze: "./Bronze.png",

    Silver: "./Silver.png",

    Gold: "./Gold.png",

    Platinum: "./Platinum.png",

    Diamond: "./Diamond.png",

    Ascendant: "./Ascendant.png",

    Immortal: "./Immortal.png",

    Radiant: "./Radiant.png"

};


// รองรับชื่อไฟล์ Radiant ที่สะกดไว้เดิม

const radiantFallbackPath = "./Radaint.png";


// =========================================================
// 05. เชื่อมกับองค์ประกอบใน index.html
//
// ใช้ ID เดิมทั้งหมด
// ไม่ควรเปลี่ยนชื่อ ID โดยไม่แก้ HTML
// =========================================================

const byId = id =>
    document.getElementById(id);


const currentSelect = byId("current-rank");

const targetSelect = byId("target-rank");

const urgentService = byId("urgent-service");

const priceList = byId("price-list");

const totalPrice = byId("total-price");

const stepCount = byId("step-count");

const discountMessage = byId("discount-message");

const urgentFeeRow = byId("urgent-fee-row");

const urgentFeeAmount = byId("urgent-fee");


// องค์ประกอบแสดงแรงค์ทั้งสองฝั่ง

const displays = {

    current: {

        card: byId("current-card"),

        image: byId("current-icon"),

        name: byId("current-name"),

        fallback: byId("current-fallback"),

        requestId: 0

    },

    target: {

        card: byId("target-card"),

        image: byId("target-icon"),

        name: byId("target-name"),

        fallback: byId("target-fallback"),

        requestId: 0

    }

};


// =========================================================
// 06. ฟังก์ชันพื้นฐาน
//
// getTier: แยกชื่อระดับแรงค์
// formatPrice: จัดรูปแบบตัวเลขราคา
// =========================================================

function getTier(rank) {

    return rank.split(" ")[0];

}


function formatPrice(price) {

    return "฿" + price.toLocaleString("th-TH", {

        minimumFractionDigits: 0,

        maximumFractionDigits: 2

    });

}


// =========================================================
// 07. ระบบคำนวณราคาบูสแรงค์
//
// คิดราคาตามแรงค์ที่เลื่อนขึ้นไปถึง
// รองรับงานเร่ง +20%
// Radiant จะให้สอบถามราคา
//
// คำนวณเงินในหน่วยสตางค์
// เพื่อให้ตัวเลขทศนิยมแม่นยำ
// =========================================================

function getQuote(currentRank, targetRank, isUrgent) {

    const start = ranks.indexOf(currentRank);

    const end = ranks.indexOf(targetRank);


    // ตรวจสอบว่าเลือกแรงค์ถูกต้อง

    if (start < 0 || end <= start) {

        return null;

    }


    const rows = [];

    let subtotalSatang = 0;

    let requiresQuote = false;


    // คำนวณราคาแต่ละขั้น

    for (let i = start; i < end; i++) {

        const fromRank = ranks[i];

        const toRank = ranks[i + 1];

        const listed = prices[toRank];


        // คิดราคาของแรงค์ปลายทางในแต่ละขั้น

        const price =

            toRank === "Radiant" ||

            !Number.isFinite(listed) ||

            listed < 0

            ? null

            : listed;


        // บันทึกรายละเอียดของแต่ละขั้น

        rows.push({

            fromRank,

            toRank,

            price

        });


        // รวมราคา

        if (price === null) {

            requiresQuote = true;

        } else {

            subtotalSatang += Math.round(price * 100);

        }

    }


    // คำนวณงานเร่ง +20%

    const urgentFeeSatang = isUrgent

        ? Math.round(
            subtotalSatang * settings.urgentRate
        )

        : 0;


    // ส่งผลลัพธ์ไปแสดงบนเว็บไซต์

    return {

        rows,

        steps: end - start,

        requiresQuote,

        subtotal: subtotalSatang / 100,

        urgentFee: urgentFeeSatang / 100,

        total:
            (subtotalSatang + urgentFeeSatang) / 100

    };

}


// =========================================================
// 08. สร้างรายการตัวเลือกแรงค์
//
// ไม่อนุญาตให้เลือกแรงค์ปลายทาง
// ที่ต่ำกว่าหรือเท่ากับแรงค์ปัจจุบัน
// =========================================================

function buildOptions(select, options) {

    const fragment =
        document.createDocumentFragment();


    for (const rank of options) {

        const option =
            document.createElement("option");

        option.value = rank;

        option.textContent = rank;

        fragment.appendChild(option);

    }


    select.replaceChildren(fragment);

}


// สร้างแรงค์ปัจจุบัน

function loadCurrentRanks() {

    // ไม่แสดง Radiant เป็นแรงค์ต้นทาง

    buildOptions(
        currentSelect,
        ranks.slice(0, -1)
    );


    currentSelect.value =

        ranks.slice(0, -1)
            .includes(settings.defaultCurrent)

        ? settings.defaultCurrent

        : ranks[0];

}


// สร้างแรงค์เป้าหมาย

function loadTargetRanks(
    preferred = targetSelect.value
) {

    const currentIndex =
        ranks.indexOf(currentSelect.value);


    const available =
        ranks.slice(currentIndex + 1);


    buildOptions(targetSelect, available);


    // หากแรงค์เป้าหมายเดิมยังเลือกได้
    // ให้ใช้แรงค์เดิมต่อไป

    targetSelect.value =

        available.includes(preferred)

        ? preferred

        : available[0];

}


// =========================================================
// 09. โหลดรูปแรงค์ล่วงหน้า
//
// เก็บรูปทุกแรงค์ไว้ใน Cache
// ลดอาการโหลดช้าและรูปกระพริบ
// =========================================================

const rankImageCache = new Map();


function preloadRankImages() {

    for (
        const [tier, path]
        of Object.entries(rankImages)
    ) {

        // ไม่โหลดรูปซ้ำ

        if (rankImageCache.has(tier)) {

            continue;

        }


        const picture = new Image();


        const entry = {

            picture,

            ready: null,

            loaded: false

        };


        let triedFallback = false;


        entry.ready = new Promise(resolve => {


            // เมื่อรูปโหลดสำเร็จ

            picture.onload = async () => {

                try {

                    if (
                        typeof picture.decode
                        === "function"
                    ) {

                        await picture.decode();

                    }

                } catch {

                    // ยังสามารถแสดงรูปได้
                    // หากโหลดรูปสำเร็จ

                }


                entry.loaded =
                    picture.naturalWidth > 0;


                resolve(entry.loaded);

            };


            // กรณีรูปโหลดไม่ได้

            picture.onerror = () => {

                if (
                    tier === "Radiant"
                    && !triedFallback
                ) {

                    triedFallback = true;

                    picture.src =
                        radiantFallbackPath;

                    return;

                }


                entry.loaded = false;

                resolve(false);

            };


            picture.src = path;

        });


        rankImageCache.set(tier, entry);

    }

}


// =========================================================
// 10. เปลี่ยนรูปแรงค์และสีเรืองแสง
//
// ไม่โหลดรูปใหม่หากเป็นแรงค์ระดับเดียวกัน
// เช่น Diamond 1 → Diamond 2
//
// ป้องกันภาพเก่ากลับมาแสดงผิดแรงค์
// เมื่อลูกค้ากดเลือกเร็ว ๆ
// =========================================================

function updateRankDisplay(type, rank) {

    const tier = getTier(rank);

    const display = displays[type];


    const {

        card,

        image,

        name,

        fallback

    } = display;


    const requestId = ++display.requestId;


    // เปลี่ยนชื่อแรงค์ทันที

    name.textContent = rank.toUpperCase();

    image.alt = rank;

    fallback.textContent = tier.toUpperCase();


    // เปลี่ยนสีเอฟเฟกต์ตามแรงค์

    card.style.setProperty(

        "--rank-color",

        rankColors[tier] || "#C58BFF"

    );


    // หากเป็นรูปแรงค์เดิม ไม่ต้องโหลดซ้ำ

    if (

        image.dataset.tier === tier &&

        !image.hidden &&

        image.naturalWidth > 0

    ) {

        fallback.hidden = true;

        return;

    }


    // ใช้รูปจาก HTML หากโหลดเสร็จแล้ว

    if (

        image.getAttribute("src")
            === rankImages[tier] &&

        image.complete &&

        image.naturalWidth > 0

    ) {

        image.dataset.tier = tier;

        image.hidden = false;

        fallback.hidden = true;

        return;

    }


    // เรียกรูปที่โหลดไว้ล่วงหน้า

    const cached = rankImageCache.get(tier);


    function showImage() {

        // ป้องกันรูปผิดแรงค์

        if (
            display.requestId !== requestId
        ) {

            return;

        }


        if (
            image.src !== cached.picture.src
        ) {

            image.src = cached.picture.src;

        }


        image.dataset.tier = tier;

        image.hidden = false;

        fallback.hidden = true;

    }


    // หากโหลดรูปเสร็จแล้ว แสดงทันที

    if (

        cached?.loaded ||

        (

            cached?.picture.complete &&

            cached.picture.naturalWidth > 0

        )

    ) {

        showImage();

        return;

    }


    // ใช้ชื่อแรงค์แทนชั่วคราวหากรูปยังไม่พร้อม

    image.hidden = true;

    fallback.hidden = false;


    cached?.ready.then(success => {

        if (success) {

            showImage();

        }

    });

}


// =========================================================
// 11. สร้างรายการราคาแต่ละขั้น
//
// แสดงรูปแรงค์ ชื่อแรงค์ต้นทาง
// ชื่อแรงค์ปลายทาง และราคาของขั้นนั้น
// =========================================================

function createPriceRow({

    fromRank,

    toRank,

    price

}) {


    const row =
        document.createElement("div");

    row.className = "price-row";


    // กล่องชื่อแรงค์

    const nameContainer =
        document.createElement("div");

    nameContainer.className = "step-name";


    // รูปแรงค์ขนาดเล็ก

    const icon =
        document.createElement("img");

    icon.className = "step-icon";

    icon.alt = "";

    icon.decoding = "async";


    // หากรูปโหลดไม่ได้ ให้ซ่อนรูปนั้น

    icon.onerror = () => {

        icon.hidden = true;

    };


    const tier = getTier(fromRank);

    const cached = rankImageCache.get(tier);


    icon.src = cached?.loaded

        ? cached.picture.src

        : rankImages[tier];


    // ข้อความชื่อแรงค์

    const label =
        document.createElement("span");


    label.textContent =
        fromRank + " → " + toRank;


    nameContainer.append(icon, label);


    // ราคาของแรงค์ขั้นนั้น

    const amount =
        document.createElement("span");

    amount.className = "step-price";


    amount.textContent = price === null

        ? "สอบถามร้าน"

        : formatPrice(price);


    row.append(nameContainer, amount);


    return row;

}


// =========================================================
// 12. แสดงรายละเอียดราคาและราคารวม
//
// เปลี่ยนรูปและรายการราคาเฉพาะเมื่อเปลี่ยนแรงค์
//
// หากติ๊กงานเร่ง จะอัปเดตเฉพาะเรื่องราคา
// ไม่สร้างรายการหรือโหลดรูปใหม่ทั้งหมด
// =========================================================

let lastRouteKey = "";


function calculatePrice() {

    const current = currentSelect.value;

    const target = targetSelect.value;

    const isUrgent = urgentService.checked;


    const quote = getQuote(

        current,

        target,

        isUrgent

    );


    // แสดงโปรโมชั่นตลอดทุกจำนวนขั้น

    discountMessage.hidden = false;

    discountMessage.textContent =
        settings.discountMessage;


    // หากยังเลือกแรงค์ไม่ถูกต้อง

    if (!quote) {

        lastRouteKey = "";

        priceList.replaceChildren();

        stepCount.textContent = "0 ขั้น";

        totalPrice.textContent = "—";

        urgentFeeRow.hidden = true;

        urgentFeeAmount.textContent = "฿0";

        return;

    }


    const routeKey = current + "|" + target;


    // อัปเดตรูปและรายการราคาเฉพาะเมื่อแรงค์เปลี่ยน

    if (routeKey !== lastRouteKey) {


        updateRankDisplay("current", current);

        updateRankDisplay("target", target);


        const fragment =
            document.createDocumentFragment();


        for (const row of quote.rows) {

            fragment.appendChild(
                createPriceRow(row)
            );

        }


        priceList.replaceChildren(fragment);


        stepCount.textContent =
            quote.steps + " ขั้น";


        lastRouteKey = routeKey;

    }


    // แสดงค่าบริการงานเร่ง

    urgentFeeRow.hidden = !isUrgent;


    urgentFeeAmount.textContent =

        quote.requiresQuote

        ? "สอบถามร้าน"

        : "+" + formatPrice(quote.urgentFee);


    // แสดงราคารวมสุดท้าย

    totalPrice.textContent =

        quote.requiresQuote

        ? "สอบถามราคา"

        : formatPrice(quote.total);

}


// =========================================================
// 13. เอฟเฟกต์แรงค์ปัจจุบัน
//
// ใช้แสงเรืองและประกายดาวสองดวง
// ไม่อลังการเท่าฝั่งแรงค์ที่ต้องการ
//
// เอฟเฟกต์ควบคุมด้วย style.css
// =========================================================

let currentEffectTimer;


function reducedMotion() {

    return window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;

}


function playCurrentEffect() {

    const card = displays.current.card;


    // ล้างเอฟเฟกต์เก่าเมื่อกดเปลี่ยนแรงค์ซ้ำ

    clearTimeout(currentEffectTimer);

    card.classList.remove("soft-glow");


    // รองรับผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว

    if (reducedMotion()) {

        return;

    }


    // เริ่มแอนิเมชันใหม่

    void card.offsetWidth;

    card.classList.add("soft-glow");


    // ลบเอฟเฟกต์หลังเล่นจบ

    currentEffectTimer = setTimeout(() => {

        card.classList.remove("soft-glow");

    }, 1250);

}


// =========================================================
// 14. เอฟเฟกต์แรงค์ที่ต้องการ
//
// RANK ASCENSION
//
// - แสงระเบิดพลังงาน
// - วงแหวนพลังงาน 2 ชั้น
// - ประกายดาว
// - ผีเสื้อ
// - สีเปลี่ยนตามแรงค์
//
// ลดจำนวนประกายบนมือถือ
// และลบเอฟเฟกต์เมื่อเล่นเสร็จ
// =========================================================

let targetEffectTimer;


function playRankEffect() {

    const card = displays.target.card;


    // ลบ Timer และเอฟเฟกต์เดิม

    clearTimeout(targetEffectTimer);


    card.querySelectorAll(".rank-burst")

        .forEach(effect => effect.remove());


    card.classList.remove("power-up");


    if (reducedMotion()) {

        return;

    }


    // เริ่มแอนิเมชันของกรอบแรงค์

    void card.offsetWidth;

    card.classList.add("power-up");


    // สร้างกล่องสำหรับเอฟเฟกต์

    const effect =
        document.createElement("div");

    effect.className = "rank-burst";

    effect.setAttribute("aria-hidden", "true");


    // แสงระเบิดพลังงาน

    const flash =
        document.createElement("div");

    flash.className = "rank-flash";

    effect.appendChild(flash);


    // วงแหวนพลังงาน 2 ชั้น

    for (let i = 0; i < 2; i++) {

        const ring =
            document.createElement("div");

        ring.className = "magic-ring";


        ring.style.animationDelay =
            i * 0.12 + "s";


        effect.appendChild(ring);

    }


    // จำนวนประกาย
    // มือถือ 14 ดวง / คอมพิวเตอร์ 26 ดวง

    const particleCount =

        window.innerWidth <= 600

        ? settings.targetParticlesMobile

        : settings.targetParticlesDesktop;


    // รูปแบบประกายดาวและผีเสื้อ

    const symbols = [

        "✦",

        "✧",

        "⋆",

        "✶",

        "🦋"

    ];


    for (let i = 0; i < particleCount; i++) {


        const particle =
            document.createElement("span");


        particle.className = "magic-particle";


        particle.textContent =
            symbols[i % symbols.length];


        // ทิศทางและระยะการกระจาย

        const angle =
            Math.PI * 2 * i / particleCount;


        const distance =
            50 + Math.random() * 100;


        particle.style.setProperty(

            "--x",

            Math.cos(angle) * distance + "px"

        );


        particle.style.setProperty(

            "--y",

            Math.sin(angle) * distance + "px"

        );


        // การหมุนของประกาย

        particle.style.setProperty(

            "--rotation",

            Math.random() * 240 - 120 + "deg"

        );


        // ขนาดประกายแบบสุ่ม

        particle.style.setProperty(

            "--particle-size",

            10 + Math.random() * 17 + "px"

        );


        // ระยะเวลาแสดงผล

        particle.style.setProperty(

            "--particle-duration",

            0.7 + Math.random() * 0.4 + "s"

        );


        // เวลาหน่วงของแต่ละประกาย

        particle.style.setProperty(

            "--particle-delay",

            Math.random() * 0.15 + "s"

        );


        effect.appendChild(particle);

    }


    // แสดงเอฟเฟกต์บนการ์ดแรงค์

    card.appendChild(effect);


    // ลบเอฟเฟกต์หลังจบ 1.4 วินาที
    // ป้องกันเอฟเฟกต์สะสมจนเว็บไซต์หน่วง

    targetEffectTimer = setTimeout(() => {

        effect.remove();

        card.classList.remove("power-up");

    }, 1400);

}


// =========================================================
// 15. ตั้งค่าข้อมูลร้านบนเว็บไซต์
//
// ชื่อร้าน ช่องทางติดต่อ
// โปรโมชั่น และเงื่อนไขบริการ
// =========================================================

function loadShopSettings() {


    document.title = settings.shopName;


    byId("shop-name").textContent =
        settings.shopName;


    byId("contact-button").href =
        settings.discord;


    byId("notice").textContent =
        settings.notice;


    discountMessage.textContent =
        settings.discountMessage;


    discountMessage.hidden = false;

}


// =========================================================
// 16. ตรวจจับการเปลี่ยนแรงค์และงานเร่ง
//
// ฝั่งปัจจุบัน: เอฟเฟกต์เบา
// ฝั่งเป้าหมาย: เอฟเฟกต์จัดเต็ม
// งานเร่ง: อัปเดตเฉพาะราคา
//
// ทุกเหตุการณ์จะถูกสร้างเพียงครั้งเดียว
// =========================================================

function bindEvents() {


    // เมื่อเปลี่ยนแรงค์ปัจจุบัน

    currentSelect.addEventListener(

        "change",

        () => {

            loadTargetRanks();

            calculatePrice();

            playCurrentEffect();

        }

    );


    // เมื่อเปลี่ยนแรงค์ที่ต้องการ

    targetSelect.addEventListener(

        "change",

        () => {

            calculatePrice();

            playRankEffect();

        }

    );


    // เมื่อเลือกหรือยกเลิกงานเร่ง

    urgentService.addEventListener(

        "change",

        calculatePrice

    );

}


// =========================================================
// 17. เริ่มต้นระบบเว็บไซต์
//
// โหลดข้อมูลร้าน
// โหลดรูปแรงค์ล่วงหน้า
// สร้างตัวเลือกแรงค์
// เปิดระบบคำนวณราคา
// =========================================================

function initialize() {


    // โหลดชื่อร้านและข้อความ

    loadShopSettings();


    // โหลดรูปแรงค์ทั้งหมดล่วงหน้า

    preloadRankImages();


    // สร้างตัวเลือกแรงค์

    loadCurrentRanks();

    loadTargetRanks(settings.defaultTarget);


    // ไม่เลือกงานเร่งเป็นค่าเริ่มต้น

    urgentService.checked = false;


    // เปิดให้เลือกแรงค์ได้

    currentSelect.disabled = false;

    targetSelect.disabled = false;


    // เปิดระบบตรวจจับเหตุการณ์

    bindEvents();


    // คำนวณราคาเริ่มต้น

    calculatePrice();

}


// เริ่มทำงานเมื่อ HTML พร้อม

initialize();


// =========================================
// WELCOME POPUP SYSTEM
// แสดงครั้งเดียวต่อแท็บ
// =========================================

(function () {

    const popup =
        document.getElementById("welcome-popup");

    const enterButton =
        document.getElementById("welcome-enter");

    const copyButton =
        document.getElementById("welcome-copy");

    const status =
        document.getElementById("welcome-status");

    const urlInput =
        document.getElementById("welcome-url");

    const shopURL =
        "https://boostrankvlr.github.io/store";


    // ป้องกันข้อผิดพลาดหาก HTML ยังไม่ครบ

    if (
        !popup ||
        !enterButton ||
        !copyButton ||
        !status ||
        !urlInput
    ) {

        return;

    }


    // ตรวจสอบว่าเคยแสดง Popup แล้วหรือยัง

    let alreadySeen = false;

    try {

        alreadySeen =
            sessionStorage.getItem("welcomeSeen") === "true";

    } catch (error) {

        // ยังสามารถเปิดเว็บไซต์ต่อได้

    }


    // เปิด Popup

    if (!alreadySeen) {

        try {

            popup.showModal();

        } catch (error) {

            popup.setAttribute("open", "");

            popup.classList.add("welcome-fallback");

        }

        document.body.classList.add("welcome-open");

    }


    // เมื่อเข้าสู่เว็บไซต์

    function finishWelcome() {

        document.body.classList.remove("welcome-open");

        try {

            sessionStorage.setItem("welcomeSeen", "true");

        } catch (error) {

            // ไม่กระทบระบบคำนวณราคา

        }

    }


    // ปุ่มเข้าสู่หน้าคำนวณราคา

    enterButton.addEventListener("click", function () {

// =========================================
// เอฟเฟกต์ก่อนปิด Welcome Popup
// =========================================

function closeWelcomeAnimated() {

    // ป้องกันการกดซ้ำระหว่างแสดงเอฟเฟกต์

    if (popup.classList.contains("welcome-closing")) {

        return;

    }


    // ฟังก์ชันปิด Popup

    function closePopup() {

        if (typeof popup.close === "function") {

            popup.close();

        } else {

            popup.removeAttribute("open");

        }

        popup.classList.remove("welcome-closing");

        finishWelcome();

    }


    // หากผู้ใช้ตั้งค่าลดการเคลื่อนไหว

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        closePopup();

        return;

    }


    // เริ่มเอฟเฟกต์ปิด

    popup.classList.add("welcome-closing");


    let finished = false;


    function finishAnimation(event) {

        if (
            event &&
            (
                event.target !== popup ||
                event.animationName !== "mysticPopupExit"
            )
        ) {

            return;

        }

        if (finished) return;

        finished = true;

        popup.removeEventListener(
            "animationend",
            finishAnimation
        );

        closePopup();

    }


    // ปิด Popup หลังเอฟเฟกต์จบ

    popup.addEventListener(
        "animationend",
        finishAnimation
    );


    // ระบบสำรองกรณีเบราว์เซอร์ไม่เล่นเอฟเฟกต์

    setTimeout(function () {

        finishAnimation();

    }, 550);

}


// ปุ่มเข้าสู่หน้าคำนวณราคา

enterButton.addEventListener(
    "click",
    closeWelcomeAnimated
);


// รองรับการกด Escape

popup.addEventListener("cancel", function (event) {

    event.preventDefault();

    closeWelcomeAnimated();

});

        finishWelcome();

    });


    // รองรับการปิดด้วยปุ่ม Escape

    popup.addEventListener("close", finishWelcome);


    // ปุ่มคัดลอกลิงก์

    copyButton.addEventListener("click", async function () {

        try {

            await navigator.clipboard.writeText(shopURL);

            status.textContent =
                "✓ คัดลอกลิงก์แล้ว นำไปเปิดใน Safari หรือ Chrome ได้เลย";

        } catch (error) {

            urlInput.hidden = false;

            urlInput.focus();

            urlInput.select();

            status.textContent =
                "กดค้างที่ลิงก์เพื่อคัดลอกด้วยตนเอง";

        }

    });

})();


// =========================================
// OPEN BROWSER SYSTEM
// เปิดเว็บไซต์ผ่าน Google Chrome
// =========================================

(function () {

    const chromeButton =
        document.getElementById("open-chrome");

    if (!chromeButton) return;


    const shopURL =
        "https://boostrankvlr.github.io/store/";

    const userAgent = navigator.userAgent;


    // ตรวจสอบ iPhone และ iPad

    const isiOS =
        /iPhone|iPad|iPod/i.test(userAgent) ||
        (
            navigator.platform === "MacIntel" &&
            navigator.maxTouchPoints > 1
        );


    // ตรวจสอบ Android

    const isAndroid =
        /Android/i.test(userAgent);


    // เปิด Chrome บน iPhone / iPad

    if (isiOS) {

        chromeButton.href =
            "googlechromes://boostrankvlr.github.io/store/";

        chromeButton.target = "_self";

    }


    // เปิด Chrome บน Android

    else if (isAndroid) {

        chromeButton.href =

            "intent://boostrankvlr.github.io/store/" +

            "#Intent;" +

            "scheme=https;" +

            "package=com.android.chrome;" +

            "S.browser_fallback_url=" +

            encodeURIComponent(shopURL) +

            ";end";

        chromeButton.target = "_self";

    }


    // คอมพิวเตอร์หรืออุปกรณ์อื่น

    else {

        chromeButton.href = shopURL;

        chromeButton.target = "_blank";

    }

})();
