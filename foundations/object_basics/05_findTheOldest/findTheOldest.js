const edadDe = function(person){
    if(person.yearOfDeath){
       return person.yearOfDeath - person.yearOfBirth
    }else{
        return new Date().getFullYear() - person.yearOfBirth
    }
}

const findTheOldest = function(arr) {
    return arr.reduce((acum, person)=>{
        let edadPersona = edadDe(person);
        let edadAcum = edadDe(acum);
        if(edadPersona>edadAcum){
            return person;
        }else{
            return acum;
        }
    })
};

// Do not edit below this line
module.exports = findTheOldest;
