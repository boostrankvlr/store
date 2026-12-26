// =====================================================
// BOOST RANK VALORANT BY PHATCHUU
// SMOOTH & STABLE VERSION
// =====================================================

"use strict";


// =====================================================
// 01. ตารางราคาบูสแรงค์
// ปรับราคาได้จากส่วนนี้
// =====================================================

const prices = {

    "Iron 1": 25,
    "Iron 2": 30,
    "Iron 3": 35,

    "Bronze 1": 40,
    "Bronze 2": 45,
    "Bronze 3": 60,

    "Silver 1": 65,
    "Silver 2": 70,
    "Silver 3": 75,

    "Gold 1": 80,
    "Gold 2": 85,
    "Gold 3": 90,

    "Platinum 1": 95,
    "Platinum 2": 105,
    "Platinum 3": 115,

    "Diamond 1": 150,
    "Diamond 2": 200,
    "Diamond 3": 250,

    "Ascendant 1": 300,
    "Ascendant 2": 350,
    "Ascendant 3": 400,

    "Immortal 1": 400,
    "Immortal 2": 500,
    "Immortal 3": 600

};


// =====================================================
// 02. ตั้งค่าข้อมูลร้าน
// =====================================================

const settings = {

    shopName: "Boost Rank Valorant by Phatchuu",

    discord: "https://discord.gg/twYHKVTC",

    // งานเร่ง 20%

    urgentRate: 0.20,

    // โปรโมชั่นร้าน

    discountMessage: "ยิ่งบูสเยอะ",

    // เงื่อนไขบริการ

    notice:
        "กรณี ELO ไม่ดี แพ้มาเยอะ ชนะได้แต้มน้อย แพ้เสียแต้มเยอะ อาจมีส่วนต่างเล็กน้อยและใช้เวลานานขึ้น",

    // แรงค์เริ่มต้น

    defaultCurrent: "Iron 1",

    defaultTarget: "Iron 2",

    // จำนวนประกายเอฟเฟกต์

    targetParticlesDesktop: 26,

    targetParticlesMobile: 12

};


// =====================================================
// 03. จัดเรียงแรงค์ทั้งหมด
// =====================================================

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


// =====================================================
// 04. สีประจำแรงค์
// =====================================================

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


// =====================================================
// 05. รูปภาพแรงค์จาก GitHub
// =====================================================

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


const radiantFallbackPath = "./Radaint.png";


// =====================================================
// 06. เชื่อมองค์ประกอบ HTML
// =====================================================

const byId = id => document.getElementById(id);


const currentSelect = byId("current-rank");

const targetSelect = byId("target-rank");

const urgentService = byId("urgent-service");

const priceList = byId("price-list");

const totalPrice = byId("total-price");

const stepCount = byId("step-count");

const discountMessage = byId("discount-message");

const urgentFeeRow = byId("urgent-fee-row");

const urgentFeeAmount = byId("urgent-fee");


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


// =====================================================
// 07. ระบบจัดรูปแบบข้อมูล
// =====================================================

function getTier(rank) {

    return rank.split(" ")[0];

}


function formatPrice(price) {

    return "฿" + price.toLocaleString("th-TH", {

        minimumFractionDigits: 0,

        maximumFractionDigits: 2

    });

}


// =====================================================
// 08. ระบบคำนวณราคาบูส

// คิดตามแรงค์ที่เลื่อนขึ้นไปถึง
// Diamond 3 → Ascendant 1 = 300 บาท
// =====================================================

