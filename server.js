import express from 'express'

const app = express()
const PORT = 3000

app.use(express.static('public'))



app.get('/api/about', (req, res) => {
    res.json({
        name: '小明',
        city: '台中'
    });
});

app.listen(PORT, (err) => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
