import React, { useState } from 'react'

const UploadBox = ({onFileSelect}) => {

    const [fileName,setFileName]=useState('');


    function handleClick(e){
        const currFile=e.target.files[0];
        if(currFile){
        onFileSelect(currFile);
        setFileName(currFile.name)
        }
        
        
    }
  return (
    <div className='upload-container'>
        <label className='upload' htmlFor='resume'>Upload Resume</label>
        <input type='file' className='hidden-input' id='resume' onChange={handleClick} accept='.pdf'/>
        {fileName && <p className='file-name'>Selected: {fileName}</p>}
    </div>
  )
}

export default UploadBox
