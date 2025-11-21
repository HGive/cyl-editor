// components/common/EditorLoading.tsx
import { Backdrop, Box } from "@mui/material";
import { useAppSelector } from "@/redux/hooks";

const EditorLoading = () => {
  const open = useAppSelector((state) => state.layout.isLoading);

  return (
    <Backdrop
      open={open}
      invisible // ✅ 배경 투명 처리
      sx={{
        position: "absolute", // ✅ 특정 컴포넌트 내부에서만
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: (theme) => theme.zIndex.drawer + 2, // ✅ 필요 시 조절
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none", // ✅ 클릭 방해 X (원하면 제거 가능)
      }}
    >
      <Box
        sx={{
          width: 60,
          height: 60,
          border: "5px solid #ccc",
          borderTopColor: "primary.main",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
      {/* 커스텀 회전 애니메이션 */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </Backdrop>
  );
};

export default EditorLoading;