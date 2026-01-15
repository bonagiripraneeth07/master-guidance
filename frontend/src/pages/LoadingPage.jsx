

import "./LoadingPage.css"

const LoadingPage = () => {
 


  return (
    <div className="loading-page" style={{height:"100%",width:"100%"}}>
      <div className="spinner"></div>
      <p className="loading-text">Loading...</p>
    </div>
  );
};



export default LoadingPage;