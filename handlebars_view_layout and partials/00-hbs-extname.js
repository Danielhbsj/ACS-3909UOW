const express = require('express')
const expressHandlebars = require('express-handlebars')



const app = express()

// configure Handlebars view engine
app.engine('hbs', expressHandlebars({
  defaultLayout: '00-main',
  extname: '.hbs',
}))
app.set('view engine', 'hbs')

const port = process.env.PORT || 3000

//app.use(express.static(__dirname + '/public'))

app.get('/', (req, res) => res.render('00-home'))

app.listen(port, () => {
  console.log( `Express started on http://localhost:${port}` +
    '; press Ctrl-C to terminate.' )
})
