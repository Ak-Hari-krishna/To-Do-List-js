const inputbox = document.getElementById('inputbox')
const ListItems = document.getElementById('ListItems')

function AddTask(){
    if(inputbox.value === ''){
        alert('You Must Add something!');
    }
    else{
        let li = document.createElement('li') //create's the element
        li.innerHTML = inputbox.value; //Takes the value
        ListItems.appendChild(li); // Shows the value 

        let span = document.createElement('span')
        span.innerHTML = '\u00d7';
        li.appendChild(span);

    }
    inputbox.value = '';
    saveData();
}

ListItems.addEventListener('click', function (e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        saveData();
    }
    else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
}, false)

function saveData(){
    localStorage.setItem('data', ListItems.innerHTML);
}

function showData(){
    ListItems.innerHTML = localStorage.getItem('data');
}
showData();