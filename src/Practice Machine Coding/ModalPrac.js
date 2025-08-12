import React from "react";

const ModalPrac =()=>{

    return ( 

        <div className="container p-4 ">

            <div className=" d-flex align-items-center justify-content-center vh-100">

            <button className="btn btn-success" data-bs-target = '#mymodal' data-bs-toggle ='modal'>Click her to show Modal</button>

            </div> 


            <div className="modal fade" id="mymodal">
                <div className="modal-dialog"> 
                <div className="modal-content">
                    <div className="modal-header">
                        <h1>Welcome to my Modal</h1>
                        <button type="button" className="btn-close" data-bs-dismiss ='modal' aria-label="close" ></button>

                    </div>

                    <div className="modal-body">
                        <p>lorem ipsum</p>

                    </div>

                    <div className="modal-footer">
                        <h4>Modal End</h4>

                    </div>
                   </div> 



                </div>

            </div>





        </div>




    )
}

export default ModalPrac ;