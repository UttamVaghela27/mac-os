import './resume.scss'
import Macwindow from './Macwindow'

const Resume = (props) => {
  return (
    <Macwindow {...props}>
      <div className="resume-window">
        <embed src="/uttam vaghela.pdf" frameBorder="0" />
      </div>
    </Macwindow>
  )
}

export default Resume