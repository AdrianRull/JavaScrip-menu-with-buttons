//Usa punto cuando estás SELECCIONANDO cosas
//No uses punto cuando estás MODIFICANDO clases
const menuToggle = document.querySelector('.menuToggle');
const navigation = document.querySelector('.navigation');
menuToggle.onclick = function () {
    navigation.classList.toggle('open'); //agrega o quita la clase open en el <div class="navigation" el open lo creaste tu
};
const list = document.querySelectorAll('.list')

//classList.remove('active') NO usa selectores, usa nombres

function activarLink() {//el list.forEach es..const list = document.querySelectorAll('.list') 
    list.forEach((item) =>//item es solo un nombre que le damos a cada elemento mientras lo recorremos. Podrías poner cualquier nombre
        item.classList.remove('active'))//le quitamos la clase de active a toda la lista de elementos
   this.classList.add('active')
//this es el elemento que recibió el clic.
}
list.forEach((item) => //mapeado, funcionalidad evento 
    item.addEventListener('click', activarLink)
)