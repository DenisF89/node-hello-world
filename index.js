const world="Boolean";

const argomenti = process.argv.splice(2);
const arg = argomenti[0]

if (!arg)
    {   
        console.log("Hello "+world+"!")
        console.log("Come ti chiami?")
    }
else {  
        console.log("Ciao "+arg+"!!!")
        console.log("Se vuoi giocare a morra cinese, run morra")
    }

const op = argomenti[1]

if (op == "quadrato")
    {
        const num = Number(argomenti[2]);
        const quadrato = num*num;
        console.log(quadrato);
    }
    else{process.exit}