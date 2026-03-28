import { useState } from "react"
import EducationSection from "./EducationSection"
import EducationForm from "./EducationForm"
import "../styles/cv-container.css"

function EducationContainer() {
    const [education, setEducation] = useState([
        {
            id: crypto.randomUUID(),
            school: 'Hartmore Academy',
            qualification: 'High School Diploma',
            majors: [],
            minors: [],
            dateFrom: '2009-01-30',
            dateTo: '2014-12-12'
        },
        {
            id: crypto.randomUUID(),
            school: 'Pembroke University',
            qualification: 'Bachelor of Science',
            majors: ['Computer Science', 'Statistics'],
            minors: ['Mathematics'],
            dateFrom: '2015-02-28',
            dateTo: '2017-11-20'
        }
    ])
    const [showForm, setShowForm] = useState(false)

    function toggleEdit(e) {
        e.preventDefault()
        setShowForm(!showForm)
    }

    function handleSubmit(e, majors, minors) {
        e.preventDefault()
        const newEducation = {
            id: crypto.randomUUID(),
            school: e.target.school.value,
            qualification: e.target.qualification.value,
            majors: [...majors],
            minors: [...minors],
            dateFrom: e.target.dateFrom.value,
            dateTo: e.target.dateTo.value
        }
        setEducation([...education, newEducation])
        setShowForm(false)
    }

    function handleRemove(e, id) {
        e.preventDefault()
        setEducation(education.filter(education => education.id !== id))
    }

    return (
        <div className="cv-container">
            <EducationSection education={education} onEdit={toggleEdit} onRemove={handleRemove}/>
            <EducationForm showForm={showForm} onSubmit={handleSubmit}/>
        </div>
    )
}

export default EducationContainer