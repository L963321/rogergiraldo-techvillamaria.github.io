/* =========================================================
   PAPERBOX - JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       MENÚ MÓVIL
    ===================================================== */

    const botonMenu = document.getElementById("botonMenu");
    const menu = document.getElementById("menu");

    if (botonMenu && menu) {

        botonMenu.addEventListener("click", function () {

            menu.classList.toggle("mostrar");

            const abierto = menu.classList.contains("mostrar");

            botonMenu.setAttribute("aria-expanded", abierto);

            if (abierto) {

                botonMenu.innerHTML =
                    '<i class="fa-solid fa-xmark"></i>';

            } else {

                botonMenu.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            }

        });


        /* Cerrar menú al seleccionar una página */

        const enlacesMenu = menu.querySelectorAll("a");

        enlacesMenu.forEach(function (enlace) {

            enlace.addEventListener("click", function () {

                menu.classList.remove("mostrar");

                botonMenu.setAttribute(
                    "aria-expanded",
                    "false"
                );

                botonMenu.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            });

        });

    }


    /* =====================================================
       CARRUSEL
    ===================================================== */

    const slides = document.querySelectorAll(".slide");
    const indicadores = document.querySelectorAll(".indicador");
    const anterior = document.getElementById("anterior");
    const siguiente = document.getElementById("siguiente");
    const carrusel = document.getElementById("carrusel");

    let slideActual = 0;
    let intervalo;


    function mostrarSlide(numero) {

        if (!slides.length) {
            return;
        }

        if (numero >= slides.length) {
            slideActual = 0;
        }

        else if (numero < 0) {
            slideActual = slides.length - 1;
        }

        else {
            slideActual = numero;
        }


        slides.forEach(function (slide, indice) {

            slide.classList.remove("slide-activo");

            if (indice === slideActual) {
                slide.classList.add("slide-activo");
            }

        });


        indicadores.forEach(function (indicador, indice) {

            indicador.classList.remove("activo");

            if (indice === slideActual) {
                indicador.classList.add("activo");
            }

        });

    }


    function siguienteSlide() {

        mostrarSlide(slideActual + 1);

    }


    function anteriorSlide() {

        mostrarSlide(slideActual - 1);

    }


    function iniciarCarrusel() {

        detenerCarrusel();

        intervalo = setInterval(
            siguienteSlide,
            6000
        );

    }


    function detenerCarrusel() {

        if (intervalo) {

            clearInterval(intervalo);

        }

    }


    if (siguiente) {

        siguiente.addEventListener(
            "click",
            function () {

                siguienteSlide();

                iniciarCarrusel();

            }
        );

    }


    if (anterior) {

        anterior.addEventListener(
            "click",
            function () {

                anteriorSlide();

                iniciarCarrusel();

            }
        );

    }


    indicadores.forEach(function (indicador) {

        indicador.addEventListener(
            "click",
            function () {

                const numero =
                    parseInt(
                        indicador.dataset.slide
                    );

                mostrarSlide(numero);

                iniciarCarrusel();

            }
        );

    });


    /* Pausar al colocar el mouse */

    if (carrusel) {

        carrusel.addEventListener(
            "mouseenter",
            detenerCarrusel
        );

        carrusel.addEventListener(
            "mouseleave",
            iniciarCarrusel
        );

    }


    /* Iniciar */

    iniciarCarrusel();


    /* =====================================================
       SWIPE PARA CELULARES
    ===================================================== */

    let posicionInicio = 0;
    let posicionFinal = 0;

    if (carrusel) {

        carrusel.addEventListener(
            "touchstart",
            function (evento) {

                posicionInicio =
                    evento.touches[0].clientX;

            },
            { passive: true }
        );


        carrusel.addEventListener(
            "touchend",
            function (evento) {

                posicionFinal =
                    evento.changedTouches[0].clientX;

                const diferencia =
                    posicionInicio - posicionFinal;


                if (Math.abs(diferencia) > 50) {

                    if (diferencia > 0) {

                        siguienteSlide();

                    } else {

                        anteriorSlide();

                    }

                    iniciarCarrusel();

                }

            },
            { passive: true }
        );

    }


    /* =====================================================
       ANIMACIÓN AL HACER SCROLL
    ===================================================== */

    const elementosAnimados =
        document.querySelectorAll(".animar");


    if ("IntersectionObserver" in window) {

        const observador =
            new IntersectionObserver(
                function (entradas) {

                    entradas.forEach(
                        function (entrada) {

                            if (
                                entrada.isIntersecting
                            ) {

                                entrada.target.classList.add(
                                    "visible"
                                );

                                observador.unobserve(
                                    entrada.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.15
                }
            );


        elementosAnimados.forEach(
            function (elemento) {

                observador.observe(elemento);

            }
        );

    } else {

        elementosAnimados.forEach(
            function (elemento) {

                elemento.classList.add(
                    "visible"
                );

            }
        );

    }


    /* =====================================================
       EFECTO PARALLAX SUAVE EN HERO
    ===================================================== */

    if (carrusel && window.innerWidth > 750) {

        carrusel.addEventListener(
            "mousemove",
            function (evento) {

                const rect =
                    carrusel.getBoundingClientRect();

                const x =
                    (evento.clientX - rect.left)
                    / rect.width;

                const y =
                    (evento.clientY - rect.top)
                    / rect.height;


                const movimientoX =
                    (x - 0.5) * 10;

                const movimientoY =
                    (y - 0.5) * 10;


                const decoracionUno =
                    document.querySelector(
                        ".decoracion-uno"
                    );

                const decoracionDos =
                    document.querySelector(
                        ".decoracion-dos"
                    );


                if (decoracionUno) {

                    decoracionUno.style.marginLeft =
                        movimientoX + "px";

                    decoracionUno.style.marginTop =
                        movimientoY + "px";

                }


                if (decoracionDos) {

                    decoracionDos.style.marginLeft =
                        (movimientoX * -1) + "px";

                    decoracionDos.style.marginTop =
                        (movimientoY * -1) + "px";

                }

            }
        );

    }


    /* =====================================================
       TECLA ESC PARA CERRAR MENÚ
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (evento) {

            if (evento.key === "Escape") {

                if (
                    menu &&
                    menu.classList.contains("mostrar")
                ) {

                    menu.classList.remove(
                        "mostrar"
                    );

                    if (botonMenu) {

                        botonMenu.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                        botonMenu.innerHTML =
                            '<i class="fa-solid fa-bars"></i>';

                    }

                }

            }

        }
    );


});