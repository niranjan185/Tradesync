import Hero from "./Hero.jsx";
import CreateTicket from "./CreateTicket.jsx";
function SupportPage(){
    return(
        <>
        <div className="container">
            <div className="row">
                <h3 className="fs-2 text center mt-5 mb-5">
                    To create a ticket,select a relevant topic
                </h3>
            </div>
        </div>
        <Hero/>
        <CreateTicket/>
        </>
    )
}
export default SupportPage;