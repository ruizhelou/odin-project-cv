import phoneIcon from '../assets/phone.svg'
import emailIcon from '../assets/email.svg'
import addressIcon from '../assets/address.svg'
import '../styles/cv-section.css'

function GeneralInformationSection({ name, title, email, phone, address, summary, onEdit }) {
    return (
        <div className='section-container'>
            <section className='section-item'>
                <h1>{name}</h1>
                <h2>{title}</h2>
            </section>
            <section className='section-item'>
                <h2>Contact</h2>
                <ul>
                    <li className='contact-item'><img src={emailIcon} alt='' className='icon'/>{email}</li>
                    <li className='contact-item'><img src={phoneIcon} alt='' className='icon'/>{phone}</li>
                    <li className='contact-item'><img src={addressIcon} alt='' className='icon'/>{address}</li>
                </ul>
            </section>
            <section className='section-item'>
                <h2>Personal statement</h2>
                <p>{summary}</p>
            </section>
            <button className='edit-button' onClick={onEdit}>Edit</button>
        </div>
    )
}

export default GeneralInformationSection