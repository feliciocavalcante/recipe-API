const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000


app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello World!')
})

// CRUD de receitas
// Create, Read, Update, Delete

app.post('/recipes', (req, res) => {
    // Simular criação de receita
    res.status(201).send('Receita criada com sucesso!')
})

app.get('/recipes', (req, res) =>{
    // Simular leitura de receitas
    res.status(201).send('Receitas criada com sucesso!')
})


app.put('/recipes/:id',(req,res) =>{
    // Simular atualização de receitas
    res.status(200).send("Receita com id" + req.params.id + "atualizada com sucesso!")
})

app.delete('/recipes/:id',(req,res) =>{
    // Simular exclusao de receitas
    res.status(200).send("Receita com id" + req.params.id + "deletado com sucesso!")
})


app.get('/recipes/:id',(req,res) =>{
    // Simular buscar uma receitas
    res.status(200).send("Receita com id" + req.params.id + "encontrada com sucesso!")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
