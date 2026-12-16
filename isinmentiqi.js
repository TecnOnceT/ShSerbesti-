<!DOCTYPE html>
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
