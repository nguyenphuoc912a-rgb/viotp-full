const fs = require('fs');
const path = require('path');
const { pool } = require('../db');
const { query } = require('../db');
async function run(){
  try{
    const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'init.sql')).toString();
    await pool.query(sql);
    console.log('Migrations applied');
    const r = await query('SELECT * FROM users WHERE email=$1', ['demo@viotp.local']);
    if(r.rows.length === 0){
      await query("INSERT INTO users(email,password_hash,balance,created_at) VALUES($1,$2,$3,NOW())", ['demo@viotp.local', null, 100]);
      console.log('Inserted demo user demo@viotp.local with $100 balance');
    }
    const nums = [
      ['Vietnam','+84','VN','SMS',0.2,true],
      ['United States','+1','US','SMS',0.5,true],
      ['United Kingdom','+44','GB','Voice',0.65,true],
      ['India','+91','IN','SMS',0.15,true]
    ];
    for(const n of nums){
      const r2 = await query('SELECT * FROM numbers WHERE prefix=$1', [n[1]]);
      if(r2.rows.length === 0){
        await query('INSERT INTO numbers(country,prefix,code,type,price,available) VALUES($1,$2,$3,$4,$5,$6)', n);
      }
    }
    console.log('Seed numbers ensured');
    process.exit(0);
  }catch(e){ console.error(e); process.exit(1); }
}
run();
