import harshu from "../assets/images/harshu.jpeg";
function Hero(){
    return(
        <>
        <section className="hero" id="home">
            <div className="hero-text">
                
                    <h3>Hello , I'm</h3>
                    <h1>Harshita Negi</h1>
                    <h2>Iot Student & Aspiring Data Analyst</h2>
                    <p>Passionate about Front-end Development, Data Analytics, with a strong interest in Game Development </p>
                    <button>View Projects</button>

                </div>
                <div className="harshu-image">
                    <div className="image-box">
                      <img src={harshu} alt="Harshita"/>

                </div>
                </div>
        </section>
        </>
    )
}
export default Hero