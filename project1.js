# javascript code for project1 


const btn=document.querySelectorAll('.button')
 const body= document.querySelector('body')


 btn.forEach(function(btn){
  btn.addEventListener("click", function(e){
console.log(e.target)
switch(e.target){
  case grey:
    body.style.backgroundColor=e.target.id
    break;
    case white:
    body.style.backgroundColor=e.target.id
    break;
    case blue:
    body.style.backgroundColor=e.target.id
    break;

    default:
      body.style.backgroundColor=e.target.id
    break;
}
   })
 });
