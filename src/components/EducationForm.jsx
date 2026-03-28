import { useState } from "react"
import '../styles/cv-form.css'

function EducationForm({ showForm, onSubmit }) {
    const [schoolInput, setSchoolInput] = useState('Amesbury University')
    const [qualificationInput, setQualificationInput] = useState('Bachelor of Laws')
    const [majorInput, setMajorInput] = useState('Law')
    const [minorInput, setMinorInput] = useState('Finance')
    const [dateFromInput, setDateFromInput] = useState('2018-02-26')
    const [dateToInput, setDateToInput] = useState('2020-12-15')

    const [majorsToAdd, setMajorsToAdd] = useState([])
    const [minorsToAdd, setMinorsToAdd] = useState([])

    function addMajor() {
        if(majorInput.trim().length === 0) {
            return
        }
        setMajorsToAdd([...majorsToAdd, majorInput])
    }

    function addMinor() {
        if(minorInput.trim().length === 0) {
            return
        }
        setMinorsToAdd([...minorsToAdd, minorInput])
    }

    function clearMajors() {
        setMajorsToAdd([])
    }

    function clearMinors() {
        setMinorsToAdd([])
    }

    if(!showForm) {
        return null
    }

    return (
        <form className="form-card" onSubmit={e => onSubmit(e, majorsToAdd, minorsToAdd)}>
            <div className="form-input">
                <label htmlFor="school">School name: </label>
                <input type="text" id="school" value={schoolInput} onChange={e => { setSchoolInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="qualification">Qualification: </label>
                <input type="text" id="qualification" value={qualificationInput} onChange={e => { setQualificationInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="major">Add major: </label>
                <input type="text" id="major" value={majorInput} onChange={e => { setMajorInput(e.target.value) }}/>
                <div className="button-group">
                    <button className="form-button add-button" type="button" onClick={addMajor}>Add</button>
                    <button className="form-button clear-button" type="button" onClick={clearMajors} >Clear</button>
                </div>
                <div className="tags">
                    {majorsToAdd.map(major => <span className="tag">{major}</span>)}
                </div>
            </div>
            <div className="form-input">
                <label htmlFor="minor">Add minor: </label>
                <input type="text" id="minor" value={minorInput} onChange={e => { setMinorInput(e.target.value) }}/>
                <div className="button-group">
                    <button className="form-button add-button" type="button" onClick={addMinor}>Add</button>
                    <button className="form-button clear-button" type="button" onClick={clearMinors}>Clear</button>
                </div>
                <div className="tags">
                    {minorsToAdd.map(minor => <span className="tag">{minor}</span>)}
                </div>
            </div>
            <div className="form-input">
                <label htmlFor="dateFrom">Start date: </label>
                <input type="date" id="dateFrom" value={dateFromInput} onChange={e => { setDateFromInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="dateTo">Start date: </label>
                <input type="date" id="dateTo" value={dateToInput} onChange={e => { setDateToInput(e.target.value) }}/>
            </div>
            <button type='submit' className='form-button submit-button'>Submit</button>
       </form>
    )
}

export default EducationForm