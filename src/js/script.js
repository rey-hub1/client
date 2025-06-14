document.addEventListener('DOMContentLoaded', () => {
    // STATE
    const R = 9, C = 11
    let mazeLayout = [];
    let playerPos = {row: 1, col: 1}
    let canPlayerMove = false
    let currentPlayerPos;
    let usernameInput = get('usernameInput');
    let playGameBtn = get('playGameBtn')
    let welcomeContainer = get('welcomeContainer')
    let gameContainer = get('gameContainer')
    let instructionModal = get('instructionModal')
    let closeInstructionModal = get('closeInstructionModal')
    let InstructionBtn = get('InstructionBtn')
    const gameBoard = get('gameBoard');

    usernameInput.addEventListener('input', ()=> {
        if (usernameInput.value.trim() !== "") {
            playGameBtn.disabled = false
        }
    })

    playGameBtn.addEventListener('click', () => {
        welcomeContainer.style.display='none';
        gameContainer.style.display = 'flex'
        handleStartGame();

    })

    InstructionBtn.addEventListener('click', () => {
        instructionModal.style.display ='flex'
    })
    closeInstructionModal.addEventListener('click', () =>{
        instructionModal.style.display = 'none';
    })

    for (let r = 0; r < R; r++) {
        let rowArray = []
        for (let c = 0; c < C; c++){
            // let colArray = [0]
            let cell = document.createElement('div')
            if (c === 0 || c === 10 || r === 0 || r === 8) {
                rowArray.push('1')
                cell.classList.add('stone')
                cell.style.backgroundImage= " url('/assets/images/stone.jpg')"
            }
            else {
                rowArray.push('0')
                cell.classList.add('cell')
            }
            cell.id = `cell-${c}-${r}`
            gameBoard.appendChild(cell);
        }
        mazeLayout.push(rowArray)
    }

    let x = [[2,2], [4,2], [6,2], [8,2], [2,4], [4,4], [6,4], [8,4], [2,6], [4,6], [6,6], [8,6]]

    for ([x, y] of x){
        // console.log(x,y)
        get(`cell-${x}-${y}`).classList.add('stone')
    }
    // get('cell-2-2').classList.add('test')

    // console.log('Maze Layout', mazeLayout)

    
    function handleStartGame() {
        // Pos

        handleInitGame();
        handleMovingPhase();
        
    }
    function handleInitGame() {
        currentPlayerPos = {...playerPos}
        player = document.createElement('img')
        player.id = 'player'
        player.src = "/assets/images/char_down.png";
        get(`cell-${currentPlayerPos.row}-${currentPlayerPos.col}`).appendChild(player)
    }

    function handleMovingPhase() {
        canPlayerMove = true
        let gameTime = 0

        movingTimerId = setInterval(() => {
            gameTime++;
            // console.log(gameTime)
        }, 1000);
    }

    window.addEventListener('keydown', (event) => {
        // let playerMove = {...playerPos}
        console.log(currentPlayerPos);
        
        if(!canPlayerMove) return;
        switch (event.key) {
            case "ArrowUp":
                currentPlayerPos.col--
                break;
            case "ArrowDown":
                currentPlayerPos.col++
                break;
            case "ArrowLeft":
                currentPlayerPos.row--
                break;
            case "ArrowRight":
                currentPlayerPos.row++
                break;
            case " ":
                break;
            default:
                break;
        }
        console.log("COL", currentPlayerPos.col);
        
        if (currentPlayerPos.col <= 0 || currentPlayerPos.col >=8 || 
            currentPlayerPos.row <= 0 || currentPlayerPos.row >= 11
        ) {
           handleColl();
        }else{
            handleMove(currentPlayerPos)   
        }
    })
    
    function handleColl() {
        alert("Nabral")
    }

    function handleMove(currentPlayerPos) {
        let oldPlayer = get('player');
        console.log("MOVE");
        oldPlayer.remove()

        player = document.createElement('img')
        player.id = 'player'
        player.src = "/assets/images/char_down.png";
        get(`cell-${currentPlayerPos.row}-${currentPlayerPos.col}`).appendChild(player)
    }
    

// 2,2

})