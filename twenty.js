const outputEL =document.getElementById('output');
const num_20EL =document.getElementById('num-20');
const inputEL =document.getElementById('input');
let myinput;

function abidiNum(abidi){

    outputEL.innerText = abidi;
    myinput.innerText = abidi;
    // //  outputEL.inputEL.value = abidi;
    //  myinput =inputEL.value;
    num_20EL.addEventListener('click', abidiNum);
}

// code for filter in igbo number


search.addEventListener('input', functionlist);

function  functionlist() {
    search.addEventListener('input', functionlist);
    const items = document.querySelectorAll('#todo li');
    const filter = search.value.trim().toLowerCase();
    items.forEach(item => {
        const text = item.textContent.trim().toLowerCase();
        if(filter === "" || text.indexOf(filter) > -1 ){
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}
