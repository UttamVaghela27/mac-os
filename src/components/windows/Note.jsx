import { useEffect,useState } from 'react'
import './note.scss'
import Macwindow from './Macwindow'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const Note = ({windowName , setWindowsState}) => {
    const [markDown, setMarkDown] = useState(null)

    useEffect(()=>{
        fetch('./note.txt')
        .then(res=>res.text())
        .then(text=>setMarkDown(text))
    },[])
  return (
    <Macwindow windowName={windowName} setWindowsState={setWindowsState}>
            <div className='note-window'>
                { markDown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markDown}</SyntaxHighlighter> : <p>Loading...</p> }
            </div>
    </Macwindow>
  )
}

export default Note