const cont=document.querySelector('.container');

cont.addEventListener('click',function(e){
    if(e.target.id==='add'){
        const input= document.querySelector('.in').value;
        if(input!=='')
        add(input);
        document.querySelector('.in').value='';

    }
    else if(e.target.classList.contains('dltbutton')){
        e.target.parentElement.remove();
    }
    else if(e.target.type==='checkbox'){
        e.target.closest('.task').classList.toggle('completed');
    }
});

const listcontainer=document.querySelector('.listcontainer');

function add(input){

    const div = document.createElement('div');
    div.classList.add('task');

    const label=document.createElement('label');
    label.classList.add('cbox')

    const checkbox = document.createElement('input');
    checkbox.type='checkbox';
    checkbox.classList.add('chckbox-class')

    const textnode=document.createElement('span');
    textnode.classList.add('textname');
    textnode.textContent=input;

    const deletebutton=document.createElement('button');
    deletebutton.classList.add('dltbutton');
    deletebutton.textContent = 'X'; 

    listcontainer.appendChild(div);
    div.appendChild(label);
    label.appendChild(checkbox);
    label.appendChild(textnode);
    div.appendChild(deletebutton);
}

