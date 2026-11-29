const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const config = require('../vercel.json');
const services = Object.fromEntries(Object.entries(config.services).map(([name, info]) => [name, require(path.resolve(__dirname, '..', info.root, info.entrypoint))]));
const root = services.app;
const serviceName = folder => Object.keys(config.services).find(name => config.services[name].root === folder);
const all = Array.from({length:15}, (_,i)=>String(i+1).padStart(2,'0'));
const full = ['05','06','07','08','09','10','13','14','15'];
async function listen(app, fn) {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve,reject)=> { server.once('listening',resolve); server.once('error',reject); });
  try { await fn(`http://127.0.0.1:${server.address().port}`); }
  finally { await new Promise(resolve=>server.close(resolve)); }
}
async function call(base, url, method='GET', body, status=200, headers={}) {
  const res = await fetch(base+url,{method,headers:{...headers,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});
  assert.equal(res.status,status,`${method} ${url}`); return res;
}
function publicHtml(n) {return full.includes(n)?`practical-${n}/public/index.html`:`public/practical-${n}/index.html`;}

test('config contains ten services, all practical homepages and a final root catch-all',()=>{
  assert.equal(Object.keys(config.services).length,10);
  for (const name of Object.keys(config.services)) assert.match(name,/^[a-z]([a-z_-]*[a-z])?$/);
  for (const {destination} of config.rewrites) assert.ok(Object.hasOwn(config.services,destination.service));
  assert.deepEqual(config.rewrites.at(-1),{source:'/(.*)',destination:{service:'app'}});
  for(const n of all) {
    const name=`practical-${n}`;
    for(const suffix of ['', '/']) {
      const dest=config.rewrites.find(r=>r.source===`/${name}${suffix}`).destination;
      assert.equal(dest.service,full.includes(n)?serviceName(name):'app');
      assert.equal(dest.path,full.includes(n)?'/index.html':`/${name}/index.html`);
      assert.ok(fs.existsSync(path.resolve(__dirname,'..',publicHtml(n))));
    }
    if(full.includes(n)) assert.deepEqual(config.rewrites.find(r=>r.source===`/${name}/:path*`).destination,{service:serviceName(name),path:'/:path*'});
  }
});

test('landing page and all 15 practicals plus relative static assets via local combined server',async()=>{
  await listen(require('../local-server'),async base=>{
    assert.match(await (await call(base,'/')).text(),/15/);
    for(const n of all) {
      const prefix=`/practical-${n}/`;
      const html=await (await call(base,prefix)).text();
      assert.match(html,/<html/i);
      for(const match of html.matchAll(/(?:href|src)=["']([^"']+\.(?:css|js))["']/g)) {
        if(!/^(https?:|\/\/)/.test(match[1])) await call(base,new URL(match[1],base+prefix).pathname);
      }
    }
    for(const page of ['about','contact','courses']) await call(base,`/practical-04/${page}.html`);
    await call(base,'/practical-05/api/products');
    await call(base,'/api/products','GET',null,404);
  });
});

test('root service only serves the six static practicals, not the nine backend APIs',async()=>{
  await listen(root,async base=>{
    await call(base,'/');
    for(const n of all.filter(n=>!full.includes(n))) await call(base,`/practical-${n}/`);
    await call(base,'/practical-05/api/products','GET',null,404);
    await call(base,'/api/products','GET',null,404);
  });
});

const cases={
  '05':async (b,p)=>{
    assert.ok(Array.isArray(await (await call(b,p+'/api/products')).json()));
    const item=await (await call(b,p+'/api/products','POST',{name:'Test item',price:10},201)).json();
    await call(b,p+'/api/products/'+item.id,'PUT',{price:20});
    await call(b,p+'/api/products/'+item.id,'DELETE');
  },
  '06':async (b,p)=>{
    const a=await (await call(b,p+'/api/auth/login','POST',{email:'shanvi@jecrc.edu.in',password:'password123'})).json();
    const h={Authorization:`Bearer ${a.token}`};
    await call(b,p+'/api/auth/profile','GET',null,200,h);
    await call(b,p+'/api/auth/logout','POST',null,200,h);
    await call(b,p+'/api/auth/profile','GET',null,403,h);
  },
  '07':async(b,p)=>{
    const x=await (await call(b,p+'/api/courses')).json(); assert.ok(x.data.length);
    const c=await (await call(b,p+'/api/courses','POST',{code:'TEST',title:'Test course'},201)).json();
    await call(b,p+'/api/courses/'+c.data.id);
    await call(b,p+'/api/courses/'+c.data.id,'PUT',{credits:5});
    await call(b,p+'/api/courses/'+c.data.id,'DELETE');
  },
  '08':async(b,p)=>{
    await call(b,p+'/api/students');
    const x=await (await call(b,p+'/api/students','POST',{rollNo:'SMOKE',name:'Test'},201)).json();
    await call(b,p+'/api/students/'+x.id,'PUT',{cgpa:8.5});
    await call(b,p+'/api/students/'+x.id,'DELETE');
  },
  '09':async(b,p)=>{const x=await (await call(b,p+'/api/generate','POST',{prompt:'Web development'})).json(); assert.ok(x.completion);},
  '10':async(b,p)=>{const x=await (await call(b,p+'/api/chat','POST',{message:'courses'})).json(); assert.ok(x.reply);},
  '13':async(b,p)=>{const x=await (await call(b,p+'/api/health')).json(); assert.equal(x.status,'HEALTHY'); await call(b,p+'/api/version');},
  '14':async(b,p)=>{await call(b,p+'/api/test/run'); await call(b,p+'/api/debug/analyze','POST',{code:'element.innerHTML = input'});},
  '15':async(b,p)=>{await call(b,p+'/api/notes'); await call(b,p+'/api/notes','POST',{title:'Test',content:'Test content'},201); const x=await (await call(b,p+'/api/ai/quiz','POST',{topic:'REST'})).json(); assert.ok(x.quiz.length);}
};
for(const n of full) test(`Practical ${n}: original forwarded path and standalone API both work`,async()=>{
  const name=`practical-${n}`;
  await listen(services[serviceName(name)],async b=>{
    for(const p of [`/${name}`,'']) {
      await call(b,p+'/');
      await call(b,p+'/style.css');
      await cases[n](b,p);
    }
  });
});
