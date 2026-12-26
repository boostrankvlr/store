
// =======================================
// BOOST RANK VALORANT BY PHATCHUU
// ระบบคำนวณราคาบูสแรงค์
// =======================================


// =======================================
// 01. กำหนดราคาบูสแรงค์ทั้งหมด
//
// หากต้องการเปลี่ยนราคาในอนาคต
// สามารถแก้ตัวเลขในส่วนนี้ได้เลย
// =======================================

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

};


// =======================================
// 02. การตั้งค่าร้าน
// สามารถเปลี่ยนข้อความได้จากตรงนี้
// =======================================

const settings = {

    shopName: "Boost Rank Valorant by Phatchuu",

    discord: "https://discord.gg/twYHKVTC",

    // มากกว่า 4 ขั้น ให้สอบถามส่วนลด

    discountSteps: 4,

discountMessage:
    "ยิ่งบูสเยอะ ยิ่งคุ้ม",

    notice:
        "กรณี ELO ไม่ดี แพ้มาเยอะ ชนะได้แต้มน้อย แพ้เสียแต้มเยอะ อาจมีส่วนต่างเล็กน้อยและใช้เวลานานขึ้น"

};


// =======================================
// 03. เรียงลำดับแรงค์ทั้งหมด
// ห้ามสลับลำดับ เพราะใช้คำนวณราคา
// =======================================

const ranks = [

    "Iron 1",
    "Iron 2",
    "Iron 3",

    "Bronze 1",
    "Bronze 2",
    "Bronze 3",

    "Silver 1",
    "Silver 2",
    "Silver 3",

    "Gold 1",
    "Gold 2",
    "Gold 3",

    "Platinum 1",
    "Platinum 2",
    "Platinum 3",

    "Diamond 1",
    "Diamond 2",
    "Diamond 3",

    "Ascendant 1",
    "Ascendant 2",
    "Ascendant 3",

    "Immortal 1",
    "Immortal 2",
    "Immortal 3",

    "Radiant"

];


// =======================================
// 04. สีเรืองแสงของแต่ละแรงค์
// สามารถปรับสีได้ตามต้องการ
// =======================================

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


// =======================================
// 05. ตำแหน่งไฟล์รูปแรงค์
//
// ใช้ชื่อไฟล์ตรงกับที่อัปโหลดใน GitHub
// ไม่ต้องสร้างโฟลเดอร์เพิ่ม
// =======================================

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


// =======================================
// 06. เชื่อมกับส่วนต่าง ๆ ใน index.html
// =======================================

const currentSelect =
    document.getElementById("current-rank");

const targetSelect =
    document.getElementById("target-rank");

const priceList =
    document.getElementById("price-list");

const totalPrice =
    document.getElementById("total-price");

const stepCount =
    document.getElementById("step-count");

const discountMessage =
    document.getElementById("discount-message");


// =======================================
// 07. แยกชื่อระดับแรงค์
//
// ตัวอย่าง Diamond 2 จะได้ Diamond
// =======================================

function getTier(rank) {

    return rank.split(" ")[0];

}


// =======================================
// 08. จัดรูปแบบแสดงราคา
// =======================================

function formatPrice(price) {

    return "฿" + price.toLocaleString("th-TH");

}


// =======================================
// 09. สร้างตัวเลือกแรงค์
// =======================================

function addOption(select, rank) {

    const option =
        document.createElement("option");

    option.value = rank;

    option.textContent = rank;

    select.appendChild(option);

}


// =======================================
// 10. สร้างรายการแรงค์ปัจจุบัน
// =======================================

function loadCurrentRanks() {

    currentSelect.replaceChildren();

    // ไม่ให้เลือก Radiant เป็นแรงค์เริ่มต้น
    // เพราะเป็นแรงค์สูงสุด

    ranks.slice(0, -1).forEach(rank => {

        addOption(currentSelect, rank);

    });

    // แรงค์เริ่มต้นเมื่อเปิดเว็บไซต์

    currentSelect.value = "Iron 1";

}


// =======================================
// 11. สร้างรายการแรงค์ปลายทาง
//
// แสดงเฉพาะแรงค์ที่สูงกว่าแรงค์ปัจจุบัน
// =======================================

