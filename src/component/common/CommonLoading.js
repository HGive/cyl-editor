import { Backdrop, CircularProgress } from "@mui/material";
import { useAppSelector } from "@/redux/hooks";

const CommonLoading = () => {
  const open = useAppSelector((state) => state.layout.isLoading);

  return (
    <Backdrop open={open} sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.modal + 1 }}>
      <CircularProgress color="inherit" />
    </Backdrop>
  );
};

export default CommonLoading;