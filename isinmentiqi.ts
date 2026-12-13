type Qeyd = {
    id: number;
    metn: string;
    vaxt: string;
    sinxron: boolean;
};

let onlayndir: boolean = true;
let saygac: number = 1;

let bazaA: Qeyd[] = [

];

let bazaB: Qeyd[] = [

];

function jurnalYaz(soz: string) {
    const box = document.getElementById("logBox")!;
    const saat = new Date().toLocaleTimeString();
    box.innerHTML = `[${saat}] ${soz}<br>` + box.innerHTML;
}

function ekraniYenile() {
    const tA = document.getElementById("tableA")!;
    const tB = document.getElementById("tableB")!;

    tA.innerHTML = "";
    for (let i = 0; i < bazaA.length; i++) {
        const q = bazaA[i];
        tA.innerHTML += `
            <tr>
                <td>${q.id}</td>
                <td>${q.metn}</td>
                <td>${q.vaxt}</td>
                <td>${q.sinxron ? "Sinxronlaşıb" : "Gözləyir..."}</td>
            </tr>
        `;
    }

    tB.innerHTML = "";
    for (let i = 0; i < bazaB.length; i++) {
        const q = bazaB[i];
        tB.innerHTML += `
            <tr>
                <td>${q.id}</td>
                <td>${q.metn}</td>
                <td>${q.vaxt}</td>
                <td>${q.sinxron ? "Sinxronlaşıb" : "Gözləyir..."}</td>
            </tr>
        `;
    }
}

function elaveEt(cihaz: string) {
    const input = document.getElementById(cihaz === "A" ? "inputA" : "inputB") as HTMLInputElement;
    const metn = input.value.trim();
    if (metn === "") return;

    const yeni: Qeyd = {
        id: saygac++,
        metn: metn + " (" + cihaz + ")",
        vaxt: new Date().toLocaleTimeString(),
        sinxron: onlayndir
    };

    if (cihaz === "A") {
        bazaA.push(yeni);
        jurnalYaz("A-ya əlavə olundu: " + metn);
    } else {
        bazaB.push(yeni);
        jurnalYaz("B-yə əlavə olundu: " + metn);
    }

    input.value = "";

    if (onlayndir) {
        sinxronla();
    } else {
        jurnalYaz("İnternet yoxdu, gözləyir...");
        ekraniYenile();
    }
}

function sinxronla() {
    if (!onlayndir) {
        jurnalYaz("Oflayndı, sinxronlaşmaq olmur.");
        return;
    }

    let deyisenSayi = 0;

    for (const a of bazaA) {
        const varMi = bazaB.some(b => b.id === a.id);
        if (!varMi) {
            a.sinxron = true;
            bazaB.push({ id: a.id, metn: a.metn, vaxt: a.vaxt, sinxron: true });
            deyisenSayi++;
        } else {
            a.sinxron = true;
        }
    }

    for (const b of bazaB) {
        const varMi = bazaA.some(a => a.id === b.id);
        if (!varMi) {
            b.sinxron = true;
            bazaA.push({ id: b.id, metn: b.metn, vaxt: b.vaxt, sinxron: true });
            deyisenSayi++;
        } else {
            b.sinxron = true;
        }
    }

    bazaA.sort((x, y) => x.id - y.id);
    bazaB.sort((x, y) => x.id - y.id);

    jurnalYaz("Sinxronlaşma bitdi. Yenilənən: " + deyisenSayi);
    ekraniYenile();
}

function elaqeDeyis() {
    onlayndir = !onlayndir;
    const status = document.getElementById("netStatus")!;
    const btn = document.getElementById("toggleNetBtn")!;

    if (onlayndir) {
        status.textContent = "Onlayn";
        status.className = "badge online";
        btn.textContent = "Əlaqəni kəs";
        jurnalYaz("Əlaqə bərpa olundu.");
        sinxronla();
    } else {
        status.textContent = "Oflayn";
        status.className = "badge offline";
        btn.textContent = "Əlaqəni bərpa et";
        jurnalYaz("Əlaqə kəsildi.");
    }
}

document.getElementById("addBtnA")!.onclick = () => elaveEt("A");
document.getElementById("addBtnB")!.onclick = () => elaveEt("B");
document.getElementById("toggleNetBtn")!.onclick = () => elaqeDeyis();
document.getElementById("syncBtn")!.onclick = () => sinxronla();

jurnalYaz("Sistem açıldı.");
ekraniYenile();