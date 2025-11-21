import React, { useCallback, useState, forwardRef, useImperativeHandle } from 'react';
import { useDropzone } from 'react-dropzone';
import {commonApiPOST} from "../api/commonApi";

const FileDrop = forwardRef((props, ref) => {
    const option = props.option;
    const [files, setFiles] = useState([]);

    const onDrop = useCallback((acceptedFiles) => {
        setFiles((prev) => [...prev, ...acceptedFiles]);
    }, []);

    // 파일 삭제
    const removeFile = (fileToRemove) => {
        setFiles((prev) => prev.filter((file) => file !== fileToRemove));
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        multiple: true,
        accept: {
            'image/*': [],
            'application/pdf': [],
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'application/msword': ['.doc'],
            'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
            'application/vnd.ms-powerpoint': ['.ppt']
        }
    });

    const handleUpload = async (upload_key) => {
        if (files.length === 0) {
            alert("업로드할 파일이 없습니다.");
            return;
        }

        const formData = new FormData();
        files.forEach((file) => {
            formData.append("files", file); // key를 동일하게 하되 여러 개 append
        });
        formData.append("upload_ty", option.upload_ty);
        formData.append("upload_key", upload_key);
        try {
            const res = await commonApiPOST("/common/uploadFile", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setFiles([]); // 업로드 성공 시 큐 초기화
            return true;
        } catch (err) {
            console.error(err);
            return false;
        }
    };

    useImperativeHandle(ref, () => ({
        handleUpload //부모 컴포넌트에서 사용할 함수
    }));

    return (
        <div>
            <div
                {...getRootProps()}
                style={{
                    border: '2px dashed #aaa',
                    padding: '30px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    backgroundColor: isDragActive ? '#eee' : '#fff'
                }}
            >
                <input {...getInputProps()} />
                {isDragActive ? <p>파일을 여기에 놓으세요...</p> : <p>파일을 드래그하거나 클릭해서 선택하세요</p>}
            </div>

            <ul style={{ marginTop: '20px' }}>
                {files.map((file, index) => (
                    <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{file.name} ({(file.size / 1024).toFixed(1)} KB)</span>
                        <button onClick={() => removeFile(file)} style={{ marginLeft: '10px' }}>
                            ❌ 삭제
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
});

export default FileDrop;
