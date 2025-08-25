function abrirModal(event) {
    event.preventDefault();
    const modal = document.querySelector('dialog');
    modal.showModal(); 
}

document.getElementById('fechar').addEventListener('click', function() {
    const modal = document.querySelector('dialog');
    modal.close();
});