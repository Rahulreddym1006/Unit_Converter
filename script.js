/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputContainer = document.getElementById("input-container");
const convertButton = document.getElementById("convt");
// let inputValue=""

let lengthOutput = document.getElementById("length-output")

let volumeOutput = document.getElementById("volume-output")

let massOutput = document.getElementById("mass-output")



/*convertButton.addEventListener("click", function () {
     inputValue = Number(inputContainer.value);
      let lenOutput1=(inputValue*3.281).toFixed(3)
      let lenOutput2 =(inputValue/3.281).toFixed(3)
    lengthOutput.textContent=`${inputValue} meters = ${lenOutput1} feet | ${inputValue} feet = ${lenOutput2} meters`
     
    let volOutput1= (inputValue*0.264).toFixed(3)
    let volOutput2= (inputValue/0.264).toFixed(3)
    volumeOutput.textContent=`${inputValue} liters = ${volOutput1} gallons | ${inputValue} gallons = ${volOutput2} liters`

    let masOutput1 = (inputValue*2.204).toFixed(3)
       let masOutput2 = (inputValue/2.204).toFixed(3)
    massOutput.textContent=`${inputValue} kilos = ${masOutput1} pounds | ${inputValue} pounds = ${masOutput2} kilos`

});*/

function output(value, unit1, unit2, rate){

   let outpu1 = (value*rate).toFixed(3)
   let output2 = (value/rate).toFixed(3)

   return(`${value} ${unit1} = ${outpu1} ${unit2} | ${value} ${unit2} = ${output2} ${unit1} `)

} 

convertButton.addEventListener("click", function (){
let inputValue = Number(inputContainer.value);
lengthOutput.textContent=output(inputValue,"meters","feet", 3.281 )
volumeOutput.textContent=output(inputValue,"liters","gallons", 0.264 )
massOutput.textContent=output(inputValue,"kilos","pounds", 2.204 )



})

























  







