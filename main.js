if(localStorage.count1 == null)
{
     localStorage.setItem("count1" , "0");
}

if (localStorage.count2 == null) {
    localStorage.setItem("count2", "0");
}
 
let counter1 = Number(localStorage.count1);
let counter2 = Number(localStorage.count2);

if(localStorage.player1 == null && localStorage.player2 == null)
{  
let name1 = prompt("Enter the name of the first player");
let name2 = prompt("Enter the name of the second player");
localStorage.setItem("player1", name1);
localStorage.setItem("player2", name2);
names.innerHTML = `${localStorage.player1} (X) Vs ${localStorage.player2} (O)`;
}

else
{
names.innerHTML = `${localStorage.player1} (X) Vs ${localStorage.player2} (O)`;
}

function clear_data()
{
    localStorage.clear();
    location.reload();
}

result.innerHTML = `${localStorage.player1} : ${localStorage.count1} ,  ${localStorage.player2} : ${localStorage.count2}`;


let title = document.querySelector(".title");
let turn = "X";
let squares = [];

function end(num1, num2, num3) {

    if(squares[num1] == "X")
    {
        title.innerHTML = `${localStorage.player1} Winner`;
        counter1++;
        localStorage.setItem("count1" , counter1);
    }
    else if(squares[num1] == "O")
    {
        title.innerHTML = `${localStorage.player2} Winner`;
        counter2++;
        localStorage.setItem("count2", counter2);
   }

    document.getElementById("item" + num1).style.background = "green";
    document.getElementById("item" + num2).style.background = "green";
    document.getElementById("item" + num3).style.background = "green";

    setInterval(function () {
        title.innerHTML += ".";
    }, 500);

    setTimeout(function () {
        location.reload();
    }, 3000);
}




function winner() {

    for (let i = 1; i <= 9; i++) {
        squares[i] = document.getElementById("item" + i).innerHTML;
    }

    if (squares[1] == squares[2] && squares[2] == squares[3] && squares[1] != "") {
        end(1, 2, 3);
        return true;
    }

    if (squares[4] == squares[5] && squares[5] == squares[6] && squares[4] != "") {
        end(4, 5, 6);
        return true;
    }

    if (squares[7] == squares[8] && squares[8] == squares[9] && squares[7] != "") {
        end(7, 8, 9);
        return true;
    }

    if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != "") {
        end(1, 4, 7);
        return true;
    }

    if (squares[2] == squares[5] && squares[5] == squares[8] && squares[2] != "") {
        end(2, 5, 8);
        return true;
    }

    if (squares[3] == squares[6] && squares[6] == squares[9] && squares[3] != "") {
        end(3, 6, 9);
        return true;
    }

    if (squares[1] == squares[5] && squares[5] == squares[9] && squares[1] != "") {
        end(1, 5, 9);
        return true;
    }

    if (squares[3] == squares[5] && squares[5] == squares[7] && squares[3] != "") {
        end(3, 5, 7);
        return true;
    }

    return false;
}

let counter = 0; 
function game(id) {

    let element = document.getElementById(id);

    if (element.innerHTML != "") return;

    counter++;

    element.innerHTML = turn;

    if (winner()) return;

    if (counter === 9) {

        title.innerHTML = "No Winner!";

        let interval = setInterval(function () {
            title.innerHTML += ".";
        }, 500);

        setTimeout(function () {
            clearInterval(interval);
            location.reload();
        }, 3000);

        return;
    }

   /*  turn = (turn === "X") ? "O" : "X";
    title.innerHTML = turn; */

    if(turn === "X")
    {
        title.innerHTML = localStorage.player2
        turn = "O"
    }
    else if(turn === "O")
    {
        title.innerHTML = localStorage.player1
        turn = "X";
    }
}


