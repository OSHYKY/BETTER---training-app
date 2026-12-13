"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"..");
test("every service-worker app-shell asset exists",()=>{
  const source=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  const match=source.match(/const ASSETS=(\[[\s\S]*?\]);/);
  assert.ok(match,"Service worker asset list is present");
  const assets=JSON.parse(match[1]);
  for(const asset of assets){
    const local=asset.replace(/^\.\//,"");
    assert.ok(fs.existsSync(path.join(root,local)),"Missing offline asset: "+asset);
  }
});
test("service worker does not clear unrelated origin caches or cache cross-origin responses",()=>{
  const source=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  assert.match(source,/key\.startsWith\(CACHE_PREFIX\)/);
  assert.match(source,/LEGACY_CACHES\.includes\(key\)/);
  assert.match(source,/url\.origin!==self\.location\.origin/);
  assert.match(source,/response&&response\.ok/);
});
test("all app pages declare language, mobile viewport and a page title",()=>{
  const pages=fs.readdirSync(root).filter(name=>name.endsWith(".html"));
  assert.ok(pages.length>=4,"Expected the planner and supporting pages");
  for(const page of pages){
    const html=fs.readFileSync(path.join(root,page),"utf8");
    assert.match(html,/<html[^>]*lang="en"/i,page+" must declare its language");
    assert.match(html,/<meta[^>]*name="viewport"/i,page+" must declare a viewport");
    assert.match(html,/<title>[^<]+<\/title>/i,page+" must have a title");
  }
});
test("local JavaScript and stylesheet references resolve",()=>{
  const pages=fs.readdirSync(root).filter(name=>name.endsWith(".html"));
  for(const page of pages){
    const html=fs.readFileSync(path.join(root,page),"utf8");
    for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      const value=match[1];
      if(/^(https?:|mailto:|#|\/\/)/i.test(value))continue;
      const local=value.split(/[?#]/)[0];
      assert.ok(fs.existsSync(path.join(root,path.dirname(page),local))||fs.existsSync(path.join(root,local)),page+" references missing local asset: "+value);
    }
  }
});
test("manifest is valid and all page IDs are unique",()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(root,"manifest.json"),"utf8"));
  assert.equal(manifest.name,"BETTER Training");
  for(const page of fs.readdirSync(root).filter(name=>name.endsWith(".html"))){
    const html=fs.readFileSync(path.join(root,page),"utf8");
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
    assert.equal(ids.length,new Set(ids).size,page+" contains duplicate IDs");
  }
});
