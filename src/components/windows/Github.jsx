import Macwindow from './Macwindow'
import './github.scss'
import githubData from "../../assets/github.json"

const GitCard = ({ data }) => {
  return (
    <div className="card">
      <img src={data.image} alt="" />
      <h1>{data.title}</h1>
      <p className="description">{data.description}</p>

      <div className="tags">
        {data.tags.map((tag, i) => (
          <p key={i} className="tag">{tag}</p>
        ))}
      </div>

      <div className="urls">
        <a href={data.repoLink}>Repository</a>
        {data.demoLink && <a href={data.demoLink}>Demo link</a>}
      </div>
    </div>
  )
}

const Github = ({ windowName, zIndex, bringToFront, setWindowsState }) => {
  return (
    <Macwindow
      windowName={windowName}
      zIndex={zIndex}
      bringToFront={bringToFront}
      setWindowsState={setWindowsState}
    >
      <div className="cards">
        {githubData.map(project => (
          <GitCard key={project.id} data={project} />
        ))}
      </div>
    </Macwindow>
  )
}

export default Github