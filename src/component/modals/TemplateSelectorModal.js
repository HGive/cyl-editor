// components/modals/TemplateSelectorModal.tsx
import { Box, Button, Card, CardActions, CardContent, Chip, Dialog, DialogContent, DialogTitle, Divider, Typography, Tooltip } from "@mui/material";
import useScroll from "@/hooks/useScroll";

const TemplateSelectorModal = ({
    open,
    templates,
    onClose,
    onPreview,
    onSelect,
    focusRef,
}) => {

    const { ref, cursor } = useScroll("h");

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
            <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>템플릿 선택</DialogTitle>
            <DialogContent>
                <Box
                    ref={ref}
                    sx={{
                        display: "flex",
                        overflowX: "auto",
                        gap: 2,
                        py: 2,
                        px: 1,
                        userSelect: "none",
                        cursor,
                    }}
                >
                    {templates.map((template, index) => (
                        <Card
                            key={template.template_name}
                            sx={{
                                width: 300,
                                height: 450,
                                flex: "0 0 auto",
                                position: "relative",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                border: template.is_ai_recommended ? "2px solid #4A69BD" : "1px solid #e0e0e0",
                            }}
                        >
                            {template.is_ai_recommended && (
                                <Chip
                                    label="AI 추천"
                                    color="primary"
                                    size="small"
                                    sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}
                                />
                            )}

                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography
                                    gutterBottom
                                    variant="h5"
                                    onClick={() => onPreview(template)}
                                    sx={{ cursor: "pointer" }}
                                >
                                    {template.template_name}
                                </Typography>
                                <Divider />
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        height: "85%",
                                    }}
                                >
                                    <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 2 }}>
                                        {template.template_keywords?.map((keyword) => (
                                            <Box
                                                key={keyword}
                                                component="img"
                                                src={`src/assets/images/templateImages/${keyword}.png`}
                                                alt={keyword}
                                                sx={{ width: 50, height: 50, borderRadius: 1 }}
                                            />
                                        ))}
                                    </Box>

                                    <Tooltip
                                        title={
                                            <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                                                {template.template_desc}
                                            </Typography>
                                        }
                                        arrow
                                        slotProps={{
                                            tooltip: {
                                                sx: {
                                                    top:70,
                                                    bgcolor: "#272727fb",
                                                    color: "#fff",
                                                    opacity: 1,
                                                },
                                            },
                                        }}
                                        placement="top"
                                    >
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                mt: 2,
                                                color: "text.secondary",
                                                display: "-webkit-box",
                                                WebkitLineClamp: 3,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                height: 60,
                                                cursor: "default",
                                                "&:hover": {
                                                    textDecoration: "underline",
                                                    opacity: 0.8,
                                                },
                                            }}
                                        >
                                            {template.template_desc}
                                        </Typography>
                                    </Tooltip>
                                </Box>
                            </CardContent>

                            <Divider />
                            <CardActions sx={{ display: "flex", justifyContent: "right", padding: "10px" }}>
                                <Button size="small" onClick={() => onPreview(template)} ref={index === 0 ? focusRef : null}>
                                    미리보기
                                </Button>
                                <Button size="small" onClick={() => onSelect(template)}>
                                    선택
                                </Button>
                            </CardActions>
                        </Card>
                    ))}
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default TemplateSelectorModal;
