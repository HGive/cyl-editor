// components/modals/TemplatePreviewModal.tsx
import { Dialog, DialogContent, DialogTitle, DialogActions, Button, Typography } from "@mui/material";
import PDFViewer from "../common/PDFViewer";

const TemplatePreviewModal = ({
    openPreviewModal,
    onClose,
    selectedTemplate,
    focusButtonRef,
    setOpenPreviewModal,
    handleSelect,
}) => {
    return (
        <Dialog open={openPreviewModal} onClose={onClose} fullWidth maxWidth="md">
            {/* <DialogTitle>{selectedTemplate?.template_name} 미리보기</DialogTitle> */}
            <DialogContent>
                {selectedTemplate?.template_class_name ? (
                    <PDFViewer pdfUrl={`/templates/template_${selectedTemplate.template_class_name}.pdf`} />
                ) : (
                    <Typography variant="body1">No Template Available...</Typography>
                )}
            </DialogContent>
            <DialogActions>
                <Button
                    ref={focusButtonRef}
                    onClick={() => setOpenPreviewModal(false)} color="primary"
                >
                    취소
                </Button>
                <Button onClick={() => handleSelect(selectedTemplate)} color="primary">
                    선택하기
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default TemplatePreviewModal;
