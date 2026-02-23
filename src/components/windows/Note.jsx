import { useEffect,useState } from 'react'
import './note.scss'
import Macwindow from './Macwindow'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const Note = (props) => {
    const [markDown, setMarkDown] = useState(null)

    useEffect(()=>{
        fetch('./note.txt')
        .then(res=>res.text())
        .then(text=>setMarkDown(text))
    },[])
  return (
    <Macwindow {...props}>
            <div className='note-window'>
                { markDown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markDown}</SyntaxHighlighter> : <p>Loading...</p> }
            </div>
    </Macwindow>
  )
}

export default Note