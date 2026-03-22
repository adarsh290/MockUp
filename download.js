const fs = require('fs');
const https = require('https');

const url = "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2ViYWEwY2ExMGI3ZTRiYzhiNjM2ZjVlOWEzYWJkZWRkEgsSBxCXlsnB0xEYAZIBIwoKcHJvamVjdF9pZBIVQhMzMDAxNDIzNjU3MTkxNzA0NTQz&filename=&opi=96797242";

https.get(url, (res) => {
    const file = fs.createWriteStream('timeline.html');
    res.pipe(file);
    file.on('finish', () => {
        file.close();
        console.log('Download complete');
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
