const Color = require("colorjs.io/dist/color.legacy.cjs").default;
const fs = require('node:fs');

const white = new Color('#ffffff');
const black = new Color('#000000');


function colorname(line) {
    let m = line.match(/--(.*):/);
    return m[1];
}

function colorvalue(line) {
    let m = line.match(/:\s*(.*);/);
    return m[1];
}

function indentation(line) {
    let m = line.match(/^\s*/);
    return m[0];
}


function process_file(file) {
    let contents = []
    let res = []

    fs.readFileSync(file, 'utf8').split('\n').forEach((line) => {
        if (line.trim().startsWith('--')) {
            let m = line.match(/:\s*(.*);/);
            let colorstr = m[1];
            let c = new Color(colorstr);
            let wc = Math.abs(c.contrastAPCA(white));
            let bc = Math.abs(c.contrastAPCA(black));
            if (!line.match(/--on-/) && line.match(/-9:/) && !line.match(/display-p3/)
                && !line.match(/oklch/)
            ) {
                // console.log(line)
                // console.log(line, c.hsl.h);
                // console.log(typeof line, line)
                const val = [c.hsl.h, line.trim().slice(2, line.indexOf(':') - 4)]
                // console.log("VAL:", val, ":END")
                res.push(val)
                // console.log([c.hsl.h, line.trim().slice(2, line.indexOf(':') - 4)])
                // res.push([c.hsl.h, line.trim().slice(2, line.indexOf(':')-4)])
                // res.push([c.hsl.h, line.trim()])

            }
            contents.push(line);

            let i = indentation(line);
            let n = colorname(line);

            m = line.search(':')
            // console.log(`${i}--on-${n}: ${wc > bc ? 'white' : 'black'}; // ${wc} ${bc}`)
            // console.log(`${i}--on-${n}: ${wc > bc ? 'white' : 'black'};`)
            contents.push(`${i}--on-${n}: ${wc > bc ? 'white' : 'black'};`)
        } else {
            // console.log(line);
            contents.push(line);
        }
    })


    console.log(contents.join('\n'))
    // res.forEach(c => console.log("::", c))
    // console.log(JSON.stringify(res, null, 2))
    // console.log(res.toSorted())
    fs.writeFileSync(file, contents.join('\n'));
}


// process_file('_krible-indigo-1741be-light.scss')







function main() {

    let res = []

    fs.readdirSync('.').forEach((file) => {
        // console.log(file);
        if (!file.endsWith('.scss')) return;
        let contents = [];

        fs.readFileSync(file, 'utf8').split('\n').forEach((line) => {
            if (line.trim().startsWith('--')) {
                let m = line.match(/:\s*(.*);/);
                let colorstr = m[1];
                let c = new Color(colorstr);
                let wc = Math.abs(c.contrastAPCA(white));
                let bc = Math.abs(c.contrastAPCA(black));
                if (!line.match(/--on-/) && line.match(/-9:/) && !line.match(/display-p3/)
                    && !line.match(/oklch/)
                ) {
                    // console.log(line)
                    // console.log(line, c.hsl.h);
                    // console.log(typeof line, line)
                    const val = [c.hsl.h, line.trim().slice(2, line.indexOf(':') - 4)]
                    // console.log("VAL:", val, ":END")
                    res.push(val)
                    // console.log([c.hsl.h, line.trim().slice(2, line.indexOf(':') - 4)])
                    // res.push([c.hsl.h, line.trim().slice(2, line.indexOf(':')-4)])
                    // res.push([c.hsl.h, line.trim()])

                }
                contents.push(line);

                let i = indentation(line);
                let n = colorname(line);

                m = line.search(':')
                // console.log(`${i}--on-${n}: ${wc > bc ? 'white' : 'black'}; // ${wc} ${bc}`)
                // console.log(`${i}--on-${n}: ${wc > bc ? 'white' : 'black'};`)
                contents.push(`${i}--on-${n}: ${wc > bc ? 'white' : 'black'};`)
            } else {
                // console.log(line);
                contents.push(line);
            }
        })
        // res.forEach(c => console.log("::", c))
        // console.log(JSON.stringify(res, null, 2))
        // console.log(res.toSorted())
        // fs.writeFileSync(file, contents.join('\n'));
    })

    res = res.filter(c => c)
    res.sort((a, b) => a[0] - b[0])
    const seen = []
    res.forEach(c => {
        if (seen.includes(c[1])) return
        seen.push(c[1])
        console.log(c[1])
    })
}