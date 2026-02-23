import './app.scss'
import { useState } from 'react'
import Docs from "./components/Docs"
import Nav from './components/Nav'
import Cli from './components/windows/Cli'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'

const App = () => {
  const [windowsState, setWindowsState] = useState({
    github:false,
    note:false,
    resume:false,
    spotify:false,
    cli:false
  })

  const [zMap, setZMap] = useState({
    github: 1,
    note: 1,
    resume: 1,
    spotify: 1,
    cli: 1
  })

  const [topZ, setTopZ] = useState(10)

  const bringToFront = (name) => {
    setTopZ(prev => {
      const next = prev + 1
      setZMap(z => ({ ...z, [name]: next }))
      return next
    })
  }

  return (
    <main>
      <Nav/>
      <Docs windowsState={windowsState} setWindowsState={setWindowsState}/>

      {windowsState.github && (
        <Github
          windowName="github"
          zIndex={zMap.github}
          bringToFront={bringToFront}
          setWindowsState={setWindowsState}
        />
      )}

      {windowsState.note && (
        <Note
          windowName="note"
          zIndex={zMap.note}
          bringToFront={bringToFront}
          setWindowsState={setWindowsState}
        />
      )}

      {windowsState.resume && (
        <Resume
          windowName="resume"
          zIndex={zMap.resume}
          bringToFront={bringToFront}
          setWindowsState={setWindowsState}
        />
      )}

      {windowsState.spotify && (
        <Spotify
          windowName="spotify"
          zIndex={zMap.spotify}
          bringToFront={bringToFront}
          setWindowsState={setWindowsState}
        />
      )}

      {windowsState.cli && (
        <Cli
          windowName="cli"
          zIndex={zMap.cli}
          bringToFront={bringToFront}
          setWindowsState={setWindowsState}
        />
      )}
    </main>
  )
}

export default App