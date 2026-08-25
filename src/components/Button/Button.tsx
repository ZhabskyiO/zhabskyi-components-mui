import React from "react";
import MuiButton from "@mui/material/Button";
import type { ButtonProps as MuiButtonProps } from "@mui/material";

export interface ButtonProps extends Omit<MuiButtonProps, "color"> {
  /** Visual tone of the button. Replaces the old `color` prop. */
  tone?: "primary" | "secondary" | "danger";
  /** Text rendered inside the button */
  label: string;
  /** Renders a compact button. */
  small?: boolean;
}

const toneMap: any = {
  primary: "primary",
  secondary: "secondary",
  danger: "error"
};

const Button: React.FC<ButtonProps> = ({ children, tone = "primary", label, small, ...props }) => {
  return (
    <MuiButton
      {...props}
      color={toneMap[tone]}
      size={small ? "small" : props.size}
      sx={{
        borderRadius: "6px"
      }}
    >
      {label}
      {children}
    </MuiButton>
  );
};

export default Button;
