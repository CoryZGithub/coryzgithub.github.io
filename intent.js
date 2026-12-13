import {facts} from './knowledge.js';

export const normalize = text => text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f'’]/g,'')
  .replace(/c sharp/g,'c#').replace(/\bdot net\b/g,'.net').replace(/[^a-z\d.#+]+/g,' ').replace(/\.(?!net)/g,' ').trim().replace(/ +/g,' ');

// A small nearest-neighbor text classifier. Whole words distinguish tools
// like C# and SQL. Character trigrams let a misspelled question find a match.
const stop = new Set('a an the and to or of as about for me i you he his him your yours whats what is does has in it cory corys do how had did with can any at are tell that this who give my was would on have from more which some like its we by be could please been'.split(' '));
const weights = new Map();
const labels = Object.keys(facts);
function vector(text) {
  const features = new Map();
  for (const word of text.split(' ')) {
    if (!word || stop.has(word)) continue;
    features.set(word,1.5);
    if(word.length<4) continue;
    const token = '^'+word+'$';
    for(let i=0;i<word.length;i++) features.set('~'+token.slice(i,i+3),0.85);
  }
  return features;
}
const samples = labels.flatMap(label=>{
  const {ask,matches}=facts[label];
  return [...new Set([ask,...matches.split('|')].map(normalize))].map(text=>({text,label,features:vector(text)}));
});
for(const {features} of samples) for(const k of features.keys()) weights.set(k,(weights.get(k)||0)+1);
for(const [k,n] of weights) weights.set(k,Math.log(1+samples.length/(n+2)));
function unit(features) {
  let length=0;
  for(const [key,value] of features) {
    const scaled=value*(weights.get(key)??2);
    features.set(key,scaled);
    length+=scaled**2;
  }
  if(length) for(const [key,x] of features) features.set(key,x/Math.sqrt(length));
  return features;
}
for(const example of samples) unit(example.features);

export function classify(text) {
  const query=unit(vector(text)), padded=' '+text+' ';
  const top=[];
  for (const {text:sample,label,features} of samples) {
    if(text===sample) return label;
    let similarity=0;
    for(const [key,v] of features) similarity+=v*(query.get(key)||0);
    if(sample.includes(' ') && padded.includes(' '+sample+' ')) similarity=Math.max(.92,similarity);
    if(similarity>.35) top.push({label,similarity});
  }
  top.sort((a,b)=>b.similarity-a.similarity);
  if(!top.length || top[0].similarity<.53) return null;
  const scores=new Map();
  for(const {label,similarity} of top.slice(0,5)) scores.set(label,(scores.get(label)||0)+similarity**5);
  return [...scores].sort((a,b)=>b[1]-a[1])[0][0];
}
