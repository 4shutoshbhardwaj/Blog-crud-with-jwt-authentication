import {Link} from "react-router-dom"
import { AuthContext } from "../context/authContext";
import { useContext } from "react";

const Navbar = () => {

    const {currentUser,logout}=useContext(AuthContext);

  return (
    <div className='navbar'>
      <div className='container'>
        <div className='logo'>
          <img src='https://static.vecteezy.com/system/resources/thumbnails/070/808/869/small/angry-yellow-duck-mascot-logo-on-shield-emblem-free-png.png' alt='logo'/>
        </div>
        <div className='links'>
          <Link className='link' to="/?cat=art"><h6>ART</h6></Link>
          <Link className='link' to="/?cat=science"><h6>SCIENCE</h6></Link>
          <Link className='link' to="/?cat=technology"><h6>TECHNOLOGY</h6></Link>
          <Link className='link' to="/?cat=cinema"><h6>CINEMA</h6></Link>
          <Link className='link' to="/?cat=design"><h6>DESIGN</h6></Link>
          <Link className='link' to="/?cat=food"><h6>FOOD</h6></Link>
          <span>{currentUser?currentUser.username:"John"}</span>
          {currentUser?(<span onClick={logout}>Logout</span>):(<Link className="link" to={"/login"}>Login</Link>)}
          <span className='write'><Link className='link' to="/write">Write</Link></span>
        </div>
      </div>
    </div>
  )
}

export default Navbar