function getQuote(currentRank, targetRank, isUrgent) {

    const start = ranks.indexOf(currentRank);

    const end = ranks.indexOf(targetRank);


    if (start < 0 || end <= start) {

        return null;

    }


    const rows = [];

    let subtotalSatang = 0;

    let requiresQuote = false;


    for (let i = start; i < end; i++) {

        const fromRank = ranks[i];

        const toRank = ranks[i + 1];

        const listed = prices[toRank];


        const price =

            toRank === "Radiant" ||

            !Number.isFinite(listed) ||

            listed < 0

            ? null

            : listed;


        rows.push({

            fromRank,

            toRank,

            price

        });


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


// =====================================================
// 09. สร้างตัวเลือกแรงค์
// =====================================================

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


function loadCurrentRanks() {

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


function loadTargetRanks(
    preferred = targetSelect.value
) {

    const currentIndex =
        ranks.indexOf(currentSelect.value);


    const available =
        ranks.slice(currentIndex + 1);


    buildOptions(targetSelect, available);


    targetSelect.value =

        available.includes(preferred)

        ? preferred

        : available[0];

}


// =====================================================
// 10. ระบบโหลดรูปแรงค์แบบประหยัดหน่วยความจำ

// ไม่โหลดรูปแรงค์ทั้ง 9 รูปพร้อมกัน
// เก็บรูปที่เพิ่งใช้งานไว้สูงสุด 4 รายการ
// =====================================================

const rankImageCache = new Map();


function preloadRankImages(tier = "Iron") {


    // ใช้รูปที่โหลดไว้แล้ว

    if (rankImageCache.has(tier)) {

        const entry = rankImageCache.get(tier);

        rankImageCache.delete(tier);

        rankImageCache.set(tier, entry);

        return entry;

    }


    const path = rankImages[tier];

    if (!path) return;


    const picture = new Image();

    picture.decoding = "async";


    const entry = {

        picture,

        ready: null,

        loaded: false

    };


    let triedFallback = false;


    entry.ready = new Promise(resolve => {


        picture.onload = () => {

            entry.loaded =
                picture.naturalWidth > 0;

            resolve(entry.loaded);

        };


        picture.onerror = () => {


            if (
                tier === "Radiant" &&
                !triedFallback
            ) {

                triedFallback = true;

                picture.src = radiantFallbackPath;

                return;

            }


            entry.loaded = false;

            if (rankImageCache.get(tier) === entry) {

                rankImageCache.delete(tier);

            }

            resolve(false);

        };


    });


    rankImageCache.set(tier, entry);


    // จำกัดจำนวนรูปที่เก็บไว้

    if (rankImageCache.size > 4) {

        rankImageCache.delete(

            rankImageCache.keys().next().value

        );

    }


    picture.src = path;

    return entry;

}


// =====================================================
// 11. ระบบเปลี่ยนรูปแรงค์
// ป้องกันรูปผิดแรงค์เมื่อกดเลือกเร็ว ๆ
// =====================================================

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


    name.textContent = rank.toUpperCase();

    image.alt = rank;

    fallback.textContent = tier.toUpperCase();


    // เปลี่ยนสีตามแรงค์

    card.style.setProperty(

        "--rank-color",

        rankColors[tier] || "#C58BFF"

    );


    // หากเป็นรูปแรงค์เดิม ไม่โหลดซ้ำ

    if (

        image.dataset.tier === tier &&

        !image.hidden &&

        image.naturalWidth > 0

    ) {

        fallback.hidden = true;

        return;

    }


    // ใช้รูปต้นฉบับหากโหลดเสร็จแล้ว

    if (

        image.getAttribute("src") === rankImages[tier] &&

        image.complete &&

        image.naturalWidth > 0

    ) {

        image.dataset.tier = tier;

        image.hidden = false;

        fallback.hidden = true;

        return;

    }


    // โหลดเฉพาะรูปแรงค์ที่เลือก

    const cached = preloadRankImages(tier);


    function showImage() {


        // ป้องกันรูปเก่ากลับมาแสดงผิดแรงค์

        if (display.requestId !== requestId) {

            return;

        }


        if (image.src !== cached.picture.src) {

            image.src = cached.picture.src;

        }


        image.dataset.tier = tier;

        image.hidden = false;

        fallback.hidden = true;

    }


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


    // แสดงชื่อแรงค์ชั่วคราวระหว่างโหลดรูป

    image.hidden = true;

    fallback.hidden = false;


    cached?.ready.then(success => {

        if (success) {

            showImage();

        }

    });

}


// =====================================================
// 12. สร้างรายการราคาต่อขั้น
// =====================================================

function createPriceRow({

    fromRank,

    toRank,

    price

}) {


    const row = document.createElement("div");

    row.className = "price-row";


    const nameContainer =
        document.createElement("div");

    nameContainer.className = "step-name";


    // รูปแรงค์ขนาดเล็ก

    const icon = document.createElement("img");

    icon.className = "step-icon";

    icon.alt = "";

    icon.decoding = "async";

    icon.loading = "lazy";


    icon.onerror = () => {

        icon.hidden = true;

    };


    const tier = getTier(fromRank);

    const cached = rankImageCache.get(tier);


    icon.src = cached?.loaded

        ? cached.picture.src

        : rankImages[tier];


    const label = document.createElement("span");

    label.textContent =

        fromRank + " → " + toRank;


    nameContainer.append(icon, label);


    const amount = document.createElement("span");

    amount.className = "step-price";


    amount.textContent = price === null

        ? "สอบถามร้าน"

        : formatPrice(price);


    row.append(nameContainer, amount);


    return row;

}


// =====================================================
// 13. อัปเดตราคารวม
// ไม่สร้างรูปใหม่เมื่อกดงานเร่ง
// =====================================================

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


    discountMessage.hidden = false;

    discountMessage.textContent =
        settings.discountMessage;


    // กรณีเลือกแรงค์ไม่ถูกต้อง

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


    // เปลี่ยนรายการต่อเมื่อเปลี่ยนแรงค์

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


    // งานเร่ง

    urgentFeeRow.hidden = !isUrgent;


    urgentFeeAmount.textContent =

        quote.requiresQuote

        ? "สอบถามร้าน"

        : "+" + formatPrice(quote.urgentFee);


    // ราคารวมทั้งหมด

    totalPrice.textContent =

        quote.requiresQuote

        ? "สอบถามราคา"

        : formatPrice(quote.total);

}


// =====================================================
// 14. รองรับผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว
// =====================================================

function reducedMotion() {

    return Boolean(

        window.matchMedia &&

        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

    );

}


// =====================================================
// 15. เอฟเฟกต์แรงค์ปัจจุบัน
// แสงเรืองแบบเบา ๆ
// =====================================================

let currentEffectTimer;


function playCurrentEffect() {

    const card = displays.current.card;


    clearTimeout(currentEffectTimer);


    card.classList.remove("soft-glow");


    if (reducedMotion()) {

        return;

    }


    void card.offsetWidth;


    card.classList.add("soft-glow");


    currentEffectTimer = setTimeout(() => {

        card.classList.remove("soft-glow");

    }, 1250);

}


// =====================================================
// 16. เอฟเฟกต์แรงค์เป้าหมาย
// ประกายดาว วงแหวน และผีเสื้อ
// =====================================================

let targetEffectTimer;


function playRankEffect() {

    const card = displays.target.card;


    clearTimeout(targetEffectTimer);


    // ลบเอฟเฟกต์เก่าก่อนสร้างใหม่

    card.querySelectorAll(".rank-burst")

        .forEach(effect => effect.remove());


    card.classList.remove("power-up");


    if (reducedMotion()) {

        return;

    }


    void card.offsetWidth;


    card.classList.add("power-up");


    const effect = document.createElement("div");

    effect.className = "rank-burst";

    effect.setAttribute("aria-hidden", "true");


    // แสงแฟลช

    const flash = document.createElement("div");

    flash.className = "rank-flash";

    effect.appendChild(flash);


    // วงแหวนเวทมนตร์

    for (let i = 0; i < 2; i++) {


        const ring = document.createElement("div");

        ring.className = "magic-ring";

        ring.style.animationDelay =

            i * 0.12 + "s";


        effect.appendChild(ring);

    }


    // ลดจำนวนอนุภาคบนมือถือ

    const particleCount =

        window.innerWidth <= 600

        ? settings.targetParticlesMobile

        : settings.targetParticlesDesktop;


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


        particle.style.setProperty(

            "--rotation",

            Math.random() * 240 - 120 + "deg"

        );


        particle.style.setProperty(

            "--particle-size",

            10 + Math.random() * 17 + "px"

        );


        particle.style.setProperty(

            "--particle-duration",

            0.7 + Math.random() * 0.4 + "s"

        );


        particle.style.setProperty(

            "--particle-delay",

            Math.random() * 0.15 + "s"

        );


        effect.appendChild(particle);

    }


    card.appendChild(effect);


    // ลบเอฟเฟกต์เมื่อเล่นเสร็จ

    targetEffectTimer = setTimeout(() => {

        effect.remove();

        card.classList.remove("power-up");

    }, 1400);

}


