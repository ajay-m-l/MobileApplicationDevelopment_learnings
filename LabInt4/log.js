localStorage.setItem("username","rvce");
localStorage.setItem("password","mca");

function verify(){
    let username =document.getElementById("username").value;
    let password=document.getElementById("password").value;
    let un=localStorage.getItem("username");
    let pas=localStorage.getItem("password");

    let stu=un.localeCompare(username);
    let spass=pas.localeCompare(password);
     
    if (stu != -1 && spass != -1){
        alert("authentication done");
    } else{
        alert("athentication failed");
    }
}