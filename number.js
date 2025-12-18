const outputEL =document.getElementById('output');
const numberEL =document.getElementById('number');

function numFunction(abidi){

    outputEL.innerText = abidi;

    numberEL.addEventListener('click', numFunction);

    numberEL.addEventListener('click', () => numFunction('0'));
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