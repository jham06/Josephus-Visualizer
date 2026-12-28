import Icon from './Icons.jsx'

function Numbers (props) {
    return (<div className="counter-container"> 
        <span className='count-label'>People <i>n</i></span>
        <div className='counter'>
          <button disabled={props.isRunning} onClick={props.decrementN} aria-label="Fewer people"><Icon name="minus" /></button>
          <output className='count-display'>{props.people}</output>
          <button disabled={props.isRunning} onClick={props.incrementN} aria-label="More people"><Icon name="plus" /></button>
        </div>
        <button disabled={props.isRunning} className='counter-reset' onClick={props.resetN} aria-label="Reset people" title="Reset people"><Icon name="undo" /></button>
        </div>
    )
}

export default Numbers
