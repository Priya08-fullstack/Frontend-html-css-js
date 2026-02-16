//  default parameters

function product(a,b=9) {
    document.writeln( `<h1> product =${a*b} </h1>`)
}
product(10,20)
product(9)