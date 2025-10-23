// Validación de formularios
(function() {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            } else {
                event.preventDefault()
                const successAlert = form.parentNode.querySelector('#successAlert') || document.getElementById('successAlert')
                if (successAlert) {
                    successAlert.classList.remove('d-none')
                    form.classList.remove('was-validated')
                    form.reset()
                    setTimeout(() => successAlert.classList.add('d-none'), 5000)
                    successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
            }
            form.classList.add('was-validated')
        }, false)
    })
})()

// Scroll suave para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute('href'))
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    })
})

// Filtrado de productos
function filtrarProductos() {
    const categoria = document.getElementById('categoria').value
    const marca = document.getElementById('marca').value
    const precio = document.getElementById('precio').value
    
    // Aquí iría la lógica para filtrar productos
    console.log('Filtrando por:', { categoria, marca, precio })
    alert('Funcionalidad de filtrado en desarrollo')
}

// Detección de producto en URL
function getProductFromURL() {
    const urlParams = new URLSearchParams(window.location.search)
    return urlParams.get('producto')
}

// Cargar producto específico si está en la URL
document.addEventListener('DOMContentLoaded', function() {
    const producto = getProductFromURL()
    if (producto) {
        console.log('Cargando producto:', producto)
        // Aquí cargarías los datos del producto específico
    }
})

// Manejo del carrito de compras
let carrito = JSON.parse(localStorage.getItem('carrito')) || []

function agregarAlCarrito(producto) {
    carrito.push(producto)
    localStorage.setItem('carrito', JSON.stringify(carrito))
    actualizarContadorCarrito()
}

function actualizarContadorCarrito() {
    const contador = document.getElementById('contador-carrito')
    if (contador) {
        contador.textContent = carrito.length
        contador.style.display = carrito.length > 0 ? 'block' : 'none'
    }
}

// Inicializar contador del carrito al cargar la página
document.addEventListener('DOMContentLoaded', actualizarContadorCarrito)