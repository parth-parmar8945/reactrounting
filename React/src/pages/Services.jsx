import React from "react";

const Services = () => {
    return (
        <div>
            <section className="py-5 text-center text-white position-relative" style={{backgroundImage:"url('https://images.unsplash.com/photo-1513569771920-c9e1d31714af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                backgroundPosition: "center",
                backgroundSize: "cover",
                height: "350px",
                filter: "brightness(80%)",
            }}>
                <h1 className="fw-bold display-6 mt-5">OUR SEVICES</h1>
            </section>
            <div className="container position-relative " style={{marginTop: "-120px"}}>
                <div className="row justify-content-center">
                
                <div className="col-md-3 col-sm-6 mb-4">
                       <div className="card border-0 shadow-lg p-3 text-center rounded-4">
                        <i class="bi bi-bicycle fs-1 text-success"></i>
                        <h5 className="fw-bold mt-3">WorkOuts</h5>
                        <p className="text-muted" style={{fontSize: "14px"}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum, repellat!</p>
                        <a href="" className="fw-bold text-success">MORE</a>
                    </div>
                 </div>


                 <div className="col-md-3 col-sm-6 mb-4">
                       <div className="card border-0 shadow-lg p-3 text-center rounded-4">
                        <i class="bi bi-people-fill fs-1 text-success"></i>
                        <h5 className="fw-bold mt-3">Community</h5>
                        <p className="text-muted" style={{fontSize: "14px"}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum, repellat!</p>
                        <a href="" className="fw-bold text-success">MORE</a>
                    </div>
                 </div>


                    <div className="col-md-3 col-sm-6 mb-4">
                       <div className="card border-0 shadow-lg p-3 text-center rounded-4">
                        <i class="bi bi-award-fill fs-1 text-success"></i>
                        <h5 className="fw-bold mt-3">Membership</h5>
                        <p className="text-muted" style={{fontSize: "14px"}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum, repellat!</p>
                        <a href="" className="fw-bold text-success">MORE</a>
                    </div>
                 </div>


                  <div className="col-md-3 col-sm-6 mb-4">
                       <div className="card border-0 shadow-lg p-3 text-center rounded-4">
                        <i class="bi bi-calendar fs-1 text-success"></i>
                        <h5 className="fw-bold mt-3">Events</h5>
                        <p className="text-muted" style={{fontSize: "14px"}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum, repellat!</p>
                        <a href="" className="fw-bold text-success">MORE</a>
                    </div>
                 </div>
                </div>
            </div>
        </div>
    )
}
export default Services;