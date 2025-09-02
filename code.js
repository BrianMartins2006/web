function f4(){
    console.log("Funcao 4 executou");
}

function f3(){
    console.log("Funcao 3 executou");
    f4();
}
function f2(){
    console.log("Funcao 2 executou");
    f3();
}
function f1(){
    console.log("Funcao 1 executou");
    f2();
}
    f1();
