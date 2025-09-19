let plusBtn=document.getElementById("plusBtn")
let menu=document.getElementById("menu")
let backdrop=document.getElementById("backdrop")
let cards=document.getElementById("cards")
let empty=document.getElementById("empty")
let inputs=["className","sectionName","subjectName","roomName"]
if(
      localStorage.getItem("mycards")
)
{
cards.innerHTML=localStorage.getItem("mycards")
   empty.style.display="none"
}
plusBtn.onclick=function(){
  if(
      menu.style.display=="block"
  )
  { 
menu.style.display="none" 

  }
  else{ 
          menu.style.display="block" 
  }
}
createBtn.onclick=function(){
   menu.style.display="none"
           backdrop.style.display="grid"
  for(
       let i=0;i<inputs.length;i++
  )
  {
document.getElementById(inputs[i]).value=""
  }
}
joinBtn.onclick=function(){
 menu.style.display="none"
   alert("Join class clicked")


}
cancelBtn.onclick=function(){
backdrop.style.display="none"
}
saveBtn.onclick=function(){
  let values=[]
  for(

let i=0;i<inputs.length;i++
  )
  {
    values.push(
         document.getElementById(inputs[i]).value
    )
  }
  for(let i=0;i<values.length;i++)
  {
    if(
         values[i]==""
    )
{
 return 
 }
  }
let card=document.createElement("div")
card.className="card"

    card.innerHTML="<div><b>Class:</b> "+values[0]+"</div>"+
                 "<div><b>Section:</b> "+values[1]+"</div>"+
                 "<div><b>Subject:</b> "+values[2]+"</div>"+
                 "<div><b>Room:</b> "+values[3]+"</div>"

  cards.appendChild(card)
empty.style.display="none"
  
        backdrop.style.display="none"

localStorage.setItem("mycards",cards.innerHTML)
}