import { Outlet, Link } from "react-router-dom";
import { AppBar, Toolbar, Button } from "@mui/material";

export default function Layout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/hash">
            Hash
          </Button>
          <Button color="inherit" component={Link} to="/block">
            Block
          </Button>
          <Button color="inherit" component={Link} to="/blockchain">
            Chain
          </Button>
        </Toolbar>
      </AppBar>

      <Outlet />
    </>
  );
}
