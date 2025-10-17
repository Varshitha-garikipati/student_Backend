const express=require('express');
const studentRoutes = require("./src/routes/studentRoutes"); 
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());

// Enable CORS for all routes
app.use(cors());

// Routes
app.use("/", studentRoutes);

// Health check or base route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
//const { connectDB } = require("./src/config/db");


//Express to MongoDB Connection
/*connectDB().then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(3000, () =>{
        console.log("Server running on port 3000");
    });
}).catch(err => {
    console.error("Failed to connect to MongoDB:",err);
});*/
//const port=3001;
// First - Hello World Program
/*app.get('/',(req,res)=>{
    res.send('Hello World! Varshitha Garikipati');
}
);

app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`);
}
);*/