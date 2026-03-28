import { useState } from 'react'
import '../styles/cv-form.css'

function WorkExperienceForm({ showForm, onSubmit }) {
    const [companyInput, setCompanyInput] = useState('Novastack')
    const [positionInput, setPositionInput] = useState('Software Engineer')
    const [dateFromInput, setDateFromInput] = useState('2022-05-02')
    const [dateToInput, setDateToInput] = useState('2026-03-01')
    const [responsibilityInput, setResponsibilityInput] = useState('AWS infrastructure maintenance')
    const [responsibilitiesToAdd, setResponsibilitiesToAdd] = useState([])

    function addResponsibility() {
        if(responsibilityInput.trim().length === 0) {
            return
        }
        setResponsibilitiesToAdd([...responsibilitiesToAdd, responsibilityInput])
    }

    function clearResponsibilities() {
        setResponsibilitiesToAdd([])
    }

    if(!showForm) {
        return null
    }

    return (
       <form className="form-card" onSubmit={e => onSubmit(e, responsibilitiesToAdd)}>
            <div className="form-input">
                <label htmlFor="company">Company name: </label>
                <input type="text" id="company" value={companyInput} onChange={e => { setCompanyInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="position">Position title: </label>
                <input type="text" id="position" value={positionInput} onChange={e => { setPositionInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="dateFrom">Start date: </label>
                <input type="date" id="dateFrom" value={dateFromInput} onChange={e => { setDateFromInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="dateTo">Start date: </label>
                <input type="date" id="dateTo" value={dateToInput} onChange={e => { setDateToInput(e.target.value) }}/>
            </div>
            <div className="form-input">
                <label htmlFor="responsibility">Add responsibility: </label>
                <input type="text" id="responsibility" value={responsibilityInput} onChange={e => { setResponsibilityInput(e.target.value) }}/>
                <div className="button-group">
                    <button className="form-button add-button" type="button" onClick={addResponsibility}>Add</button>
                    <button className="form-button clear-button" type="button" onClick={clearResponsibilities}>Clear</button>
                </div>
                <div className="tags">
                    {responsibilitiesToAdd.map(responsibility => <span className="tag">{responsibility}</span>)}
                </div>
            </div>
            <button type='submit' className='form-button submit-button'>Submit</button>
       </form>
    )
}

export default WorkExperienceForm