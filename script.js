const slider=document.querySelector("#slider")
const slidervalue=document.querySelector(".slidervalue")
const numbercheck=document.querySelector(".number")
const charcheck=document.querySelector(".character")
const op=document.querySelector("#output")
const copy=document.querySelector(".copybutton")


let numbercheckvalue=numbercheck.checked
let charcheckvalue=charcheck.checked

// console.log(numbercheck.value)
// console.log(slidervalue,slider)
let passsizestr="0"

let passsize=parseInt(passsizestr)


slider.addEventListener("input",()=>{
    slidervalue.innerHTML=slider.value
    passsizestr=slider.value
    passsize=parseInt(passsizestr)
    console.log("pass",passsize)
    numbercheckvalue=numbercheck.checked
    charcheckvalue=charcheck.checked
    generatepassword(passsize,numbercheckvalue,charcheckvalue)

})

numbercheck.addEventListener("click",()=>{
    numbercheckvalue=numbercheck.checked
    generatepassword(passsize,numbercheckvalue,charcheckvalue)
})

charcheck.addEventListener("click",()=>{
      charcheckvalue=charcheck.checked
    generatepassword(passsize,numbercheckvalue,charcheckvalue)
})

function generatepassword(size,numbercheck,charcheck)
{
   op.value=""
   let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

   const number="0123456789"
   const character='!@#$%&*_+-,.:'


   console.log(size,numbercheck,charcheck)
   if(numbercheck)
   {
    str=str+number;
   }
   if(charcheck)
   {
    str=str+character
   }
   let output=""
   for(i=0;i<size;i++)
   {
    let indx=Math.floor(Math.random()*str.length)
    // console.log(indx)
    output=output+str[indx]
   }
   console.log(output)
   
   op.value=output

}

copy.addEventListener("click",()=>{
    const text=op.value;
    navigator.clipboard.writeText(text)
    alert("password copied!")
})

// sqVLLZauqxEaujwCaizJaqFp 8cyBOR2TyS1FVlE