// =====================================================
// 17. โหลดข้อมูลร้าน
// =====================================================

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


// =====================================================
// 18. ตรวจจับการเปลี่ยนแรงค์และงานเร่ง
// =====================================================

function bindEvents() {


    // เปลี่ยนแรงค์ปัจจุบัน

    currentSelect.addEventListener(

        "change",

        () => {

            loadTargetRanks();

            calculatePrice();

            playCurrentEffect();

        }

    );


    // เปลี่ยนแรงค์เป้าหมาย

    targetSelect.addEventListener(

        "change",

        () => {

            calculatePrice();

            playRankEffect();

        }

    );


    // เปิดหรือปิดงานเร่ง

    urgentService.addEventListener(

        "change",

        calculatePrice

    );

}


// =====================================================
// 19. เริ่มต้นระบบคำนวณราคา
// =====================================================

function initialize() {


    loadShopSettings();


    // โหลดรูป Iron เริ่มต้นเท่านั้น

    preloadRankImages();


    loadCurrentRanks();


    loadTargetRanks(settings.defaultTarget);


    // ไม่เลือกงานเร่งเป็นค่าเริ่มต้น

    urgentService.checked = false;


    currentSelect.disabled = false;

    targetSelect.disabled = false;


    bindEvents();


    calculatePrice();

}


