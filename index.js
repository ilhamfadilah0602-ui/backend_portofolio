const express = require('express');
const cors = require('cors');
const projectRoutes = require('./routes/projectRoutes');

const app = express();
const PORT = 3000;


app.use(cors()); 
app.use(express.json());


app.get('/', (req, res) => {
    res.json({
        message: "🚀 Backend Portofolio Ready!",
        status: "Active",
        author: "Siswa RPL"
    });
});


app.use('/api/projects', projectRoutes);


app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`✅ Server berjalan di http://localhost:${PORT}`);
    console.log(`📂 API Project: http://localhost:${PORT}/api/projects`);
    console.log(`=========================================`);
});