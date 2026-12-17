// In JS objects are in key value pair
// ** imp : We can also add the "Functions" inside the object.

var person = {
    firstName : "Omkar",
    lastName : "Bade",
    age : 20,
    ownsCar : false
}

console.log(person) // whole "person" object is printed on the console 

//Dot notation
console.log(person.firstName)

//Brackets method
console.log(person['lastName']) // Bade should be the output 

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
console.log(cap.friends[1]) // 1st indexed element of friends array which is Harshit ingavale
console.log(cap.address.city.name) // it is a nested behaviour or a navigation to the element we want 
// output is : Brooklyn

cap.isAvenger = false // we can directly reassign the object properties by refreing them 
//for example we have initialized "isAvenger as True but now we are updating it to the false"
console.log('cap Object after modifying the value of isAvenger :', cap)

cap.movies = ['Atonment', 'The notebook', 'Pride & Prejudice'] // this is how we can add new properties into the object 
// The [property movies is not present at the time of initialization, so we are adding the new property into it]
console.log('cap Object after adding new property in the original object :', cap)

delete cap.age // We can also delete the property from the object by just using delete key word with dot notation
console.log('After deleting the age property :',cap)