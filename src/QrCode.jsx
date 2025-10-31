import React, { useState } from 'react'

const QrCode = () => {
    const [img, setImg]= useState("");
    const [loading, setLoading]= useState(false);
    const [qrData, setQrData]=useState("www.google.com");
    const [qrSize, setSize] = useState("150");
    
    async function genarateQR() {
        setLoading(true);
        try{
            const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
            setImg(url);
        }
        catch(error){
            console.error("Error Genarate QR Eror",error)
        }
            finally{
                setLoading(false);  
            
        }
    }
    function Downloadqr(){
        fetch(img)
        .then((response)=>response.blob())
        .then((blob)=>{
            const link = document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download="qrCode.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
                });
    }
    
  return (
    <div className='app-Container'>
        <h2>QR CODE GENARETOR</h2>
        {img && <img src={img} className='qr_image'/>}
        { loading && <p>Please Wait...</p>}

        <div>
            <label htmlFor='dataInput' className='Input_lable'>Data For Qr Code</label>
            <input type='text' value={qrData} id='data_input' placeholder='Enter Data For QR Code'onChange={(e)=> setQrData(e.target.value)}></input>
        
            <label htmlFor='SizeInput' className='Input_lable'>Imgae Size (Ex : 150 :)</label>
            <input type='text' value={qrSize} id='data_input' placeholder='Enter Image Size' onChange={(e)=> setSize(e.target.value)}></input>
             
                <button className='genarate_button' disabled={loading} onClick={genarateQR}>Genarate The Qr</button>
                <button className='download_button' onClick={Downloadqr} >Download The Qr</button>
             


        </div>
        <p className='footer'>Disigned By Selvakumar</p>
    </div>
  )
}

export default QrCode
