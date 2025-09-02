import { useState } from "react";
import { TextField, Button, Typography, Container } from "@mui/material";

const AuthForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password }),
      });
      const data = await response.json();

      //handle verification from nodemailer
      if (
        data.token &&
        window.confirm(
          data.message || "Account created! Click OK to verify."
        ) &&
        !isLogin
      ) {
        window.open(
          `http://localhost:5000/api/auth/verify?token=${data.token}`,
          "_blank"
        );
        setIsLogin(true);
      } else {
        alert(data.message || (isLogin ? "Login failed" : "Signup failed"));
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  };
  const switchMode = () => {
    setIsLogin((prevMode) => !prevMode);
  };

  return (
    <Container maxWidth="xs">
      <Typography variant="h5">{isLogin ? "Login" : "Sign Up"}</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" variant="contained" color="primary" fullWidth>
          {isLogin ? "Login" : "Sign Up"}
        </Button>
        <Button onClick={switchMode} variant="text" fullWidth>
          Switch to {isLogin ? "Sign Up" : "Login"}
        </Button>
      </form>
    </Container>
  );
};

export default AuthForm;
