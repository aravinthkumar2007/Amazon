function Nav()
{
    return(
<>
    <nav className="navbar bg-1 fg-2">
        <div className="container-fluid">
            <a className="navbar-brand"><h1>Amazon <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS5Vog2JbC-J1dMQSjCh-yHWIiVZ2v6OvSHHLnkEX7Lw&s=10" width={50} /></h1></a>
            <form className="d-flex" role="search">
                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                <button className="btn-outline theme-success" type="submit">Search</button>
            </form>
        </div>
    </nav>
</>)
}
export default Nav