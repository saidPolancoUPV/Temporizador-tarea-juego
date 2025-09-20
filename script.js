document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const timeDisplay = document.getElementById('time-display');
    const progressBarRed = document.getElementById('progress-bar-red');
    const progressBarGreen = document.getElementById('progress-bar-green');
    const startButton = document.getElementById('start-button');
    const pauseButton = document.getElementById('pause-button'); // Nueva referencia
    const resetButton = document.getElementById('reset-button');
    
    // Referencias a las etiquetas de texto
    const redLabel = document.querySelector('[data-label-id="tarea"]');
    const greenLabel = document.querySelector('[data-label-id="juego"]');

    let totalDuration;
    let timeLeft;
    let timerInterval;
    let isPaused = false; // Nueva variable de estado

    // Función para actualizar la visualización del tiempo
    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    // Función para actualizar las barras de progreso
    function updateProgressBar() {
        if (totalDuration > 0) {
            const redWidth = ((totalDuration - timeLeft) / totalDuration) * 100;
            const greenWidth = (timeLeft / totalDuration) * 100;

            progressBarRed.style.width = `${redWidth}%`;
            progressBarGreen.style.width = `${greenWidth}%`;

            // Ocultar etiquetas si las barras son muy pequeñas
            if (redWidth > 15) {
                redLabel.style.display = 'block';
            } else {
                redLabel.style.display = 'none';
            }
            
            if (greenWidth > 15) {
                greenLabel.style.display = 'block';
            } else {
                greenLabel.style.display = 'none';
            }
        }
    }

    // Lógica principal del temporizador
    function startTimer() {
        if (timerInterval && !isPaused) return;

        if (isPaused) {
            // Si estaba en pausa, reanudar
            isPaused = false;
            pauseButton.textContent = "Pausar";
            startButton.disabled = true;
            pauseButton.disabled = false;
        } else {
            // Si es un nuevo inicio
            const durationInput = prompt("Introduce la duración del temporizador en minutos (ej: 5):");
            const minutes = parseInt(durationInput, 10);

            if (isNaN(minutes) || minutes <= 0) {
                alert("Por favor, introduce un número válido de minutos.");
                return;
            }

            const newRedLabel = prompt("Introduce el nombre para la 'tarea':", "Tarea");
            const newGreenLabel = prompt("Introduce el nombre para el 'juego':", "Juego");

            totalDuration = minutes * 60;
            timeLeft = totalDuration;
            
            redLabel.textContent = newRedLabel || "Tarea";
            greenLabel.textContent = newGreenLabel || "Juego";

            startButton.disabled = true;
            pauseButton.disabled = false;
        }

        updateDisplay();
        updateProgressBar();
        
        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            updateProgressBar();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                alert('¡Tiempo terminado!');
                startButton.disabled = false;
                pauseButton.disabled = true;
            }
        }, 1000);
    }
    
    // Nueva función para pausar/continuar
    function togglePause() {
        if (!isPaused) {
            // Pausar
            clearInterval(timerInterval);
            timerInterval = null;
            isPaused = true;
            pauseButton.textContent = "Continuar";
            startButton.disabled = false; // Habilitar el botón de inicio para reanudar
        } else {
            // Reanudar
            startTimer();
        }
    }

    // Lógica para reiniciar el temporizador
    function resetTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
        totalDuration = 0;
        timeLeft = 0;
        updateDisplay();
        updateProgressBar();
        
        startButton.disabled = false;
        pauseButton.disabled = true; // Deshabilitar el botón de pausa
        pauseButton.textContent = "Pausar"; // Restaurar el texto del botón
        
        redLabel.textContent = "Tarea";
        greenLabel.textContent = "Juego";
    }

    // Asignar eventos a los botones
    startButton.addEventListener('click', startTimer);
    pauseButton.addEventListener('click', togglePause); // Nuevo evento
    resetButton.addEventListener('click', resetTimer);

    // Inicializar la vista
    resetTimer();
});