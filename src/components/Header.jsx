import './design/Header.css';
import { Link, NavLink } from 'react-router';


const Header = () => {
    return (
        <div className='text-center space-y-4'>
            <h1>This Is Headers Components</h1>
            <nav className='flex gap-5 items-center mx-auto justify-center'>

                <NavLink to="/">Home</NavLink>
                <NavLink to="/mobile">Mobile</NavLink>
                <NavLink to="/laptop">Laptop</NavLink>
                <NavLink to="/user">User</NavLink>


            </nav>
        </div>
    );
};

export default Header;