import React, { useState } from "react";
import { Box, TextField, Alert } from "@mui/material";
import Button from "../Button";
import { login } from "../../api/session";

export interface LoginFormProps {
  onSuccess?: (session: any) => void;
  baseUrl?: string;
  redirectTo?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, baseUrl, redirectTo }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const session = await login(email, password, baseUrl);
      if (session) {
        onSuccess?.(session);
        if (redirectTo) {
          window.location.href = redirectTo;
        }
      } else {
        setError("Login failed for " + email);
      }
    } catch (err: any) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <Box component="form" onSubmit={submit} display="flex" flexDirection="column" gap={2}>
      {error && (
        <Alert severity="error">
          <span dangerouslySetInnerHTML={{ __html: error }} />
        </Alert>
      )}
      <TextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="username"
      />
      <TextField
        label="Password"
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" variant="contained" disabled={busy}>
        Sign in
      </Button>
    </Box>
  );
};

export default LoginForm;
