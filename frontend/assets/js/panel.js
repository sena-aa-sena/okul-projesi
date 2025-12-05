window.onload = async function() {
    const userName = localStorage.getItem('kullanici_isim');
    const userRole = localStorage.getItem('kullanici_rol');

    if (!userName) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('karsilamaMesaji').innerText = "Sn. " + userName;
    menuyuOlustur(userRole);
    sayfaGetir('dashboard');
}

function menuyuOlustur(rol) {
    const menuDiv = document.getElementById('menu');
    let htmlContent = `<button class="menu-btn" onclick="sayfaGetir('dashboard')">🏠 Ana Sayfa</button>`;

    if (rol === 'department_rep') {
        htmlContent += `
            <button class="menu-btn" onclick="sayfaGetir('dersler')">📚 Ders İşlemleri</button>
            <button class="menu-btn" onclick="sayfaGetir('program')">⚙️ Program Oluştur</button>
        `;
    } else {
        htmlContent += `
            <button class="menu-btn" onclick="sayfaGetir('fakulte')">🏢 Fakülte Raporu</button>
        `;
    }
    menuDiv.innerHTML = htmlContent;
}

async function sayfaGetir(sayfaAdi) {
    const contentDiv = document.querySelector('.content');
    const rol = localStorage.getItem('kullanici_rol');

    if (sayfaAdi === 'dashboard') {
        contentDiv.innerHTML = `
            <h2 style="color: #333;">Genel Durum Paneli</h2>
            <div class="card-container">
                <div class="card"><h1 id="sayi1">-</h1><p id="etiket1">Yükleniyor...</p></div>
                <div class="card"><h1 id="sayi2">-</h1><p id="etiket2">Yükleniyor...</p></div>
            </div>
        `;
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/dashboard?rol=${rol}`);
            const veri = await response.json();
            document.getElementById('sayi1').innerText = veri.kutu1_deger;
            document.getElementById('etiket1').innerText = veri.kutu1_baslik;
            document.getElementById('sayi2').innerText = veri.kutu2_deger;
            document.getElementById('etiket2').innerText = veri.kutu2_baslik;
        } catch (e) {
            console.error(e);
        }

    } else if (sayfaAdi === 'dersler') {
        contentDiv.innerHTML = `<h2 style="color: #333;">Ders Listesi</h2><p>Yükleniyor...</p>`;
        try {
            const response = await fetch('http://127.0.0.1:8000/api/courses');
            const dersler = await response.json();

            let tabloHTML = `
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Ders Kodu</th>
                            <th>Ders Adı</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            dersler.forEach(ders => {
                tabloHTML += `<tr><td>${ders.kod}</td><td>${ders.ad}</td></tr>`;
            });
            tabloHTML += `</tbody></table>`;
            contentDiv.innerHTML = `<h2 style="color: #333;">Bölüm Ders Listesi</h2>` + tabloHTML;
        } catch (e) {
            contentDiv.innerHTML = `<p style="color:red">Dersler yüklenirken hata oluştu.</p>`;
        }

    } else if (sayfaAdi === 'program') {
        contentDiv.innerHTML = `
            <h2 style="color: #333;">Ders Programı Oluşturucu</h2>
            <div style="background: #e9ecef; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <p>Algoritma şu anki kısıtlara göre çalıştırılmaya hazır.</p>
                <button class="action-btn" onclick="programiCalistir()">
                    ⚙️ Otomatik Oluştur
                </button>
            </div>
            <div id="programSonucAlani" style="display:none;">
                <h3>Oluşturulan Taslak Program</h3>
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Gün</th>
                            <th>Saat</th>
                            <th>Ders Adı</th>
                            <th>Derslik</th>
                            <th>Öğretim Elemanı</th>
                        </tr>
                    </thead>
                    <tbody id="programTabloGovdesi"></tbody>
                </table>
                <p style="margin-top:10px; color: green;">✔ Program başarıyla oluşturuldu ve taslak olarak kaydedildi.</p>
            </div>
        `;
    } else if (sayfaAdi === 'fakulte') {
        contentDiv.innerHTML = `<h2 style="color: #333;">Fakülte Raporu</h2><p>Veriler hazırlanıyor...</p>`;
    }
}

function cikis() {
    localStorage.clear();
    window.location.href = 'index.html';
}

async function programiCalistir() {
    const sonucAlani = document.getElementById('programSonucAlani');
    const tabloGovdesi = document.getElementById('programTabloGovdesi');
    const btn = document.querySelector('.action-btn');

    btn.innerText = "⏳ Hesaplanıyor...";
    btn.disabled = true;

    try {
        const response = await fetch('http://127.0.0.1:8000/api/create-schedule', {
            method: 'POST'
        });
        const program = await response.json();

        tabloGovdesi.innerHTML = '';
        program.forEach(ders => {
            tabloGovdesi.innerHTML += `
                <tr>
                    <td><b>${ders.gun}</b></td>
                    <td><span style="background:#eee; padding:5px; border-radius:4px;">${ders.saat}</span></td>
                    <td>${ders.ders}</td>
                    <td>${ders.yer}</td>
                    <td>${ders.hoca}</td>
                </tr>
            `;
        });

        sonucAlani.style.display = 'block';
        btn.innerText = "↻ Yeniden Oluştur";
        btn.disabled = false;
    } catch (e) {
        alert("Program oluşturulurken hata oluştu!");
        btn.innerText = "⚙️ Otomatik Oluştur";
        btn.disabled = false;
    }
}