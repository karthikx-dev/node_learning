const fs = require('fs');

const readStream = fs.createReadStream('./docs/hugeFile.txt', {encoding: 'utf8'});
const writeStream = fs.createWriteStream('./docs/hugeFile2.txt');


// readStream.on('data',(buffer) => {
//   // console.log('\nnew buffer\n')
//   // console.log(buffer);
//  writeStream.write('\nnew buffer\n')
//   writeStream.write(buffer)
// })

readStream.pipe(writeStream);