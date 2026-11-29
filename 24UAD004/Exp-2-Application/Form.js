document.getElementById('registrationForm').addEventListener('submit',function(e)

{
    preventDefault();

    let name=document.getElementById('name').value
    if (name.trim()===''){
        document.getElementById('NameRequired').innerText='FullName is required'
    }
    else {
    document.getElementById("NameRequired").innerText = "";
    }


    let email=document.getElementById('email').value
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailPattern.test(email)){
        document.getElementById("EmailRequired").innerText = "Email is required.";
    } 
    else{
        document.getElementById("EmailRequired").innerText = "";
    }

    
    let password=document.getElementById('password').value
    if(password.length<6){
        document.getElementById("PasswordRequired").innerText = 'Password must be at least 6 characters long.';
    }
    else{
        document.getElementById("PasswordRequired").innerText = '';
    }


    let phone=document.getElementById('phone').value
    let phonepattern = /^\+?[1-9]\d{9}$/;
    if(!phonepattern.test(phone)){
        document.getElementById("PhoneRequired").innerText = "Contact number is required.";
    }
    else{
        document.getElementById("PhoneRequired").innerText = "";
    }

    let country=document.getElementById('country').value
    if(country.trim()===''){
        document.getElementById("CountryRequired").innerText = "Please select a country.";
    }
    else{
        document.getElementById("CountryRequired").innerText = "";
    }


});



