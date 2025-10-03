import express from 'express'
import { dirname } from 'path';
import { fileURLToPath } from 'node:url';
import bodyParser from 'body-parser';

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename);
const app = express()
const port = 3000

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname+'/index.html')
})

app.post('/submit', (req, res) => {
    const atleta = {
        nome: req.body['nome'],
        notas:{
            notaDuracao: Number.parseFloat(req.body['notaDuracao']),
            notaOriginalidade: Number.parseFloat(req.body['notaOriginalidade']),
            notaPostura: Number.parseFloat(req.body['notaPostura']),
            notaDificuldade: Number.parseFloat(req.body['notaDificuldade']),
            notaSincronismo: Number.parseFloat(req.body['notaSincronismo'])
        }
    }
    
    let notasFormatted = Object.values(atleta.notas).toSorted((a, b) => a - b).slice(1, -1);
    let media = (notasFormatted.reduce((acc, n) => acc + n, 0) / notasFormatted.length).toFixed(2);

    let relatorio
    if (media < 7) {
        relatorio = "Reprovado"
    }else if (media < 10) {
        relatorio = "Aprovado"
    } else {
        relatorio = "Aprovado com nota máxima atingida"
    }
    res.send(`${relatorio}: ${media}
        ${JSON.stringify(atleta)}`)
        
})

app.listen(port, () => {
    console.log(`listening to port ${port}`)
})