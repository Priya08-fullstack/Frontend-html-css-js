// generator functions

function display() {
    yield "Anu"
    yield "Manu"
    yield "Rinu"


}
 let out = display();
 console.log(`out =`, out)
 console.log(`out =`, out.next())
 console.log(`out =`, out.next())
 console.log(`out =`, out.next())
