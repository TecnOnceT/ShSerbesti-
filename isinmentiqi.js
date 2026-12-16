"use strict";

let onlayndir = true;
let saygac = 1;
let bazaA = [];
let bazaB = [];

function jurnalYaz(soz) {
    const box = document.getElementById("logBox");
    const saat = new Date().toLocaleTimeString();
    const setir = document.createElement("div");
    setir.className = "log-entry";
    setir.innerHTML = `<span class="log-time">[${saat}]</span> ${soz}`;
    box.prepend(setir);
}

function kartlariParlat() {
    const cardA = document.getElementById("cardA");
    const cardB = document.getElementById("cardB");
    cardA.classList.add("sync-flash");
    cardB.classList.add("sync-flash");
    setTimeout(() => {
        cardA.classList.remove("sync-flash");
        cardB.classList.remove("sync-flash");
    }, 600);
}

function telefonUcur(istiqamet, mesaj) {
    const phone = document.getElementById("flyingPhone");
    const label = document.getElementById("signalLabel");

    if (mesaj) {
        label.textContent = mesaj;
    }

    phone.classList.remove("go-right", "go-left");
    void phone.offsetWidth;
    phone.classList.add(istiqamet === "right" ? "go-right" : "go-left");

    setTimeout(() => {
        phone.classList.remove("go-right", "go-left");
        label.textContent = onlayndir ? "Əlaqə aktivdir" : "Əlaqə kəsilib";
    }, 1200);
}

function cedveliDoldur(tbody, siyahı) {
    tbody.innerHTML = "";
    for (const q of siyahı) {
        const vezyyetHTML = q.sinxron
            ? `<span class="status-pill status-ok">Sinxronlaşıb</span>`
            : `<span class="status-pill status-wait">Gözləyir...</span>`;

        tbody.innerHTML += `
            <tr>
                <td>#${q.id}</td>
                <td>${q.metn}</td>
                <td>${q.vaxt}</td>
                <td>${vezyyetHTML}</td>
            </tr>
        `;
    }
}

function ekraniYenile() {
    cedveliDoldur(document.getElementById("tableA"), bazaA);
    cedveliDoldur(document.getElementById("tableB"), bazaB);
    document.getElementById("countA").textContent = `${bazaA.length} qeyd`;
    document.getElementById("countB").textContent = `${bazaB.length} qeyd`;
}

function elaveEt(cihaz) {
    const input = document.getElementById(cihaz === "A" ? "inputA" : "inputB");
    const metn = input.value.trim();
    if (metn === "") return;

    const yeni = {
        id: saygac++,
        metn: `${metn} (${cihaz})`,
        vaxt: new Date().toLocaleTimeString(),
        sinxron: onlayndir
    };

    if (cihaz === "A") {
        bazaA.push(yeni);
        jurnalYaz(`Cihaz A-ya əlavə olundu: <b>${metn}</b>`);
        if (onlayndir) telefonUcur("right", "A → B göndərilir...");
    } else {
        bazaB.push(yeni);
        jurnalYaz(`Cihaz B-yə əlavə olundu: <b>${metn}</b>`);
        if (onlayndir) telefonUcur("left", "B → A göndərilir...");
    }

    input.value = "";
    input.focus();

    if (onlayndir) {
        sinxronla();
    } else {
        jurnalYaz(`Oflayn rejim: "<b>${metn}</b>" növbədə gözləyir.`);
        ekraniYenile();
    }
}

function sinxronla() {
    if (!onlayndir) {
        jurnalYaz("Əlaqə kəsilib, indi sinxronlaşmaq mümkün deyil.");
        return;
    }

    let deyisenSayi = 0;
    let aDanB ye = false;
    let bDanA ya = false;

    for (const a of bazaA) {
        const varMi = bazaB.some(b => b.id === a.id);
        a.sinxron = true;
        if (!varMi) {
            bazaB.push({ id: a.id, metn: a.metn, vaxt: a.vaxt, sinxron: true });
            deyisenSayi++;
            aDanB ye = true;
        }
    }

    for (const b of bazaB) {
        const varMi = bazaA.some(a => a.id === b.id);
        b.sinxron = true;
        if (!varMi) {
            bazaA.push({ id: b.id, metn: b.metn, vaxt: b.vaxt, sinxron: true });
            deyisenSayi++;
            bDanA ya = true;
        }
    }

    bazaA.sort((x, y) => x.id - y.id);
    bazaB.sort((x, y) => x.id - y.id);

    if (deyisenSayi > 0) {
        if (aDanB ye && !bDanA ya) telefonUcur("right", "Paketlər A-dan B-yə uçur...");
        else if (bDanA ya && !aDanB ye) telefonUcur("left", "Paketlər B-dən A-ya uçur...");
        else telefonUcur("right", "İkitərəfli sinxron gedir...");

        kartlariParlat();
        jurnalYaz(`Sinxronlaşma tamamlandı. Yeni ötürülən qeyd: <b>${deyisenSayi}</b>`);
    } else {
        jurnalYaz("Bütün qeydlər artıq eynidir, əlavə dəyişiklik yoxdur.");
    }

    ekraniYenile();
}

