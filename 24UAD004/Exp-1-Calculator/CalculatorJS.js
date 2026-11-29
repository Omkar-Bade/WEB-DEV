let vdisplay = document.getElementById('DIKSHA');
console.log(vdisplay.value)

function addvalue(num){
    console.log(num);
   vdisplay.value += num;
}

function backspace(){
    vdisplay.value = vdisplay.value.slice(0, -1);
}

function clearEntry(){  
    vdisplay.value = '';
}

function clearAll(){
    vdisplay.value = vdisplay.value.slice('');
}

function Calculate(){
    vdisplay.value = eval(vdisplay.value);
}