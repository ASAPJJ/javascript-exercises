const fibonacci = function(n) {
    let act = 1;
    let anterior = 0;
    let resultado = 0;
    if( n > 0 ){
        for(let i=0;i<n;i++){
            resultado = act + anterior;
            anterior = act;
            act = resultado;
        }
    }else{
        return 'OOPS'
    }
    return anterior;
};

// Do not edit below this line
module.exports = fibonacci;

