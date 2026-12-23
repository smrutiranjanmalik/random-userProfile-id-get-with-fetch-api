let userphoto=document.getElementById("userPhoto")
let userid=document.getElementById('userId')
let Name=document.getElementById('name')
let userage=document.getElementById('userAge')
let nation=document.getElementById("nation")
let btn=document.getElementById('btn')

async function myList(params) {
    let Response=await fetch("https://randomuser.me/api/")
  
    let data= await Response.json()
    console.log(data);
    userphoto.src=data.results[0].picture.medium
    Name.innerText=`Name: ${data.results[0].name.first}`
    userid.innerText=`UserId: ${data.results[0].login.username}`
      userage.innerText=`Age: ${data.results[0].dob.age}`
      nation.innerText=`Contry; ${data.results[0].nat}`
}


btn.addEventListener('click',myList)