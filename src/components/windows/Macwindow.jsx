import './window.scss'
import { Rnd } from 'react-rnd'

const Macwindow = ({children,width="50vw",height="60vh",windowName,setWindowsState}) => {
  return (
    <Rnd default={{width:width,height:height, x:230,y:100}}>
        <div className="window">
            <div className="nav">
                <div className="dots">
                    <div 
                    onClick={()=>{setWindowsState(state=>({...state,[windowName]:false}))}}
                    className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>

                <div className="title"><p>uttam vaghela - zsh</p></div>
            </div>

            <div className="main-content">{children}</div>
        </div>
    </Rnd>
  )
}

export default Macwindow