import { Button, TextField, Card, CardContent, Typography, Container, Box } from "@mui/material";

function App() {
  return (
    <Box sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black"}}>
    <Container maxWidth="sm" >
      <Card>
        <CardContent>
          <Typography variant="h3" gutterBottom>Material UI Form</Typography>
          <TextField label="Name" fullWidth margin="normal"/>
          <TextField label="Email" fullWidth margin="normal"/>
          <Button variant="contained" fullWidth sx={{ mt: 2 }}>Submit</Button>
        </CardContent>
      </Card>
    </Container>
    </Box>
  );
}

export default App;
