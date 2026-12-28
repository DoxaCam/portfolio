import ReactMarkdown from 'react-markdown'
import resumeMd from '../data/resume.md?raw'

import "./resume.css"

function Resume() {
  return (
    <section className='text-color'>
      <ReactMarkdown>{resumeMd}</ReactMarkdown>
    </section>
  )
}

export default Resume
