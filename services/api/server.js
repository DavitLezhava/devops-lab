import e from "express";
const PORT = process.env.PORT || 4000

const app = e();

app.use(e.json())

app.get('/api/status', (req, res) => {
    res.json({
        service: 'dev-ops-lab',
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    })
})

app.get('/healthz', (req, res) => {
    res.status(200).send("healthy")
})

app.listen(PORT, '0.0.0.0', () => {
    console.log(`API is running on port: ${PORT}`)
})