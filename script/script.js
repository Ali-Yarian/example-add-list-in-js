function f(){
    let input=document.getElementById("input").value;

    let li1=document.createElement("li");
    li1.style.color="black";
    let ul=document.getElementById("menu").appendChild(li1);
   li1.innerHTML=input;


}