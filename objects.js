// In JS objects are in key value pair

var person = {
    firstName : "Omkar",
    lastName : "Bade",
    age : 20,
    oensCar : false
}

console.log(person)

//Dot notation
console.log(person.firstName)

//Brackets method
console.log(person['lastName'])

var cap ={
    firstNmae : 'Subodh',
    lastName : 'Birajdar',
    age : 20,

    friends : ['Omkar Bade', 'Harshit Ingavle'],

    isAvenger : true,
    
    address : {
        state : 'Yew york',
        city : {
            name : 'Brooklyn',
            pincode : 123455
        }
    }
}

console.log(cap)
console.log(cap.friends[1])
console.log(cap.address.city.name)

cap.isAvenger = false
console.log('cap Object after modifying the value of isAvenger :', cap)

cap.movies = ['Atonment', 'The notebook', 'Pride & Prejudice']
console.log('cap Object after adding new property in the original object :', cap)

delete cap.age
console.log('After d3eleting the age property :',cap)