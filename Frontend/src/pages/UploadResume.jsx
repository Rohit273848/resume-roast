import React, { useState } from 'react'
import UploadBox from '../components/UploadBox'
import FilePreview from '../components/FilePreview'
import UploadButton from '../components/UploadButton'

const UploadResume = () => {
    const [file,setFile]=useState(null);
  return (
    <div>
        <h1>Upload Your Resume</h1>
        <div>
        <UploadBox onFileSelect={setFile}/>
       
        </div>
        <FilePreview />
        <UploadButton />
    </div>
  )
}

export default UploadResume
