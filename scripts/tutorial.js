// tutorial.js

function startTutorial() {
    const intro = introJs();

    intro.setOptions({
        steps: [
            {
                intro: "🎉 Bem-vindo ao tutorial do Gira-Discos 3D!"
            },
            {
                element: document.querySelector('.interface-handler'),
                intro: "⚙️ Aqui pode controlar animações e texturas.",
            },
            {
                element: document.querySelector('#btn-anim-1'),
                intro: "💿Rodar o disco. Também pode clicar na própria imagem.",
            },
            {
                element: document.querySelector('#btn-anim-2'),
                intro: "💿Parar de rodar o disco. Também pode clicar na própria imagem.",
            },
            {
                element: document.querySelector('#btn-anim-3'),
                intro: "📂 Abrir a tampa do gira-discos. Também pode clicar na própria imagem.",
            },
            {
                element: document.querySelector('#btn-anim-4'),
                intro: "🔒Fechar a tampa do gira-discos. Também pode clicar na própria imagem.",
            },
            {
                element: document.querySelector('#material-menu-btn'),
                intro: "🎨Altere o material da base do gira-discos.",
            },
            {
                element: document.querySelector('#material-menu-tampa-btn'),
                intro: "🖌Altere o material da tampa do gira-discos.",
            },
            {
                element: document.querySelector('.menu-musica'),
                intro: "🎶 Aqui pode controlar a música.",
            },
            {
                element: document.querySelector('#btn-play'),
                intro: "▶Reproduza a música do disco.",
            },
            {
                element: document.querySelector('#btn-turn-off'),
                intro: "🔌 Desligue o gira-discos.",
            },
            {
                element: document.querySelector('#btn-volume-up'),
                intro: "🔊 Aumente o volume da música.",
            },
            {
                element: document.querySelector('#btn-volume-down'),
                intro: "🔉 Diminue o volume da música.",
            }
        ],
        showProgress: true,
        showBullets: true,
        nextLabel: 'Seguinte ➡',
        prevLabel: '⬅ Anterior',
        doneLabel: '✅ Terminar',
        tooltipClass: 'custom-tooltip',
        highlightClass: 'custom-highlight'
    });

    intro.start();
}

// Start the tutorial on page load
window.onload = function () {
    startTutorial();
};

// ======== FUNÇÃO PARA TORNAR ARRASTÁVEL ========
function tornarArrastavel(idDoModal) {
    const modal = document.getElementById(idDoModal);

    if (!modal) return;

    const modalHeader = modal.querySelector('.modal-header');

    modalHeader.style.cursor = 'move';

    modalHeader.onmousedown = function (event) {

        modal.style.position = 'absolute';
        modal.style.margin = '0';

        let shiftX = event.clientX - modal.getBoundingClientRect().left;
        let shiftY = event.clientY - modal.getBoundingClientRect().top;

        function moveAt(pageX, pageY) {
            modal.style.left = pageX - shiftX + 'px';
            modal.style.top = pageY - shiftY + 'px';
        }

        moveAt(event.pageX, event.pageY);

        function onMouseMove(event) {
            moveAt(event.pageX, event.pageY);
        }

        document.addEventListener('mousemove', onMouseMove);


        document.onmouseup = function () {
            document.removeEventListener('mousemove', onMouseMove);
            modalHeader.onmouseup = null;
        };
    };

    modalHeader.ondragstart = function () {
        return false;
    };

    modal.addEventListener('show.bs.modal', function () {
        modal.style.left = '';
        modal.style.top = '';
        modal.style.position = '';
        modal.style.margin = '';
    });
}

// ======== APLICAR AOS DOIS ========
tornarArrastavel('staticBackdrop'); // Menu Materiais
tornarArrastavel('tampaModal');     // Menu Texturas


window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        const modalInstance = bootstrap.Modal.getInstance(event.target);
        if (modalInstance) {
            modalInstance.hide();
        }
    }
};