import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import muiTheme from "./theme/muiTheme";
import AuthForm from "./components/AuthForm";

const App = () => (
  <ThemeProvider theme={muiTheme}>
    <Router>
      <Switch>
        <Route path="/" exact component={AuthForm} />
      </Switch>
    </Router>
  </ThemeProvider>
);

export default App;
