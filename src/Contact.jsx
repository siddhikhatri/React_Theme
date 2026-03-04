import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
 
export default function Contact()
{
    return(
        <>
        <Navbar/>
          <div id="wrapper">
            {/* end #header */}
            <div id="page-bgtop" />
            <div id="page">
              <div>
                <img src="images/bake.jpg" width={920} height={500} alt="" />
              </div>
              <div id="content">
                <div className="post">
                  <h2 className="title">
                    <a href="#">Welcome &nbsp; to &nbsp; Contact </a>
                  </h2>
                  
                  <div style={{ clear: "both" }}>&nbsp;</div>
                  <div className="entry">
                    <p>
                      This is <strong>StampALike </strong>, a free, fully
                      standards-compliant CSS template designed by{" "}
                      <a href="http://templated.co" rel="nofollow">
                        TEMPLATED
                      </a>
                      . The photo used in this template is from{" "}
                      <a href="http://fotogrph.com/">Fotogrph</a>. This free template is
                      released under the{" "}
                      <a href="http://creativecommons.org/licenses/by/3/">
                        Creative Commons Attribution
                      </a>{" "}
                      license, so you’re pretty much free to do whatever you want with
                      it (even use it commercially) provided you give us credit for it.
                      Have fun :)
                    </p>
                    <p>
                      Sed lacus. Donec lectus. Nullam pretium nibh ut turpis. Nam
                      bibendum. In nulla tortor, elementum ipsum. Proin imperdiet est.
                      Phasellus dapibus semper urna. Pellentesque ornare, orci in felis.
                      Donec ut ante. In id eros. Suspendisse lacus turpis, cursus
                      egestas at sem.
                    </p>
                    
                  </div>
                </div>
                <div className="post">
                  <h2 className="title">
                    <a href="#">Lorem ipsum sed aliquam</a>
                  </h2>
                  
                  <div style={{ clear: "both" }}>&nbsp;</div>
                  <div className="entry">
                    <p>
                      Sed lacus. Donec lectus. Nullam pretium nibh ut turpis. Nam
                      bibendum. In nulla tortor, elementum vel, tempor at, varius non,
                      purus. Mauris vitae nisl nec metus placerat consectetuer. Donec
                      ipsum. Proin imperdiet est. Phasellus{" "}
                      <a href="#">dapibus semper urna</a>. Pellentesque ornare, orci in
                      consectetuer hendrerit, urna elit eleifend nunc, ut consectetuer
                      nisl felis ac diam. Etiam non felis. Donec ut ante. In id eros.
                      Suspendisse lacus turpis, cursus egestas at sem. Mauris quam enim,
                      molestie in, rhoncus ut, lobortis a, est. Suspendisse lacus
                      turpis, cursus egestas at sem. Sed lacus. Donec lectus.{" "}
                    </p>
                    
                  </div>
                </div>
                <div style={{ clear: "both" }}>&nbsp;</div>
              </div>
              {/* end #content */}
              <Sidebar/>
              {/* end #sidebar */}
              <div style={{ clear: "both" }}>&nbsp;</div>
            </div>
            <div id="page-bgbtm" />
            {/* end #page */}
          </div>
          <Footer/>
          {/* end #footer */}
        </>
    )
}