function loadTargetRanks() {

    const previousTarget = targetSelect.value;

    const currentIndex =
        ranks.indexOf(currentSelect.value);

    const availableRanks =
        ranks.slice(currentIndex + 1);

    targetSelect.replaceChildren();

    availableRanks.forEach(rank => {

        addOption(targetSelect, rank);

    });

    // ถ้าแรงค์เดิมยังเลือกได้ ให้ใช้ค่าเดิม

    if (availableRanks.includes(previousTarget)) {

        targetSelect.value = previousTarget;

    } else {

        targetSelect.value = availableRanks[0];

    }

}


// =======================================
// 12. เปลี่ยนรูปแรงค์และสีเรืองแสง
// =======================================


// =======================================
// 12. โหลดรูปแรงค์ล่วงหน้า
// ลดอาการกระพริบและการโหลดซ้ำ
// =======================================

const rankImageCache = new Map();

function preloadRankImages() {

    Object.entries(rankImages).forEach(([tier, src]) => {

        const picture = new Image();

        const entry = {
            picture: picture,
            ready: null
        };

        let usedFallback = false;

        entry.ready = new Promise(resolve => {

            picture.onload = async function () {

                try {
                    await picture.decode();
                } catch (error) {
                    // ยังสามารถแสดงภาพที่โหลดสำเร็จได้
                }

                resolve(true);

            };

            picture.onerror = function () {

                // รองรับชื่อ Radiant ที่สะกดไว้เดิม

                if (tier === "Radiant" && !usedFallback) {

                    usedFallback = true;

                    picture.src = "./Radaint.png";

                    return;

                }

                resolve(false);

            };

        });

        rankImageCache.set(tier, entry);

        picture.src = src;

    });

}

// โหลดรูปทุกแรงค์ทันทีเมื่อเปิดเว็บไซต์

preloadRankImages();


// =======================================
// เปลี่ยนรูปแรงค์โดยไม่โหลดซ้ำ
// =======================================

function updateRankDisplay(type, rank) {

    const tier = getTier(rank);

    const card =
        document.getElementById(type + "-card");

    const image =
        document.getElementById(type + "-icon");

    const name =
        document.getElementById(type + "-name");

    const fallback =
        document.getElementById(type + "-fallback");


    // อัปเดตชื่อและสีแรงค์ทันที

    name.textContent = rank.toUpperCase();

    card.style.setProperty(
        "--rank-color",
        rankColors[tier]
    );

    card.dataset.requestedTier = tier;


    // ถ้าเป็นรูปแรงค์เดิม ไม่ต้องเปลี่ยนรูปซ้ำ
    // เช่น Diamond 1 เปลี่ยนเป็น Diamond 2

    if (
        image.dataset.tier === tier &&
        image.naturalWidth > 0 &&
        !image.hidden
    ) {

        return;

    }


    const cached = rankImageCache.get(tier);

    function showImage() {

        // ป้องกันปัญหารูปผิดแรงค์เมื่อกดเร็ว ๆ

        if (card.dataset.requestedTier !== tier) {
            return;
        }

        image.src = cached.picture.src;

        image.alt = rank;

        image.dataset.tier = tier;

        image.hidden = false;

        fallback.hidden = true;

    }


    // รูปที่โหลดเสร็จแล้วจะแสดงทันที

    if (
        cached &&
        cached.picture.complete &&
        cached.picture.naturalWidth > 0
    ) {

        showImage();

        return;

    }


    // ถ้ายังโหลดไม่เสร็จ ให้แสดงชื่อแรงค์ชั่วคราว

    fallback.textContent = tier.toUpperCase();

    fallback.hidden = false;

    image.hidden = true;

    if (cached) {

        cached.ready.then(success => {

            if (success) {
                showImage();
            }

        });

    }

}



// =======================================
// 13. สร้างรายการราคาแต่ละขั้น
// =======================================