initialize();


// =====================================================
// 20. WELCOME POPUP SYSTEM
// Mystic Entrance & Exit Animation
// =====================================================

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


    // ป้องกันข้อผิดพลาดหาก HTML ไม่ครบ

    if (

        !popup ||

        !enterButton ||

        !copyButton ||

        !status ||

        !urlInput

    ) {

        return;

    }


    // =========================================
    // 21. ตรวจสอบสถานะ Popup
    // แสดงครั้งเดียวต่อแท็บ
    // =========================================

    let alreadySeen = false;


    try {

        alreadySeen =

            sessionStorage.getItem("welcomeSeen") === "true";


    } catch (error) {

        // ยังสามารถใช้งานเว็บไซต์ได้

    }


    // =========================================
    // 22. บันทึกสถานะเมื่อปิด Popup
    // =========================================

    function finishWelcome() {


        document.body.classList.remove("welcome-open");


        try {

            sessionStorage.setItem(

                "welcomeSeen",

                "true"

            );


        } catch (error) {

            // ไม่กระทบระบบคำนวณราคา

        }

    }


    // =========================================
    // 23. เอฟเฟกต์ตอนปิด Popup
    // =========================================

    function closeWelcomeAnimated() {


        // ป้องกันการกดซ้ำ

        if (

            !popup.hasAttribute("open") ||

            popup.classList.contains("welcome-closing")

        ) {

            return;

        }


        let finished = false;

        let exitTimer;


        function finishAnimation(event) {


            // รอให้เอฟเฟกต์ปิด Popup จบจริง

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


            clearTimeout(exitTimer);


            popup.removeEventListener(

                "animationend",

                finishAnimation

            );


            // ปิด Popup

            if (typeof popup.close === "function") {

                popup.close();

            } else {

                popup.removeAttribute("open");

            }


            popup.classList.remove("welcome-closing");


            finishWelcome();

        }


        // รองรับการตั้งค่าลดการเคลื่อนไหว

        if (

            window.matchMedia &&

            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches

        ) {

            finishAnimation();

            return;

        }


        // เล่นแอนิเมชันปิด

        popup.classList.add("welcome-closing");

        popup.classList.add("welcome-closing");

enterButton.textContent =
    "✦ กำลังเข้าสู่หน้าคำนวณราคา...";

enterButton.disabled = true;


        popup.addEventListener(

            "animationend",

            finishAnimation

        );


        // ระบบสำรอง ป้องกัน Popup ค้าง

        exitTimer = setTimeout(

            finishAnimation,

            550

        );

    }


// =========================================
// รองรับการกดครั้งเดียว
// ทั้งคอมพิวเตอร์และมือถือ
// =========================================

// รองรับการคลิกปกติ

enterButton.addEventListener(
    "click",
    closeWelcomeAnimated
);


// รองรับการสัมผัสหน้าจอมือถือ

enterButton.addEventListener(
    "pointerup",
    function (event) {

        if (event.pointerType !== "touch") return;

        const rect =
            enterButton.getBoundingClientRect();

        if (
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom
        ) {

            closeWelcomeAnimated();

        }

    }
);


    // รองรับการกด Escape

    popup.addEventListener(

        "cancel",

        function (event) {

            event.preventDefault();

            closeWelcomeAnimated();

        }

    );


    popup.addEventListener(

        "close",

        finishWelcome

    );


    // =========================================
    // 25. ปุ่มคัดลอกลิงก์เว็บไซต์
    // ไม่เปิดแอปภายนอก
    // =========================================

    copyButton.addEventListener(

        "click",

        async function () {


            try {


                await navigator.clipboard.writeText(

                    shopURL

                );


                status.textContent =

                    "✓ คัดลอกลิงก์แล้ว นำไปเปิดใน Safari หรือ Chrome ได้เลย";


            } catch (error) {


                // กรณีคัดลอกอัตโนมัติไม่ได้

                urlInput.hidden = false;


                urlInput.focus();


                urlInput.select();


                status.textContent =

                    "กดค้างที่ลิงก์เพื่อคัดลอกด้วยตนเอง";

            }

        }

    );


    // =========================================
    // 26. เปิด Welcome Popup อัตโนมัติ
    // =========================================

    if (!alreadySeen) {


        try {


            popup.showModal();


        } catch (error) {


            // รองรับเบราว์เซอร์ที่ไม่มี showModal

            popup.setAttribute(

                "open",

                ""

            );


            popup.classList.add(

                "welcome-fallback"

            );

        }


        document.body.classList.add(

            "welcome-open"

        );

    }


})();
