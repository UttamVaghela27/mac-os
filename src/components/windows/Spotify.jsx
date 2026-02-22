import Macwindow from './Macwindow'

const Spotify = ({windowName , setWindowsState}) => {
  return (
    <Macwindow width='25vw' windowName={windowName} setWindowsState={setWindowsState}>
        <div className='spotify-window'>
            <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/artist/4YRxDV8wJFPHPTeXepOstw?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
    </Macwindow>
  )
}

export default Spotify