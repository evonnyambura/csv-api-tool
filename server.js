const express = require('express');
const multer = require('multer');
const app = express();


const upload = multer({ storage: multer.memoryStorage() }); 

let savedData = []; 


app.post('/upload', upload.single('csvfile'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');

    const rawText = req.file.buffer.toString('utf8');
    
    const rows = rawText.split('\n').map(r => r.trim()).filter(Boolean);
    
    const titles = rows[0].split(',');

    savedData = rows.slice(1).map(row => {
        const values = row.split(',');
        let dataObject = {};
        titles.forEach((title, index) => {
            dataObject[title.trim()] = values[index]?.trim() || null;
        });
        return dataObject;
    });

   res.send('Success! Your data is live at: https://csv-api-tool.onrender.com/api/data');

});

app.get('/api/data', (req, res) => {
    res.json(savedData);
});

app.get('/', (req, res) => {
    res.redirect('/api/data');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

