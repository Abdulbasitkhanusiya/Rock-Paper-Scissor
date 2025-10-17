let userscore = 0;
let comscore = 0;

const option = document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const gencompchoice=()=>{
	const options=["rock","paper","scissor"];
	const randidx = Math.floor(Math.random() * 3);
	return options[randidx];
}

const drawgame=()=>{
	console.log("Game was draw");
	msg.innerText="Game was draw.Play again.";

}

const showwin=(userwin)=>{
	if(userwin){
		console.log("You are win");
		msg.innerText="You Win";
		msg.style.backgroundColor="green";
		userscore++;
    document.getElementById("user-score").innerText = userscore;
	}
	else{
		console.log("You lose");
		msg.innerText="You Lose";
		msg.style.backgroundColor="red";
		comscore++;
		document.getElementById("com-score").innerText = comscore;
	}
}

const playgame=(userchoice)=>{
	const compchoice = gencompchoice();

	if(userchoice === compchoice){
		drawgame();
	}
	else{
		let userwin = true;
		if(userchoice==="rock"){
			userwin = compchoice === "paper" ? false :true;
		}
		else if(userchoice === "scissor"){
			userwin = compchoice === "scissor" ? false : true;
		}
		else{
			userwin = compchoice === "rock" ? false : true;
		}
		showwin(userwin);
	}
}

option.forEach((choice)=>{
	choice.addEventListener("click",() =>{
		const userchoice=choice.getAttribute("id");
		playgame(userchoice);
	});
});