// fs - file system module

const fs = require('fs');

// mkdir foldet creation

// if(!fs.existsSync('./docs'))
//   {
//       fs.mkdir('./docs',(err) => {
//       if (err) {
//         console.log(err.message);
//       }
//       else
//         console.log('folder created');
//       });
//       console.log('here here');
//   }

// fs.writeFile('./docs/file.txt', 'Hi this is karthi', (err) => {
//   if(err){
//     console.log (err.message);
//   } else{
//     console.log('file created');
//   }
// })

//  fs.writeFile('./docs/file2.txt', 'this is file 2', (err) => {
//   if(err){
//     console.log (err.message);
//   } else{
//     console.log('file created');
//   }
// })


// if(fs.existsSync('./docs/file.txt')) {

//     fs.readFile('./docs/file.txt',(err, data) => {
//     if(err){
//       console.log(err.message);
//     }else{
//       console.log(data.toString());
//     }
//   })
// }

if(fs.existsSync('./docs/file.txt'))
  {
    fs.unlink('./docs/file.txt',(err) => {
      if(err){
        console.log(err.message);
      }else{
        console.log('file deleted');
      } 

  })
  }

  if(fs.existsSync('./docs')){
     fs.rmdir('./docs',(err) => {
    if(err){
      console.log(err.message);
    }else{
      console.log('folder deleted');
    }
  })
  }
  