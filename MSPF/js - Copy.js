var pollInput = document.getElementById("answer")
var spanTemp = document.getElementsByTagName("span")[0]
document.getElementById("checkButton").addEventListener("click", check)
var listOfNames = [
"Alfonso Jose Tanael",
"Amos Santos",
"Carlo Viado Amigable",
"Daniel Bacud",
"Forth Garcia",
"Francis Uy",
"Gabriel Tee",
"Hans Carinugan",
"Ivan Benedict Pagaddu",
"Ivan Pitogo",
"James Ordine Gunnacao",
"Jan Francois Severo",
"Jeth Balicao",
"Jhaymar Amir Yu",
"Jiggy Dungca",
"Joaquin Covar",
"Jonas Victor Guinto",
"Jose Oliver Narvasa",
"Joshua Adviento",
"Lorenzo Manuel Ante",
"Marion Magsuay",
"Nelson Paguirigan Jr.",
"Patrick Mercado",
"Raphael A. Odevillas",
"Red Ordoñez",
"Simoun Sitson",
"Vincent Arnold Gomez",
"Yanni Ranollo"
]
var listOfNamesTG = [
'Danilo',
'Jonathan',
'Derick Simbol',
'Jairus Ralf Bejer',
'LeiPars',
'Kikoy',
'Saul Andrew',
'machu',
'Evjon',
'R. Jordan Bunayog',
'Alexis Canto',
'ecko',
'Yel',
'Rendzborg',
'Louie',
'James Agsalog',
'AK',
'Aaron Aduan',
'cm',
'Jalen Nikolai Bravo',
'ferdinand',
'Eynss',
'Zild',
'Jipz',
'JUAN MIGUEL SEBASTIAN E. ORILLE',
'Amado Jr. Ocasla'
]
function check(){
	var tempListOfNames = listOfNames
	var pollInputAnswer = pollInput.value
	console.log(pollInputAnswer)
	for(i=0;i<tempListOfNames.length;i++){
		console.log(tempListOfNames[i])
		if((pollInputAnswer.includes(tempListOfNames[i]))){
			tempListOfNames.splice(i,1)
			i--;
		}
	}
	var tempString = "";
	tempString += "<br />"
	for(i=0;i<tempListOfNames.length;i++){
		tempString +='@'
		tempString +=tempListOfNames[i]
		tempString += "\n\n"
		tempString += "<br />"
	}
	console.log(tempString)
	spanTemp.innerHTML=tempString;
	console.log(tempListOfNames)
}

var pollInput2 = document.getElementById("answer2")
var spanTemp2 = document.getElementsByTagName("span")[1]
document.getElementById("checkButton2").addEventListener("click", check2)
function check2(){
	var tempListOfNames = listOfNamesTG
	var pollInputAnswer = pollInput2.value
	console.log(pollInputAnswer)
	for(i=0;i<tempListOfNames.length;i++){
		console.log(tempListOfNames[i])
		if((pollInputAnswer.includes(tempListOfNames[i]))){
			tempListOfNames.splice(i,1)
			i--;
		}
	}
	var tempString = "";
	tempString += "<br />"
	for(i=0;i<tempListOfNames.length;i++){
		tempString +='@'
		tempString +=tempListOfNames[i]
		tempString += "\n\n"
		tempString += "<br />"
	}
	console.log(tempString)
	spanTemp2.innerHTML=tempString;
	console.log(tempListOfNames)
}

/**
var names = document.getElementsByClassName("peer-title")
var strOfNames = ""
for (i=0;i<names.length;i++){
	strOfNames = strOfNames + names[i].innerText + " "
}
console.log(strOfNames)
*/