function elaqeDeyis() {
    onlayndir = !onlayndir;
    const status = document.getElementById("netStatus");
    const btn = document.getElementById("toggleNetBtn");
    const bridge = document.getElementById("syncBridge");
    const label = document.getElementById("signalLabel");

    if (onlayndir) {
        status.innerHTML = `<span class="pulse-dot"></span> Onlayn`;
        status.className = "badge online";
        btn.textContent = "Əlaqəni kəs";
        bridge.classList.remove("is-offline");
        label.textContent = "Əlaqə bərpa olundu";
        jurnalYaz("İnternet əlaqəsi bərpa olundu, gözləyən qeydlər göndərilir...");
        sinxronla();
    } else {
        status.innerHTML = `<span class="pulse-dot"></span> Oflayn`;
        status.className = "badge offline";
        btn.textContent = "Əlaqəni bərpa et";
        bridge.classList.add("is-offline");
        label.textContent = "Əlaqə kəsilib";
        jurnalYaz("Əlaqə kəsildi. Yeni qeydlər lokalda saxlanacaq.");
    }
}

document.getElementById("addBtnA").onclick = () => elaveEt("A");
document.getElementById("addBtnB").onclick = () => elaveEt("B");
document.getElementById("toggleNetBtn").onclick = () => elaqeDeyis();
document.getElementById("syncBtn").onclick = () => sinxronla();
document.getElementById("clearLogBtn").onclick = () => {
    document.getElementById("logBox").innerHTML = "";
};

document.getElementById("inputA").addEventListener("keydown", e => {
    if (e.key === "Enter") elaveEt("A");
});
document.getElementById("inputB").addEventListener("keydown", e => {
    if (e.key === "Enter") elaveEt("B");
});

ekraniYenile();<!DOCTYPE html>
<html lang="az">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Məlumatların Sinxronlaşdırılması — 3D & Canlı</title>
    <link rel="icon" type="image/png" href="logo.png">
    <link rel="stylesheet" href="style.css">
    <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"></script>
</head>
<body>

    <header class="top-bar">
        <div class="brand-box">
            <img src="logo.png" alt="Logo" class="big-logo">
            <div>
                <h1>Məlumat Sinxronlaşdırılması Sistemi</h1>
                <p class="subtitle">Cihazlar arası canlı sinxronlaşma və 3D vizualizasiya</p>
            </div>
        </div>

        <div class="controls">
            <span id="netStatus" class="badge online">
                <span class="pulse-dot"></span> Onlayn
            </span>
            <button id="toggleNetBtn" class="btn btn-secondary">Əlaqəni kəs</button>
            <button id="syncBtn" class="btn btn-primary">Sinxronlaşdır</button>
        </div>
    </header>

    <section class="sync-bridge" id="syncBridge">
        <div class="node-mini">
            <model-viewer src="models/laptop.glb" alt="Laptop" auto-rotate camera-controls interaction-prompt="none" class="mini-3d"></model-viewer>
            <span>Client-01</span>
        </div>

        <div class="signal-track" id="signalTrack">
            <div class="signal-line"></div>
            <div class="flying-phone" id="flyingPhone" title="Mobil / Paket Sinxronu">
                <model-viewer src="models/phone.glb" alt="Phone" auto-rotate interaction-prompt="none" class="phone-3d"></model-viewer>
            </div>
            <span class="signal-label" id="signalLabel">Hazırdır</span>
        </div>

        <div class="node-mini">
            <model-viewer src="models/server.glb" alt="Server" auto-rotate camera-controls interaction-prompt="none" class="mini-3d"></model-viewer>
            <span>Server-Main</span>
        </div>
    </section>

    <main class="grid">
        <section class="card" id="cardA">
            <div class="card-header">
                <div class="card-title-group">
                    <model-viewer src="models/laptop.glb" alt="Cihaz A Laptop" auto-rotate camera-controls class="card-3d"></model-viewer>
                    <div>
                        <h2>Cihaz A (Lokal Terminal)</h2>
                        <span class="device-tag">Client-01(Laptop)</span>
                    </div>
                </div>
                <span class="count-pill" id="countA">0 qeyd</span>
            </div>

            <div class="form-row">
                <input type="text" id="inputA" placeholder="Yeni məlumat daxil edin (Enter də işləyir)...">
                <button id="addBtnA" class="btn btn-primary">Əlavə et</button>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Məlumat</th>
                            <th>Vaxt</th>
                            <th>Vəziyyət</th>
                        </tr>
                    </thead>
                    <tbody id="tableA"></tbody>
                </table>
            </div>
        </section>

        <section class="card" id="cardB">
            <div class="card-header">
                <div class="card-title-group">
                    <model-viewer src="models/server.glb" alt="Cihaz B Server" auto-rotate camera-controls class="card-3d"></model-viewer>
                    <div>
                        <h2>Cihaz B (Mərkəzi Baza)</h2>
                        <span class="device-tag">Server-Main(Server)</span>
                    </div>
                </div>
                <span class="count-pill" id="countB">0 qeyd</span>
            </div>

            <div class="form-row">
                <input type="text" id="inputB" placeholder="Server qeydi daxil edin (Enter də işləyir)...">
                <button id="addBtnB" class="btn btn-primary">Əlavə et</button>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Məlumat</th>
                            <th>Vaxt</th>
                            <th>Vəziyyət</th>
                        </tr>
                    </thead>
                    <tbody id="tableB"></tbody>
                </table>
            </div>
        </section>
    </main>

    <section class="log-section">
        <div class="log-header">
            <h3>Sinxronlaşma Jurnalı</h3>
            <button id="clearLogBtn" class="btn-ghost">Jurnalı təmizlə</button>
        </div>
        <div id="logBox" class="log-box"></div>
    </section>

    <script src="isinmentiqi.js"></script>
</body>
</html>
