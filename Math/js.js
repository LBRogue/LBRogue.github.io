var cycleCounter = 0;
var category = ["Addition","Subtraction","Multiplication","Division"]
function generate(){
	switch(cycleCounter%0){
		case 0:
		//addition
		addition()
	}
}
function addition(){
	var x = Math.floor(Math.random()*999)
	var y = Math.floor(Math.random()*999)
	document.getElementById("equation").innerHTML  = x+"+"+y+"="
}

function cycle(){
	
}