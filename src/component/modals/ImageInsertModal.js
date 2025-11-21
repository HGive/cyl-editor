import { useState, useRef } from "react";
import { Modal, Box, TextField, Button, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ImageInsertModal = ({ open, onClose, editor }) => {
    const [imageUrl, setImageUrl] = useState("");
    const fileInputRef = useRef(null);

    // ✅ URL로 이미지 추가
    const handleInsertImage = () => {
        if (!editor || !imageUrl.trim()) return;
        // editor.chain().focus().setImage({
        //     src: imageUrl,
        //     style: "max-width: 800px; max-height: 600px;" // 최대 크기 제한
        // }).run();
        editor.chain().focus().insertContent({
            type: 'imageResizeWrapper',
            content: [
              {
                type: 'imageResize',
                attrs: {
                  src: imageUrl,
                  alt: 'your image description',
                  style: 'max-width: 800px; max-height: 600px;'
                }
              }
            ]
          }).run();
        setImageUrl("");
        onClose();
    };

    // ✅ 파일 선택 시 base64로 변환 후 추가
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            // editor.chain().focus().setImage({
            //     src: e.target.result,
            //     style: "max-width: 800px; max-height: 600px;" // 최대 크기 제한
            // }).run();
            editor.chain().focus().insertContent({
                type: 'imageResizeWrapper',
                content: [
                  {
                    type: 'imageResize',
                    attrs: {
                      src: e.target.result,
                      alt: 'your image description',
                      style: 'max-width: 800px; max-height: 600px;'
                    }
                  }
                ]
              }).run();
            setImageUrl(""); // ✅ URL 입력 초기화
            onClose(); // ✅ 여기서 모달을 닫도록 수정
        };
        reader.readAsDataURL(file);
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Box sx={{
                p: 4,
                bgcolor: "background.paper",
                borderRadius: 2,
                boxShadow: 24,
                maxWidth: 400,
                mx: "auto",
                mt: 10,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                position: "relative"
            }}>
                {/* ✅ 우측 상단 X 버튼 */}
                <IconButton
                    onClick={onClose}
                    sx={{ position: "absolute", top: 8, right: 8 }}
                >
                    <CloseIcon />
                </IconButton>
                
                <Typography variant="h6" gutterBottom>
                    이미지 추가
                </Typography>
                <TextField
                    fullWidth
                    label="이미지 URL 입력"
                    variant="outlined"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    margin="normal"
                />
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={handleInsertImage}
                >
                    URL로 추가
                </Button>
                <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                />
                <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => fileInputRef.current.click()}
                >
                    파일 선택
                </Button>
            </Box>
        </Modal>
    );
};

export default ImageInsertModal;
