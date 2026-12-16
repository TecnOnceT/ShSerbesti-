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

function sferaGonder(istiqamet, mesaj) {
    const sphere = document.getElementById("dataSphere");
    const label = document.getElementById("signalLabel");

    if (mesaj) {
        label.textContent = mesaj;
    }

    sphere.classList.remove("go-right", "go-left");
    void sphere.offsetWidth;
    sphere.classList.add(istiqamet === "right" ? "go-right" : "go-left");

    setTimeout(() => {
        sphere.classList.remove("go-right", "go-left");
        label.textContent = onlayndir ? "Əlaqə aktivdir" : "Əlaqə kəsilib";
    }, 1050);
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
        if (onlayndir) sferaGonder("right", "A → B göndərilir...");
    } else {
        bazaB.push(yeni);
        jurnalYaz(`Cihaz B-yə əlavə olundu: <b>${metn}</b>`);
        if (onlayndir) sferaGonder("left", "B → A göndərilir...");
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
    let aDanB = false;
    let bDanA = false;

    for (const a of bazaA) {
        const varMi = bazaB.some(b => b.id === a.id);
        a.sinxron = true;
        if (!varMi) {
            bazaB.push({ id: a.id, metn: a.metn, vaxt: a.vaxt, sinxron: true });
            deyisenSayi++;
            aDanB = true;
        }
    }

    for (const b of bazaB) {
        const varMi = bazaA.some(a => a.id === b.id);
        b.sinxron = true;
        if (!varMi) {
            bazaA.push({ id: b.id, metn: b.metn, vaxt: b.vaxt, sinxron: true });
            deyisenSayi++;
            bDanA = true;
        }
    }

    bazaA.sort((x, y) => x.id - y.id);
    bazaB.sort((x, y) => x.id - y.id);

    if (deyisenSayi > 0) {
        if (aDanB && !bDanA) sferaGonder("right", "Paketlər A-dan B-yə uçur...");
        else if (bDanA && !aDanB) sferaGonder("left", "Paketlər B-dən A-ya uçur...");
        else sferaGonder("right", "İkitərəfli sinxron gedir...");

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

ekraniYenile();
