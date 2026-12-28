// After receiving the array, it should display perfectly 
function People (props) {

// Now i have access to the index and total, which makes me be able to calculate the positions of the circles. 
// Positions are percentages of the container, so the circle scales with the screen.
const center = 50;
const radius = 43; // the ring the people stand on
const numberRadius = 35; // the numbers sit just inside the ring

const angle = (2 * Math.PI / props.total) * props.index - Math.PI /2
const place = (r) => ({
      left: `${center + r * Math.cos(angle)}%`,
      top: `${center + r * Math.sin(angle)}%`
})

const status = props.winner ? "winner" : props.alive ? "" : "dead"

        return (<>
            <div className={`person ${status}`} style={{ ...place(radius), '--total': props.total }}>{props.alive ? "❤️": "☠️"}</div>
            <span className={`person-number ${status}`} style={place(numberRadius)}>{props.id}</span>
        </>)
}

export default People
