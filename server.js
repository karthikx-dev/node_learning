const http = require('http');
const fs = require('fs');

const server =http.createServer((req, res) =>{

  res.setHeader('Content-Type', 'text/html');

    console.log (req.url);
    let path = './docs/';
    
    if(req.url  == '/home' || req.url == '/'){
      path += 'index.html';
    }
    else if(req.url == '/about'){
      path += 'about.html';
    }
    else if(req.url == '/join'){
      path += 'join.html';
    } 
    else{
      path += 'notfound.html';
      res.statusCode = 404;
    }

    fs.readFile(path, (err, data) => {
    if (err) {
      console.log(err.message);
      res.end();
    } 
    else {
      res.end(data);
    }
  });

});

server.listen(3000, 'localhost', () =>{
  console.log('server will be listening on port 3000');
}) ;