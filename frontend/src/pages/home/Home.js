import Topbar from "../../components/topbar/Topbar"; 
import Share from "../../components/share/Share";
import Feed from "../../components/feed/Feed";
import "./home.css";

export default function Home() {
  return (
    <>
      <Topbar /> 
      <div className="homeContainer">
         <div className="homeWrapper" style={{width:"100%", maxWidth:"600px", marginTop:"20px"}}>
            <Share />
            <Feed />
         </div>
      </div>
    </>
  )
}