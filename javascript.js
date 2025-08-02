

//writing
function write(element) {
  
  console.log(element);

  var input1 = document.getElementById("input");
  input1.value += element; 
}



document.getElementById("+").addEventListener("click",()=>write('+'));
document.getElementById("-").addEventListener("click",()=>write('-'));
document.getElementById("/").addEventListener("click",()=>write('/'));
document.getElementById("*").addEventListener("click",()=>write('*'));
document.getElementById("1").addEventListener("click",()=>write('1'));
document.getElementById("2").addEventListener("click",()=>write('2'));
document.getElementById("3").addEventListener("click",()=>write('3'));
document.getElementById("4").addEventListener("click",()=>write('4'));
document.getElementById("5").addEventListener("click",()=>write('5'));
document.getElementById("6").addEventListener("click",()=>write('6'));
document.getElementById("7").addEventListener("click",()=>write('7'));
document.getElementById("8").addEventListener("click",()=>write('8'));
document.getElementById("9").addEventListener("click",()=>write('9'));
document.getElementById("0").addEventListener("click",()=>write('0'));
document.getElementById("k").addEventListener("click",()=>write('('));
document.getElementById("k2").addEventListener("click",()=>write(')'));
document.getElementById(".").addEventListener("click",()=>write('.'));

//calculate

function calculate()
{
  var cal=document.getElementById("input").value;
 
 if(isValidExpression(cal)){
 
  let num=eval(cal);
  console.log(num);
  var input2 = document.getElementById("input");
  input2.value = num; }
  else{
    alert("wrong exprestion")
  }
  
  
}

document.getElementById("=").addEventListener("click",()=>calculate());
//DELET

function delet()
{
  var content=document.getElementById("input").value;
 
  var tol=content.length;
  console.log(tol)
  var input3= document.getElementById("input");
  if(tol<=1){
   input3.value = "";

  }
  else{
  input3.value = content[0]; 
  for(var i=1;i<=tol-2;i++)
  {
     input3.value += content[i]; 
  }
}

}

document.getElementById("del").addEventListener("click",()=>delet());


function isValidExpression(expr) {
  try {
    let result = eval(expr);
    return typeof result === "number" && isFinite(result); 
  } catch (error) {
    return false;
  }
}


function deletall()
{
   var input4= document.getElementById("input");
   input4.value="";
}

document.getElementById("AC").addEventListener("click",()=>deletall());