"use strict"
const pkg = require("../package.json")
const { add,subtract, applyDiscount } = require("./calculator")
function main(){
    const lines = [`${pkg} v${pkg.version}`,
        `add(2,3) = ${add(2,3)}`,
        `subtract(10,5) =${subtract(10,5)}`,
        `applyDiscount(5000,15) = ${applyDiscount(5000,15)}`

    ]

    // Writing the code to be executed in the console.
    process.stdout.write(lines.join("\n") + "\n")

// This is make sure it only runs when it is the main file being executed.
    if(require.main===module){
        main()
    }

}


module.export={main}