function createPriceRow(fromRank, toRank, price) {

    const row =
        document.createElement("div");

    row.className = "price-row";


    // ฝั่งชื่อแรงค์

    const nameContainer =
        document.createElement("div");

    nameContainer.className = "step-name";


    // รูปแรงค์ขนาดเล็ก

    const icon =
        document.createElement("img");

    icon.className = "step-icon";

    icon.src = rankImages[getTier(fromRank)];

    icon.alt = "";

    icon.onerror = function () {

        icon.hidden = true;

    };


    // ชื่อแรงค์ต้นทาง → ปลายทาง

    const label =
        document.createElement("span");

    label.textContent =
        fromRank + " → " + toRank;


    nameContainer.appendChild(icon);

    nameContainer.appendChild(label);


    // ฝั่งราคา

    const amount =
        document.createElement("span");

    amount.className = "step-price";

    amount.textContent =
        price === null
        ? "สอบถามร้าน"
        : formatPrice(price);


    row.appendChild(nameContainer);

    row.appendChild(amount);

    priceList.appendChild(row);

}


// =======================================
// 14. ระบบคำนวณราคาบูสแรงค์
// =======================================

function calculatePrice() {

    const currentRank = currentSelect.value;

    const targetRank = targetSelect.value;


    const startIndex =
        ranks.indexOf(currentRank);

    const endIndex =
        ranks.indexOf(targetRank);


    // ตรวจสอบความถูกต้อง

    if (
        startIndex < 0 ||
        endIndex <= startIndex
    ) {

        return;

    }


    // อัปเดตรูปแรงค์ทั้งสองฝั่ง

    updateRankDisplay("current", currentRank);

    updateRankDisplay("target", targetRank);


    // ล้างรายการราคาเดิม

    priceList.replaceChildren();


    let total = 0;

    let requiresQuote = false;


    // จำนวนขั้นทั้งหมด

    const steps = endIndex - startIndex;


    // คำนวณราคาของแรงค์ต้นทางแต่ละขั้น
    // ไม่คิดราคาแรงค์ปลายทางซ้ำ

    for (let i = startIndex; i < endIndex; i++) {

        const fromRank = ranks[i];

        const toRank = ranks[i + 1];


        // หากปลายทางเป็น Radiant
        // ให้ติดต่อร้านเพื่อสอบถามราคา

        const price =
            toRank === "Radiant"
            ? null
            : prices[toRank] ?? null;


        // แสดงรายละเอียดราคาแต่ละขั้น

        createPriceRow(
            fromRank,
            toRank,
            price
        );


        // รวมราคา

        if (price === null) {

            requiresQuote = true;

        } else {

            total += price;

        }

    }


    // แสดงจำนวนขั้น

    stepCount.textContent = steps + " ขั้น";


    // แสดงราคารวม


// =======================================
// คำนวณค่าบริการงานเร่ง +20%
// =======================================

const isUrgent =
    document.getElementById("urgent-service").checked;

// อัตราค่าบริการงานเร่ง 20%

const urgentRate = 0.20;

// คำนวณค่าบริการงานเร่ง

const urgentFee = isUrgent
    ? Math.round(total * urgentRate * 100) / 100
    : 0;

// รวมราคาบูสและค่าบริการงานเร่ง

const finalTotal = total + urgentFee;

// แสดงรายละเอียดค่าบริการ

document.getElementById("urgent-fee-row")
    .hidden = !isUrgent;

document.getElementById("urgent-fee")
    .textContent = requiresQuote
        ? "สอบถามร้าน"
        : "+" + formatPrice(urgentFee);

// แสดงราคาสุดท้าย

totalPrice.textContent =
    requiresQuote
    ? "สอบถามราคา"
    : formatPrice(finalTotal);



    // แสดงข้อความส่วนลดเมื่อเกิน 4 ขั้น

   discountMessage.hidden = false;
    discountMessage.textContent =
        settings.discountMessage;

}


// =======================================
// 15. ตั้งค่าข้อมูลร้านบนเว็บไซต์
// =======================================

function loadShopSettings() {

    document.title = settings.shopName;

    document.getElementById("shop-name")
        .textContent = settings.shopName;

    document.getElementById("contact-button")
        .href = settings.discord;

    document.getElementById("notice")
        .textContent = settings.notice;

}


// =======================================
// 16. อัปเดตอัตโนมัติเมื่อเปลี่ยนแรงค์
// =======================================

currentSelect.addEventListener(
    "change",
    function () {

        loadTargetRanks();

        calculatePrice();

    }
);

