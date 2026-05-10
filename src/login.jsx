import './login.css';

function login(){
    return (
        <div className='login'>
            <label>First Name</label>
            <input type='text' placeholder='Enter your first name' />
            <label>Second Name</label>
            <input type='text' placeholder='Enter your second name' />
            <label>Email</label>
            <input type='email' placeholder='Enter email address' />
            <button>Send message</button>
        </div>
    );
}

export default login;