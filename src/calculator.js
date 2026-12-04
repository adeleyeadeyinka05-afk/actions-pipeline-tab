"use strict"


function assertNumber(value,name){
    if(typeof value !== 'number'|| Number.isNaN(value)){
        throw new TypeError(`${name} must be a number`)
    }
}

function add(a,b){
    assertNumber(a,"a")
    assertNumber(b, "b")
    return a +b

}

function subtract(a,b){
      assertNumber(a,"a")
    assertNumber(b, "b")
 return   a-b
}



function applyDiscount(price, percent){
    assertNumber(price,"price")
    assertNumber(percent,"percent")

    if(percent<0 || percent>100) {
        throw new RangeError('PERCENT MUST BE BETWEEN 0 AND 100')
    }
return Math.round(price* (100-percent))/100




}

module.exports={add,subtract,applyDiscount}