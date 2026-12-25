let userphoto=document.getElementById("userPhoto")
let userid=document.getElementById('userId')
let Name=document.getElementById('name')
let userage=document.getElementById('userAge')
let nation=document.getElementById("nation")
let btn=document.getElementById('btn')
let loding=document.getElementById("loding")

 
async function myList(params) {
  
try {
   let Response=await fetch("https://randomuser.me/api/")
    let data= await Response.json()
    
if (!Response.ok) {
  throw new Error("api erro");
  
}

    userphoto.src=data.results[0].picture.large
  Name.innerText=`Name: ${data.results[0].name.first}`;
  userage.innerText=`Age: ${data.results[0].registered.age}`;
nation.innerText=`Contry: ${data.results[0].nat}`;
userid.innerText=`UserId: ${data.results[0].login.username}`;

} catch (error) {
  console.log(error);
  loding.innerText=`${error,"api error try again"}`
}

}


btn.addEventListener('click',myList)
