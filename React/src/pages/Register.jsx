import React from "react";

const Register = () => {
    return (
        <div className="container py-5">
            <div className="row- g-5 align-items-center-start mb-5">
                <div className="col-lg-7">
                    <h2 className="fw-bold text-dark mb-3">
                        Manage Project With Ease-{" "}
                        <span className="text-success">ProManage</span></h2>
                        <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero beatae doloremque cumque maiores provident laudantium praesentium repudiandae voluptates omnis quis!</p>

                        <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero beatae doloremque cumque maiores provident laudantium praesentium repudiandae voluptates omnis quis!</p>

                        <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero beatae doloremque cumque maiores provident laudantium praesentium repudiandae voluptates omnis quis!</p>

                        <p className="text-muted fs-5 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero beatae doloremque cumque maiores provident laudantium praesentium repudiandae voluptates omnis quis!</p>
                        <div className="d-flex gap-3 mt-5">
                            <button className="btn btn-outline-success px-4 py-2">
                                Learn More

                            </button>

                            <button className="btn btn-success px-4 py-2">
                                Start Now

                            </button>

                        </div>

                </div>

                <div className="container-fluid col-lg-5">
                    <div className="p-4 border rounded shadow-sm bg-white">
                        <h4 className="text-center fw-bold mb-4">Register Now</h4>
                        <form>

                            <div className="mb-4">
                                <label className="form-label fw-semibold">Full Name</label>
                                <input type="text" className="form-control form-control-lg" />
                            </div>
                             <div className="mb-4">
                                <label className="form-label fw-semibold">Email</label>
                                <input type="email" className="form-control form-control-lg" />
                            </div>

                             <div className="mb-4">
                                <label className="form-label fw-semibold">Phone</label>
                                <input type="numer" className="form-control form-control-lg" />
                            </div>

                             <div className="mb-4">
                                <label className="form-label fw-semibold">Select Plan</label>
                                <select name="" id="" className="form-select form-select-lg">
                                    <option>Free Plan</option>
                                    <option>Pro Plan</option>
                                    <option>Enter Plan</option>
                                </select>
                            </div>
                            <button className="btn btn-success w-100 py-2 fs-5">
                                Register Now
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="text-center mb-4">
                <h3>Unlock Your Project Power</h3>
                <p className="text-muted fs-6 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, nobis.</p>

            </div>
             <div className="row g-4">
        <div className="col-md-3">
            <div className="card h-100 shadow-sm p-2">
                <img src="https://plus.unsplash.com/premium_photo-1661367947678-e61a5a019eed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNtYXJ0JTIwcGxhbm5pbmd8ZW58MHx8MHx8fDA%3D" alt="" className="card-img-top" />
                <div className="card-body">
                    <h6 className="fw-bold mb-1">Smart Planning</h6>
                    <p>Lorem ipsum dolor sit amet.</p>

                </div>

            </div>

        </div>


        <div className="col-md-3">
            <div className="card h-100 shadow-sm p-2">
                <img src="https://images.unsplash.com/photo-1676276383603-adaf8967f71f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y3JlYXRpdmUlMjBib2FyZHN8ZW58MHx8MHx8fDA%3D" alt="" className="card-img-top" />
                <div className="card-body">
                    <h6 className="fw-bold mb-1">Creative  Boreads</h6>
                    <p>Lorem ipsum dolor sit amet.</p>

                </div>

            </div>

        </div>

          <div className="col-md-3">
            <div className="card h-100 shadow-sm p-2">
                <img src="https://images.unsplash.com/photo-1623303609291-a6b922d4d641?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNyZWF0aXZlJTIwYm9hcmRzfGVufDB8fDB8fHww" alt="" className="card-img-top" />
                <div className="card-body">
                    <h6 className="fw-bold mb-1">Collaboration</h6>
                    <p>Lorem ipsum dolor sit amet.</p>

                </div>

            </div>

        </div>

         <div className="col-md-3">
            <div className="card h-100 shadow-sm p-2">
                <img src="https://plus.unsplash.com/premium_photo-1726666269043-fb16e54646d0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWklMjBzdXBwb3J0fGVufDB8fDB8fHww" alt="" className="card-img-top" />
                <div className="card-body">
                    <h6 className="fw-bold mb-1">AI Support</h6>
                    <p>Lorem ipsum dolor sit amet.</p>

                </div>

            </div>

        </div>



      </div>
        </div>
    );
};
export default Register;