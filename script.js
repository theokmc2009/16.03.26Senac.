let saldo = 200;        

const $inputsaque = document.getElementById('valordosaque');
const $displaysaldo = document.getElementById('saldo');
const $displaymensagem = document.getElementById('saldo');

$displaysaldo.innerText = saldo 

function realizarsaque() {

   const valorasacar = Number ($inputsaque.value)

   if(isNaN(valorasacar)) {
    $displaymensagem.innerText = "valor digitado é invalido"
    return
   }



   if (valorasacar > saldo ) {  
    $displaysaldo.innerText = 'nao tem saldo'
    return

   } 
console.log("antes", saldo)

   saldo = saldo - valorasacar.toFixed(2);

   $displaysaldo.innerText = saldo;

$displayMensagem.innerText = 'saque realizado'

}