import { useState } from "react"
import WorkExperienceForm from './WorkExperienceForm'
import WorkExperienceSection from './WorkExperienceSection'
import "../styles/cv-container.css"

function WorkExperienceContainer() {
    const [workExperience, setWorkExperience] = useState([
        {
            id: crypto.randomUUID(),
            company: 'Novastack',
            position: 'Software Engineer',
            dateFrom: '2015-02-28',
            dateTo: '2017-11-20',
            responsibilities: [
                'Implemeting Java Spring Boot restful APIs',
                'CI/CD migrations between Jenkins and GitHub Actions',
                'Java LTS language, library and framework migrations',
                'Manual, unit, integration, and end-to-end automated testing',
                'AWS infrastructure maintenance and cost optimisation'
            ]
        }
    ])
    const [showForm, setShowForm] = useState(false)

    function toggleEdit(e) {
        e.preventDefault()
        setShowForm(!showForm)
    }

    function handleSubmit(e, responsibilities) {
        e.preventDefault()
        const newWorkExperience = {
            id: crypto.randomUUID(),
            company: e.target.company.value,
            position: e.target.position.value,
            dateFrom: e.target.dateFrom.value,
            dateTo: e.target.dateTo.value,
            responsibilities: [...responsibilities]
        }
        setWorkExperience([...workExperience, newWorkExperience])
        setShowForm(false)
    }

    function handleRemove(e, id) {
        e.preventDefault()
        setWorkExperience(workExperience.filter(workExperience => workExperience.id !== id))
    }

    return (
        <div className="cv-container">
            <WorkExperienceSection workExperience={workExperience} onEdit={toggleEdit} onRemove={handleRemove}/>
            <WorkExperienceForm showForm={showForm} onSubmit={handleSubmit}/>
        </div>
    )
}

export default WorkExperienceContainer