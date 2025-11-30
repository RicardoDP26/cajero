window.onload = function () {
    const usuario = localStorage.getItem("usuario");
    const sueldo = localStorage.getItem("sueldo");

    if (usuario && sueldo) {
        document.getElementById("bienvenida").textContent = `Bienvenido, ${usuario}`;
        document.getElementById("sueldo").textContent = `Saldo disponible: $${parseInt(sueldo).toLocaleString()}`;
    } else {
        alert("No ha iniciado sesión");
        window.location.href = "interfaz.html";
    }
};

function cerrarSesion() {
    localStorage.clear();
    window.location.href = "interfaz.html";
}

function actualizarSaldo(monto) {
    let sueldo = parseInt(localStorage.getItem("sueldo"));
    if (monto > sueldo) {
        alert("Fondos insuficientes");
        return false;
    }
    sueldo -= monto;
    localStorage.setItem("sueldo", sueldo);
    document.getElementById("sueldo").textContent = `Saldo disponible: $${sueldo.toLocaleString()}`;
    return true;
}

function btc() {
    document.getElementById("pantalla").value = "";
    document.getElementById("factura").value = "";
}

function bt10() { document.getElementById("pantalla").value = "10000"; }
function bt20() { document.getElementById("pantalla").value = "20000"; }
function bt40() { document.getElementById("pantalla").value = "40000"; }
function bt50() { document.getElementById("pantalla").value = "50000"; }
function bt100() { document.getElementById("pantalla").value = "100000"; }
function bt200() { document.getElementById("pantalla").value = "200000"; }

function bt1() { document.getElementById("pantalla").value += "1"; }
function bt2() { document.getElementById("pantalla").value += "2"; }
function bt3() { document.getElementById("pantalla").value += "3"; }
function bt4() { document.getElementById("pantalla").value += "4"; }
function bt5() { document.getElementById("pantalla").value += "5"; }
function bt6() { document.getElementById("pantalla").value += "6"; }
function bt7() { document.getElementById("pantalla").value += "7"; }
function bt8() { document.getElementById("pantalla").value += "8"; }
function bt9() { document.getElementById("pantalla").value += "9"; }
function bt0() { document.getElementById("pantalla").value += "0"; }

function btr() {
    let valor = document.getElementById("pantalla").value;
    document.getElementById("pantalla").value = valor.slice(0, -1);
}

function bta() {
    let montoretiro = parseInt(document.getElementById("pantalla").value);
    if (isNaN(montoretiro) || montoretiro <= 0) {
        alert("Ingrese un monto válido");
        return;
    }

    if (!actualizarSaldo(montoretiro)) return;

    let b10 = 10, b20 = 10, b50 = 10, b100 = 10;
    let billetesUsados = { "100000": 0, "50000": 0, "20000": 0, "10000": 0 };
    let totalentregado = 0;

    while (montoretiro - totalentregado >= 100000 && b100 > 0) {
        b100--; billetesUsados["100000"]++; totalentregado += 100000;
    }
    while (montoretiro - totalentregado >= 50000 && b50 > 0) {
        b50--; billetesUsados["50000"]++; totalentregado += 50000;
    }
    while (montoretiro - totalentregado >= 20000 && b20 > 0) {
        b20--; billetesUsados["20000"]++; totalentregado += 20000;
    }
    while (montoretiro - totalentregado >= 10000 && b10 > 0) {
        b10--; billetesUsados["10000"]++; totalentregado += 10000;
    }

    let facturaTexto = `Retiro realizado: $${totalentregado.toLocaleString()}\n`;
    facturaTexto += `Billetes entregados:\n`;

    if (billetesUsados["100000"] > 0) facturaTexto += `100000: ${billetesUsados["100000"]} billete(s)\n`;
    if (billetesUsados["50000"] > 0) facturaTexto += `50000: ${billetesUsados["50000"]} billete(s)\n`;
    if (billetesUsados["20000"] > 0) facturaTexto += `20000: ${billetesUsados["20000"]} billete(s)\n`;
    if (billetesUsados["10000"] > 0) facturaTexto += `10000: ${billetesUsados["10000"]} billete(s)\n`;

    document.getElementById("factura").value = facturaTexto;
}
