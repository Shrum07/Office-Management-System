    document.getElementById('login').addEventListener('click', function (event) {
    event.preventDefault(); // Prevent form submission

    let Usnam = document.getElementById("Username").value;
    let Pass = document.getElementById("Password").value;
    let web_user = "Admin";
    let web_pass = "123456";

    if (Usnam === web_user && Pass === web_pass) {
        window.location = "index2.html";
    } else if(Usnam =="" && Pass==""){
        alert("Invalid Credentials!");
    } else if(Usnam == web_user && Pass!= web_pass){
        alert("Invalid Password");
    }else if(Usnam != web_user && Pass!= web_pass){
        alert("Invalid Username andPassword");
    }else{
        alert("Invalid Credentials!");
    }
});

