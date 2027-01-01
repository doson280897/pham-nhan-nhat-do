// So sánh đứng yên với né đòn ở cùng một sức mạnh. Chạy: node dung-yen.js <file bản lưu do choi.js ghi> <số map 0-7>
const fs = require('fs'), path = require('path'), [, , snap, map = '0'] = process.argv, src = fs.readFileSync(path.join(__dirname, 'choi.js'), 'utf8');
for (const [ten, yen] of [['đứng yên', 1], ['né đòn', 0]]) {
  const m = { exports: {} }, s = src.replace('require.main===module', 'false').replace('[mx,my]=bot(B)', yen ? '[mx,my]=[0,0]' : '[mx,my]=bot(B)'), z = [];
  new Function('module', 'require', '__dirname', 'process', s)(m, require, __dirname, { argv: ['', '', '7', '2', '1'], env: process.env });
  for (let i = 0; i < (+process.env.LAN || 3); i++) z.push(m.exports.run(m.exports.L.clean(JSON.parse(fs.readFileSync(snap))), +map, 0, 900).z);
  console.log(ten, 'tới đợt', z.join(', '));
}
