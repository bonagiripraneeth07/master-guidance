import React from 'react'

const PrimaryButton = ({text,colorToPaint,functionToPerform,children}) => {
  return (
    <button style={{minWidth:"6rem",minHeight:"2rem",backgroundColor:`${colorToPaint?colorToPaint:"#4080db"}`,color:"white",outline:"none",border:"none",borderRadius:"7px",padding:"5px",cursor:"pointer"}} onClick={functionToPerform}>
    {text}
    </button>
  )
}

export default PrimaryButton