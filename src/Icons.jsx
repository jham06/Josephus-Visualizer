// Line icons from lucide (https://lucide.dev, ISC license), copied in so there is no extra package to install
const paths = {
  minus: 'M5 12h14',
  plus: 'M5 12h14 M12 5v14',
  undo: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8 M3 3v5h5',
  play: 'M6 3l14 9-14 9z',
  pause: 'M8 4v16 M16 4v16',
  next: 'M6 4l10 8-10 8z M19 5v14',
}

function Icon ({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export default Icon
