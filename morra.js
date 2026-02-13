const argomenti = process.argv.splice(2);

if (argomenti.length === 0){
    console.log("Ottimo! Giochiamo a Morra Cinese!");
    console.log("Scegli: 1-Sasso, 2-Carta, 3-Forbici");
    process.exit(1);
}

const arg = Number(argomenti[0]);

if (isNaN(arg) || arg < 1 || arg > 3){
    console.log("Devi scegliere tra 1 - 2 - 3")
    process.exit(1);
}

if (arg === 1){console.log("Hai scelto Sasso")}
else if (arg === 2){console.log("Hai scelto Carta")}
else if (arg === 3){console.log("Hai scelto Forbici")}

const pc = Math.floor(Math.random()*3)+1;

if (pc === 1){console.log("Io ho scelto Sasso")}
else if (pc === 2){console.log("Io ho scelto Carta")}
else {console.log("Io ho scelto Forbici")}

if (arg === pc){console.log("Pareggio :|")}
else if ((arg === 1 && pc === 2)||(arg === 2 && pc === 3) || (arg === 3 && pc ===1)){console.log("Ho vinto io ;)")}
else {console.log("Oh no! mi hai battuto  :( ...")}

console.log ("Vuoi rigiocare?");
