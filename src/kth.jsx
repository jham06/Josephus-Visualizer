import Icon from './Icons.jsx'

function Kth (props) {
    return (<div className="counter-container"> 
        <span className='count-label'>Steps <i>k</i></span>
        <div className='counter'>
          <button disabled={props.isRunning} onClick={props.decrementK} aria-label="Fewer steps"><Icon name="minus" /></button>
          <output className='count-display'>{props.steps}</output>
          <button disabled={props.isRunning} onClick={props.incrementK} aria-label="More steps"><Icon name="plus" /></button>
        </div>
        <button disabled={props.isRunning} className='counter-reset' onClick={props.resetK} aria-label="Reset steps" title="Reset steps"><Icon name="undo" /></button>
        </div>
    )
}

export default Kth
