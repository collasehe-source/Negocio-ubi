document.getElementById('formularioLogin').addEventListener('submit', function (event) {
    event.preventDefault(); // Evita envío automático

    // Obtener valores
    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    // Validación básica
    if (usuario === 'beto' && contrasena === '1235') {
        alert('Inicio de sesión exitoso. ¡Bienvenido!');
           window.location.href = "login.html";

    } else {
        alert('Usuario o contraseña incorrectos. Intenta nuevamente.');
        
    }
});