export default function Sidebar()
{
    return(<>
    <div id="sidebar">
        <ul>
          <li>
            <h2>SearCh Here:</h2>
            <div id="search">
              <form method="get" action="#">
                <div>
                  <input
                    type="text"
                    name="s"
                    id="search-text"
                    defaultValue=""
                  />
                  <input type="submit" id="search-submit" defaultValue="" />
                </div>
              </form>
            </div>
            <div style={{ clear: "both" }}>&nbsp;</div>
          </li>
          <li>
           
          </li>
          <li>
            <h2>Categories</h2>
            <ul>
              <li>
                <a href="#">Aliquam libero</a>
              </li>
              <li>
                <a href="#">Urnanet non molestie semper</a>
              </li>
              <li>
                <a href="#">Proin gravida orci porttitor</a>
              </li>
            </ul>
          </li>
          <li>
            <h2>Archives</h2>
            <ul>
              <li>
                <a href="#">Aliquam libero</a>
              </li>
              <li>
                <a href="#">Consectetuer adipiscing elit</a>
              </li>
              
              
              <li>
                <a href="#">Proin gravida orci porttitor</a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </>)
}