import '../styles/cv-section.css'

function EducationSection({ education, onEdit, onRemove }) {
    return (
        <div className='section-container'>
        <h1>Education</h1>
        <button className='edit-button' onClick={onEdit}>Edit</button>
        {
            education.map(education => {
                return (
                    <section className='section-item' key={education.id}>
                        <button className='remove-button' onClick={e => onRemove(e, education.id)}>Remove</button>
                        <h2>{education.school}</h2>
                        <div className='date-range'>{education.dateFrom} - {education.dateTo}</div>
                        <h3>{education.qualification}</h3>
                        {
                            education.majors.length === 0 ? null :
                            <p>Majors: {education.majors.map(major => <span className='tag' key={crypto.randomUUID()}>{major}</span>)}</p>
                        }
                        {
                            education.minors.length === 0 ? null :
                            <p>Minors: {education.minors.map(minor => <span className='tag' key={crypto.randomUUID()}>{minor}</span>)}</p>
                        }
                    </section>
                )
            })
        }
        </div>
    )
}

export default EducationSection
