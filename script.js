function validarformulario() {
    const usuario = document.getElementById("usuario").value.toUpperCase();
    const contraseña = document.getElementById("contraseña").value;

    if (usuario === "" || contraseña === "") {
        alert("Por favor ingrese los datos requeridos");
        return false;
    }

    const usuariosvalidos = [
        { nombre: "PEDRO", contraseña: "1234", sueldo: 1500000 },
        { nombre: "JUAN", contraseña: "1324", sueldo: 310000 },
        { nombre: "LUIS", contraseña: "1423", sueldo: 220000 },
        { nombre: "MIGUEL", contraseña: "1123", sueldo: 70000 },
        { nombre: "DAVID", contraseña: "4321", sueldo: 1200000 },
        { nombre: "LUISA", contraseña: "3214", sueldo: 350000 },
        { nombre: "ADRIANA", contraseña: "2431", sueldo: 745000 },
        { nombre: "LAURA", contraseña: "2341", sueldo: 195000 },
        { nombre: "CONSUELO", contraseña: "5431", sueldo: 210000 },
        { nombre: "DIANA", contraseña: "1635", sueldo: 599900 },
    ];

    const usuarioValido = usuariosvalidos.find(u => u.nombre === usuario && u.contraseña === contraseña);

    if (!usuarioValido) {
        alert("Usuario o contraseña incorrectos");
        return false;
    }

    // Guardar en localStorage
    localStorage.setItem("usuario", usuarioValido.nombre);
    localStorage.setItem("sueldo", usuarioValido.sueldo);

    // Redirigir
    window.location.href = "cha.html";
    return false;
}
