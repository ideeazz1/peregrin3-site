require('./tierra/render.cjs')(process.argv.slice(2)).catch(e=>{console.error(e);process.exitCode=1});
