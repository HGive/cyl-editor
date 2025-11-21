import { IconButton, Tooltip } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleThemeMode } from "@/redux/slices/layoutSlice";
import { LightMode, Nightlight } from "@mui/icons-material";

const ThemeToggleButton = () => {
  const mode = useAppSelector((state) => state.layout.mode);
  const dispatch = useAppDispatch();

  return (
    <Tooltip title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}>
      <IconButton
        onClick={() => dispatch(toggleThemeMode())}
        sx={{
          color: "inherit",
          backgroundColor: mode === "light" ? "#f0f0f0" : "#5f5f5f",
          borderRadius: "50%",
          padding: "8px",
          transition: "background-color 0.3s ease",
          "&:hover": {
            backgroundColor: mode === "light" ? "#e0e0e0" : "#444",
          },
        }}
      >
        {mode === "light" ? <LightMode /> : <Nightlight />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggleButton;