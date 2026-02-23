import './window.scss'
import { Rnd } from 'react-rnd'

const Macwindow = ({
  children,
  width="50vw",
  height="60vh",
  windowName,
  zIndex,
  bringToFront,
  setWindowsState
}) => {
  return (
    <Rnd
      default={{ width, height, x:230, y:100 }}
      style={{ zIndex }}
      onMouseDown={() => bringToFront(windowName)}
      onDragStart={() => bringToFront(windowName)}
      onResizeStart={() => bringToFront(windowName)}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            <div
              className="dot red"
              onClick={() =>
                setWindowsState(state => ({ ...state, [windowName]: false }))
              }
            />
            <div className="dot yellow" />
            <div className="dot green" />
          </div>

          <div className="title">
            <p>uttam vaghela - zsh</p>
          </div>
        </div>

        <div className="main-content">
          {children}
        </div>
      </div>
    </Rnd>
  )
}

export default Macwindow