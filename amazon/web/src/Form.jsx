function Form() {
    return (
        <div className="work">
            <div className="bug">
                <h2>Amazon <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS5Vog2JbC-J1dMQSjCh-yHWIiVZ2v6OvSHHLnkEX7Lw&s=10" width={50} /></h2>
                <p><b>Working Options: </b>Virtual Customer & Tech Support, Corporate & Tech Roles, Delivery Driver (Amazon Flex), Sell Products, Affiliate Marketing, Delivery Station Ownership</p>
                <p><b>Contact Number:</b>+91 98843 85024 / 1800 425 0220</p>
                <p><b>Email ID:</b> amazon@electronics.com</p>
                <p><b>Address: </b> No. 25, Dr. Radhakrishnan Salai, Mylapore, Chennai – 600 004, Tamil Nadu, India </p>
            </div>
            <div className="layout">
                <form className="row g-2">
                    <div className="col-md-6">
                        <label htmlFor="inputName" className="form-label">Name</label>
                        <input type="email" className="form-control form-control-sm" id="inputEmail" placeholder="Enter Your Name" />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="inputEmail" className="form-label">Email</label>
                        <input type="password" className="form-control form-control-sm" id="inputPassword" placeholder="Enter Your Email Id" />
                    </div>
                    <div className="col-12">
                        <label htmlFor="inputPassword" classPassword="form-label">Password</label>
                        <input type="text" className="form-control form-control-sm" id="inputName" placeholder="Enter Your Password" />
                    </div>
                    <div className="col-12">
                        <label htmlFor="inputAddress" className="form-label">Address</label>
                        <input type="text" className="form-control form-control-sm" id="inputAddress" placeholder="1234 Main St, Apartment, studio, or floor" />
                    </div>
                    <div className="col-8 col-md-4">
                        <label htmlFor="inputCity" className="form-label">City</label>
                        <input type="text" className="form-control form-control-sm" id="inputCity" placeholder="Enter Your City" />
                    </div>
                    <div className="col-4 col-md-4">
                        <label htmlFor="inputState" className="form-label">State</label>
                        <select id="inputState" className="form-control form-control-sm">
                            <option selected>India</option>
                            <option>Others..</option>
                        </select>
                    </div>
                    <div className="col-12 col-md-4 align-self-end">
                        <div className="form-check">
                            <input type="checkbox" id="gridCheck" className="form-check-input" />
                            <label htmlFor="gridCheck" className="form-check-label">Check me out</label>
                        </div>
                    </div>
                    <div className="col-12 col-md-8 d-flex align-items-end">
                        <button type="submit" className="btn btn-primary btn-sm w-100">Sign in</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Form
