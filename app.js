// let x=null;
// let y=null
// console.log(x+y);



// closure............ ander walay function ko bahir walay  function ka access mil jata hay bi defsault
// if we have 2 functions outer and inside that outer function we have one variable and again inside
// that we have one more function that is inner so inside the inner function. we can access the 
// variable which can be declared inside the outer function

var Class=13;

function outer(){
var rollNo=123;
stdName="naveera";
    function inner(){
        console.log(Class);
        
        console.log(rollNo , stdName);
    }
    inner();
}
outer();