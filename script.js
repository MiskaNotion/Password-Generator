
const U='ABCDEFGHIJKLMNOPQRSTUVWXYZ',L='abcdefghijklmnopqrstuvwxyz',N='0123456789',S='!@#$%^&*',WORDS=['River','Forest','Ocean','Coffee','Willow','Galaxy','Shadow','Mountain','Falcon','Velvet'];
const pw=password,len=length,lenValue=lengthValue,nums=numbers,syms=symbols;
let mode='random';
function rnd(m){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%m;}
function pick(s){return s[rnd(s.length)]}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function randomPass(){
 let chars=[pick(U),pick(L)];
 if(nums.checked) chars.push(pick(N));
 if(syms.checked) chars.push(pick(S));
 let pool=U+L+(nums.checked?N:'')+(syms.checked?S:'');
 while(chars.length<+len.value) chars.push(pick(pool));
 return shuffle(chars).join('');
}
function memorable(){
 let target=+len.value;
 let out='';
 while(out.replace(/[^A-Za-z]/g,'').length<target-((nums.checked?2:0)+(syms.checked?1:0))){
   out+=WORDS[rnd(WORDS.length)];
 }
 out=out.replace(/[^A-Za-z]/g,'').slice(0,target-((nums.checked?2:0)+(syms.checked?1:0)));
 if(nums.checked) out+=(10+rnd(90));
 if(syms.checked) out+=pick(S);
 return out.slice(0,target);
}
function strengthMeter(v){
 let s=0;if(v.length>=12)s++;if(v.length>=16)s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
 let w=['30%','Weak','#d64545'];if(s>=2)w=['70%','Strong','#d9a441'];if(s>=4)w=['100%','Very Strong','#35a853'];
 fill.style.width=w[0];fill.style.background=w[2];label.textContent=w[1];
}
function generate(){const p=mode==='random'?randomPass():memorable();pw.value=p;strengthMeter(p);}
document.querySelectorAll('.mode').forEach(b=>b.onclick=()=>{document.querySelectorAll('.mode').forEach(x=>x.classList.remove('active'));b.classList.add('active');mode=b.dataset.mode;generate();});
generate.onclick=generate;
copy.onclick=()=>navigator.clipboard.writeText(pw.value);
len.oninput=()=>{lenValue.textContent=len.value;generate();}
nums.onchange=generate;
syms.onchange=generate;
generate();
