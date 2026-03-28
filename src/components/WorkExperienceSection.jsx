import '../styles/cv-section.css'

function WorkExperienceSection({ workExperience, onEdit, onRemove }) {
    return (
        <div className='section-container'>
            <h1>Work experience</h1>
            <button className='edit-button' onClick={onEdit}>Edit</button>
            {
                workExperience.map(workExperience => {
                    return (
                        <section className='section-item' key={workExperience.id}>
                            <button className='remove-button' onClick={e => onRemove(e, workExperience.id)}>Remove</button>
                            <h2>{workExperience.company}</h2>
                            <div className='date-range'>{workExperience.dateFrom} - {workExperience.dateTo}</div>
                            <h3>{workExperience.position}</h3>
                            {
                                workExperience.responsibilities.length === 0 ? null :
                                <>
                                    <ol>
                                        { workExperience.responsibilities.map(responsibility => <li className='bullet-list' key={crypto.randomUUID()}>{responsibility}</li>) }
                                    </ol>
                                </>
                            }
                        </section>
                    )
                })
            }
        </div>
    )
}

export default WorkExperienceSection