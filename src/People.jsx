// Each person is a clay lot: a broken piece of pottery with their number scratched into it.

// Now i have access to the index and total, which makes me be able to calculate the positions of the circles. 
// Positions are percentages of the container, so the circle scales with the screen.
const center = 50;
const radius = 45;

// A rough, uneven outline. It depends only on the id, so a piece keeps its shape for the whole game.
const outline = (id) => {
  const corners = 5 + (id % 3)
  const points = []
  for (let i = 0; i < corners; i++) {
    const wobble = Math.abs(Math.sin(id * 12.9 + i * 78.2)) // 0 to 1, looks random
    const turn = ((i + wobble * 0.55) / corners) * 2 * Math.PI
    const reach = 38 + Math.abs(Math.sin(id * 7.3 + i * 31.7)) * 12
    points.push(`${(50 + reach * Math.cos(turn)).toFixed(1)},${(50 + reach * Math.sin(turn)).toFixed(1)}`)
  }
  return points.join(' ')
}

function People (props) {

const angle = (2 * Math.PI / props.total) * props.index - Math.PI /2
const dx = Math.cos(angle)
const dy = Math.sin(angle)

const shape = outline(props.id)
const status = props.winner ? "winner" : props.alive ? "alive" : "dead"
const clay = `clay-${props.id}`

        return (
            <svg
              className={`person ${status}`}
              viewBox="0 0 100 100"
              role="img"
              aria-label={`Player ${props.id}, ${props.alive ? "standing" : "eliminated"}`}
              style={{ left: `${center + radius * dx}%`, top: `${center + radius * dy}%`, '--total': props.total }}>
              <defs>
                {/* the light comes from the middle of the circle, so every piece is brightest on its inner side */}
                <linearGradient id={clay} gradientUnits="userSpaceOnUse" x1={50 - 44 * dx} y1={50 - 44 * dy} x2={50 + 44 * dx} y2={50 + 44 * dy}>
                  <stop className="clay-lit" offset="0" />
                  <stop className="clay-shade" offset="1" />
                </linearGradient>
              </defs>
              <polygon className="edge" points={shape} transform={`translate(${5 * dx} ${5 * dy})`} />
              <polygon className="face" points={shape} fill={`url(#${clay})`} stroke={`url(#${clay})`} />
              {!props.alive && <path className="crack" d="M24 14 L36 34 L28 48 L44 66 L38 90" transform={`rotate(${props.id * 47} 50 50)`} />}
              <text className="scratch-light" x="51.5" y="71.5">{props.id}</text>
              <text className="scratch" x="50" y="70">{props.id}</text>
            </svg>
        )
}

export default People