targetSelect.addEventListener(
    "change",
    function () {

        calculatePrice();

    }
);


// =======================================
// 17. เริ่มต้นระบบเมื่อเปิดเว็บไซต์
// =======================================

function initialize() {

    loadShopSettings();

    loadCurrentRanks();

    loadTargetRanks();

    // แรงค์ตัวอย่างตอนเปิดเว็บไซต์

    targetSelect.value = "Iron 2";

    currentSelect.disabled = false;

    targetSelect.disabled = false;

    calculatePrice();

}

initialize();

// ค่าบริการงานเร่ง 20%

const urgentService =
    document.getElementById("urgent-service");

urgentService.addEventListener(
    "change",
    calculatePrice
);



// =======================================
// เอฟเฟกต์พลังงานตอนเลือกแรงค์ปลายทาง
// =======================================

function playRankEffect() {

    // รองรับผู้ใช้ที่ปิดภาพเคลื่อนไหว

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }


    const card =
        document.getElementById("target-card");


    // ลบเอฟเฟกต์เก่าเมื่อกดเปลี่ยนแรงค์เร็ว ๆ

    card.querySelectorAll(".rank-burst")
        .forEach(effect => effect.remove());


    // เล่นแอนิเมชันกรอบใหม่

    card.classList.remove("power-up");

    void card.offsetWidth;

    card.classList.add("power-up");


    // สร้างชั้นเอฟเฟกต์

    const effect =
        document.createElement("div");

    effect.className = "rank-burst";

    effect.setAttribute("aria-hidden", "true");


    // แสงระเบิด

    const flash =
        document.createElement("div");

    flash.className = "rank-flash";

    effect.appendChild(flash);


    // สร้างวงแหวนพลังงาน 2 ชั้น

    for (let i = 0; i < 2; i++) {

        const ring =
            document.createElement("div");

        ring.className = "magic-ring";

        ring.style.animationDelay =
            (i * 0.12) + "s";

        effect.appendChild(ring);

    }


    // จำนวนประกายดาว
    // เพิ่มหรือลดได้ตามความต้องการ

    const particleCount =
        window.innerWidth < 600 ? 14 : 26;


    // สร้างประกายดาวและผีเสื้อ

    for (let i = 0; i < particleCount; i++) {

        const particle =
            document.createElement("span");

        particle.className = "magic-particle";


        // สลับรูปแบบประกาย

        const symbols = ["✦", "✧", "⋆", "✶", "🦋"];

        particle.textContent =
            symbols[i % symbols.length];


        // กำหนดทิศทางการกระจายของพลังงาน

        const angle =
            (Math.PI * 2 / particleCount) * i;

        const distance =
            50 + Math.random() * 100;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;


        particle.style.setProperty(
            "--x", x + "px"
        );

        particle.style.setProperty(
            "--y", y + "px"
        );

        particle.style.setProperty(
            "--rotation",
            (Math.random() * 240 - 120) + "deg"
        );

        particle.style.setProperty(
            "--particle-size",
            (10 + Math.random() * 17) + "px"
        );

        particle.style.setProperty(
            "--particle-duration",
            (0.7 + Math.random() * 0.4) + "s"
        );

        particle.style.setProperty(
            "--particle-delay",
            (Math.random() * 0.15) + "s"
        );

        effect.appendChild(particle);

    }


    card.appendChild(effect);


    // ลบเอฟเฟกต์เมื่อเล่นจบ
    // เพื่อไม่ให้สะสมจนเว็บไซต์หน่วง

    setTimeout(() => {

        effect.remove();

        if (!card.querySelector(".rank-burst")) {

            card.classList.remove("power-up");

        }

    }, 1400);

}


// เล่นเอฟเฟกต์เฉพาะเมื่อเลือกแรงค์ปลายทาง

document.getElementById("target-rank")
    .addEventListener("change", playRankEffect);



// เอฟเฟกต์เบา ๆ เมื่อเปลี่ยนแรงค์ปัจจุบัน

document.getElementById("current-rank")
    .addEventListener("change", function () {

        const card =
            document.getElementById("current-card");

        card.classList.remove("soft-glow");

        void card.offsetWidth;

        card.classList.add("soft-glow");

    });



