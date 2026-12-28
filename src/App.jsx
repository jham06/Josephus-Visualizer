import './App.css'
import visual from './assets/image.png'
import Icon from './Icons.jsx'
import Explanation from './Explanation.jsx'
import Numbers from './Numbers.jsx'
import Kth from './kth.jsx'
import People from './People.jsx'

import {useState, useEffect, useRef, useCallback} from 'react'

/* The initial stages of this project, setting up some variables. */

// WHAT CAN I DO NOW?
//  1. Add a popup that shows which player won
//  2. Change the circle emoji based on the status
//  3. Add gradient background. 
//  4. 


// The page opens on the original story: Josephus and his 40 soldiers, counting by threes
const START_N = 41
const START_K = 3

// Time between eliminations in autoplay, in milliseconds
const FASTEST = 200
const SLOWEST = 2000

const makePeople = (n) => Array.from({ length: n }, (_, i) => ({ id: i + 1, alive: true }))

function App () {
  const [isRunning, setisRunning] = useState(false) // for the autoplay

  const intervalRef = useRef(null)

  const [n, setN] = useState(START_N) // I am moving these variables here because they wont be correctly updated if defined in another file
  
  const [k, setK] = useState(START_K)

  const MIN = 2;

  const MAX = 50; // ok now i can set min and max, so i dont break my fucking code. 

  const [speed, setSpeed] = useState(700) // IN this case, the speed is initially 700ms, but the user can speed up if they wish 

  // Functions for N
  const incrementN = () => {setN(n => Math.min(MAX, n + 1))}; // These parts work to set the numbers for N and K
  const decrementN = () => {setN(Math.max(MIN, n - 1))} // if not go back to  setK(k + 1) and setK(Math.max(2, k - 1))
  const resetN = () => {setN(START_N)} 

  // Functions for K
  const incrementK = () => {setK(k => Math.min(MAX, k + 1))}
  const decrementK = () => {setK(Math.max(MIN, k - 1))}
  const resetK = () => {setK(START_K)} 

  // Now I need to add

  const [people, setPeople] = useState(() => makePeople(START_N))

  const generate = () => {
      setCurrentIdx(0) // a new game always starts counting from player 1
      setPeople(makePeople(n))
  }

   // console.log(people) used to debug

  const [currentIdx, setCurrentIdx] = useState(0);

  const eliminate = useCallback(() => {

    // I need to filter people, use the filter function, also need to get alivePeople.length

    const alivePeople = people.filter(person => person.alive)
    const numAlive = alivePeople.length

    if (alivePeople.length <= 1) {
      return
    } else {
      const remove = (currentIdx + k - 1) % numAlive
      const exit = alivePeople[remove] // this gets the specific object at the index
      
      setPeople(people.map(person => person.id === exit.id ? { ...person, alive: false } : person))
      setCurrentIdx(remove % (alivePeople.length - 1)); // works so it wraps around. 
      if (numAlive === 2) setisRunning(false) // that was the last elimination, so stop autoplay
    }
    // const newPeople = people.filter(person => !person.alive), reserve for now
  }, [people, currentIdx, k]) // only re-create this when the game state changes

  useEffect(()=> {
    if (isRunning) {
      intervalRef.current = setInterval(() => eliminate(), speed)
    } else {
      clearInterval(intervalRef.current)
    }

     return () => clearInterval(intervalRef.current)
  },[isRunning, eliminate, speed]) // side function, and its option for cleanup 

  /*
  useEffect( () => {
    const finalPeople = people.filter(person => person.alive)
    if (finalPeople.length === 1 && finalPeople.length > 0){
      console.log(`this is ${finalPeople.length}`)
      window.alert(`Congratulations Player ${finalPeople[0].id}, you are the last standing survivor!`)
    }
  }, [people]) // People is the dependency

  // I added eliminate on the dependency array as the isRunning variable correlates witht eh eliminate

    */
  function reset() {
    setPeople(makePeople(n))

    setisRunning(false) // since it is reset, it should not be running
    
    clearInterval(intervalRef.current) // Need to clear the interval again, as it is resetting, but kind of different than pause
    
    setCurrentIdx(0)
    }

   
    /*const finalPeople = people.filter(person => person.alive)
    if (finalPeople.length === 1){
      setPopupOpen(true)
    }  // IMPLEMENT POPUP AND WINNING SIGN */

    function final () {
      const finalPeople = people.filter(person => person.alive)
      if (finalPeople.length === 1){
        return true;
      }
    }
    
    
    const alivePeople = people.filter(person => person.alive) // do this so it doesnt give me a failure 
  return (
    <>
      <main className="stage">
        <header className="intro">
          <h1 className="title">Josephus Visualizer</h1>
          <p className="descrip">The Josephus problem is a famous mathematical puzzle where we imagine N people standing in a circle and starting at position 1, you eliminate every k-th person, counting around the circle until one survivor remains.</p>
        </header>

        <div className="setup">
          <Numbers people = {n} incrementN = {incrementN} decrementN = {decrementN} resetN = {resetN} isRunning={isRunning}/>
          <Kth steps = {k} incrementK = {incrementK} decrementK = {decrementK} resetK = {resetK} isRunning={isRunning}/>
          <button className='start' onClick={generate}>Create</button>
        </div>

        <div className='PeopleContainer'>
          {people.map((person,index) => (<People key={person.id} 
                                                 id={person.id} 
                                                 alive={person.alive}
                                                 index={index}
                                                 winner = {alivePeople.length === 1 && person.alive}
                                                 total={people.length}/>))}
          <div className={`message ${final() ? "won" : ""}`} role="status">
            {final() ? <><strong>{alivePeople[0].id}</strong>Player {alivePeople[0].id} survives</>
              : <><strong>{alivePeople.length}</strong>of {people.length} standing</>}
          </div>
        </div>

        <div className="playback">
          <button className="play-pause" disabled={final()} onClick = {() => setisRunning(!isRunning)}>
            <Icon name={isRunning ? "pause" : "play"} />{isRunning ? "Pause" : "Play"}
          </button>
          <button className='Next' disabled={final()} onClick={eliminate}><Icon name="next" />Next</button>
          <button className='reset' onClick = {reset}><Icon name="undo" />Restart</button>
          {/* flipped, so dragging right means less waiting and a faster game */}
          <label className="speed-control">Slow
            <input className="speed" type="range" aria-label="Autoplay speed" min={FASTEST} max={SLOWEST} value={FASTEST + SLOWEST - speed} onChange={(e) => setSpeed(FASTEST + SLOWEST - Number(e.target.value))}/>
            Fast</label>
        </div>
      </main>

      <section className="story">
        <Explanation />
        <figure className="romans">
          <img src={visual} width="1280" height="1280" loading="lazy" alt="Spiral diagram of 41 soldiers counting by threes, ending with soldiers 16 and 31" />
        </figure>
      </section>

      <footer className='end'>Copyright © 2026 Justin Ham. All rights reserved</footer>
    </>
  )
}
export default App
