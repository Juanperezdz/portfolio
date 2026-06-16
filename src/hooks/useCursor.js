import { useEffect, useRef } from "react";

export function useCursor(cursorMode) {

    const cursorModeRef = useRef(cursorMode);

    // Mantener siempre actualizado el estado del cursor
    useEffect(() => {
        cursorModeRef.current = cursorMode;
    }, [cursorMode]);

    // ==========================
    // Movimiento del cursor
    // ==========================
    useEffect(() => {

        // ===== Selección de elementos =====
        const cursor = document.querySelector(".cursor");
        const cursorDot = document.querySelector(".cursor-dot");
        const cursorInner = document.querySelector(".cursor-inner");
        const background = document.querySelector(".background");

        if (!cursor || !cursorDot || !cursorInner || !background) {
            return;
        }

        // ===== Variables =====
        const suavizado = 0.08;

        let mouseX = 0;
        let mouseY = 0;

        let cursorX = 0;
        let cursorY = 0;

        let backgroundX = 0;
        let backgroundY = 0;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        let isPressed = false;
        let currentScale = 1;

        let animationId;

        const borderWidth = parseFloat(
            window.getComputedStyle(cursor).borderWidth
        );

        // ===== Eventos =====

        const handleMouseDown = () => {
            isPressed = true;
        };

        const handleMouseUp = () => {
            isPressed = false;
        };

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);
        window.addEventListener("mousemove", handleMouseMove);

        // ===== Animación =====

        function animate() {

            cursorX += (mouseX - cursorX) * suavizado;
            cursorY += (mouseY - cursorY) * suavizado;

            const targetScale = isPressed ? 2 : 1;

            currentScale += (targetScale - currentScale) * 0.15;

            // Cursor principal
            cursor.style.transform =
                `translate3d(${mouseX}px, ${mouseY}px, 0)
                 translate(-50%, -50%)
                 scale(${currentScale})`;

            // Grosor del borde
            cursor.style.borderWidth =
                isPressed
                    ? `${borderWidth - 0.5}px`
                    : `${borderWidth}px`;

            // Punto central
            cursorDot.style.transform =
                `translate3d(${mouseX}px, ${mouseY}px, 0)
                 translate(-50%, -50%)`;

            // Cursor interno
            const tooltipActivo =
                cursorModeRef.current.type !== "default";

            cursorInner.style.transform =
                `translate3d(${cursorX}px, ${cursorY}px, 0)
                 translate(-50%, -50%)
                 ${tooltipActivo ? "" : `scale(${currentScale})`}`;

            // --- Movimiento del background ---
            // Distancia del mouse respecto al centro
            const offsetX = mouseX - centerX;
            const offsetY = mouseY - centerY;

            // Limitar movimiento
            const maxMovement = 80;

            const targetBgX =
                Math.max(
                    -maxMovement,
                    Math.min(maxMovement, offsetX * 0.2)
                );

            const targetBgY =
                Math.max(
                    -maxMovement,
                    Math.min(maxMovement, offsetY * 0.2)
                );

            // Parallax
            backgroundX += (targetBgX - backgroundX) * 0.05;
            backgroundY += (targetBgY - backgroundY) * 0.05;


            // Respiración
            const time = Date.now() * 0.001;
            const pulseScale = 1 + (Math.sin(time) + 1) * 0.05;

            // Aplicar movimiento
            background.style.transform = `translate(-50%, -50%) translate(${backgroundX}px, ${backgroundY}px) scale(${pulseScale})`;

            animationId = requestAnimationFrame(animate);
        }

        animate();

        // ===== Cleanup =====

        return () => {

            cancelAnimationFrame(animationId);

            window.removeEventListener(
                "mousedown",
                handleMouseDown
            );

            window.removeEventListener(
                "mouseup",
                handleMouseUp
            );

            window.removeEventListener(
                "mousemove",
                handleMouseMove
            );
        };

    }, []);

    // ==========================
    // Tooltip
    // ==========================
    useEffect(() => {

        const cursor = document.querySelector(".cursor");
        const cursorDot = document.querySelector(".cursor-dot");
        const cursorInner = document.querySelector(".cursor-inner");

        const tooltip = document.querySelector(".tooltip");
        const tooltipDescripcion = document.querySelector(".tooltip .tooltip-descripcion");

        if (
            !cursor ||
            !cursorDot ||
            !cursorInner ||
            !tooltip ||
            !tooltipDescripcion
        ) {
            return;
        }

        if (cursorMode.type === "default") {

            cursor.classList.remove("tooltip-active");
            cursorDot.classList.remove("tooltip-active");
            cursorInner.classList.remove("tooltip-active");

            tooltip.classList.remove("active");

            tooltipDescripcion.innerText = "";

            return;
        }

        cursor.classList.add("tooltip-active");
        cursorDot.classList.add("tooltip-active");
        cursorInner.classList.add("tooltip-active");

        tooltip.classList.add("active");

        tooltipDescripcion.innerText = cursorMode.tooltip || "";

    }, [cursorMode]);

}