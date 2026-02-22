import "./cli.scss"
import Macwindow from './Macwindow'
import Terminal from 'react-console-emulator'

const Cli = ({windowName , setWindowsState}) => {
    const commands = {
        about: {
            description: 'About me',
            usage: 'about',
            fn: () => 'I am a full-stack web developer passionate about building modern web applications with React, Node.js, and cloud technologies.'
        },
        skills: {
            description: 'List technical skills',
            usage: 'skills',
            fn: () => `Frontend: React, Javascript, Tailwind, Sass, HTML/CSS
                       Databases: MySQL
                       Tools: Git, Vite`
        },
        projects: {
            description: 'View my projects',
            usage: 'projects',
            fn: () => `1. Portfolio Website - React + Vite
                       2. E-commerce Platform - React`
        },
        contact: {
            description: 'Get contact information',
            usage: 'contact',
            fn: () => `Email: uttamvaghela96@gmail.com
                       Phone: +91 9687082798
                       Location: Surat, Gujarat, India`
        },
        github: {
            description: 'Open GitHub profile',
            usage: 'github',
            fn: () => {
                window.open('https://github.com', '_blank')
                return 'Opening GitHub...'
            }
        },
        resume: {
            description: 'Download resume',
            usage: 'resume',
            fn: () => 'Resume download started...'
        },
        echo: {
            description: 'Echo a passed string',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        }
    }

    const welcomeMessage = `
╔════════════════════════════════════════╗
║     Welcome to My Portfolio CLI!       ║
╚════════════════════════════════════════╝

Hello! 👋 Welcome to my interactive portfolio. You can navigate through my work experience, skills, and projects using terminal commands.

Type 'help' to see all available commands, or try:
  • about     - Learn about me
  • skills    - View my technical skills
  • projects  - Check out my work
  • contact   - Get in touch

Happy exploring! 🚀
`

    return (
        <Macwindow windowName={windowName} setWindowsState={setWindowsState}>
            <div className="cli-window">
                <Terminal
                    commands={commands}
                    welcomeMessage={welcomeMessage}
                    promptLabel={'uttamvaghela:~$'}
                    promptLabelStyle={{ color: '#00ff00' }}
                />
            </div>
        </Macwindow>
    )
}

export default Cli