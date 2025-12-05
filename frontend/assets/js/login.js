async function girisYap() {
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');
    const errorBox = document.getElementById('hataMesaji');

    errorBox.style.display = 'none';

    if (!emailField.value || !passwordField.value) {
        errorBox.innerText = "Lütfen tüm alanları doldurunuz.";
        errorBox.style.display = 'block';
        return;
    }

    try {
        const response = await fetch('http://127.0.0.1:8000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: emailField.value,
                password: passwordField.value
            })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('kullanici_isim', data.isim);
            localStorage.setItem('kullanici_rol', data.rol);
            window.location.href = 'dashboard.html';
        } else {
            errorBox.innerText = "Hatalı e-posta veya şifre girdiniz.";
            errorBox.style.display = 'block';
        }
    } catch (err) {
        console.error(err);
        errorBox.innerText = "Sunucuya bağlanılamadı, lütfen kontrol ediniz.";
        errorBox.style.display = 'block';
    }
}