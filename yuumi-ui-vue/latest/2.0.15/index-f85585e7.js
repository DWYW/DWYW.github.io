import{_ as p,r as s,o as u,c,d as t,w as r,f as i,F as _,h as f,e as x,b as l,u as m}from"./index-7efb2957.js";const v={};function D(a,e){const n=s("YuumiDivider");return u(),c(_,null,[t(n,null,{default:r(()=>[...e[0]||(e[0]=[i("文本",-1)])]),_:1}),t(n,{align:"left"},{default:r(()=>[...e[1]||(e[1]=[i(" 文本 ",-1)])]),_:1}),t(n,{align:"right"},{default:r(()=>[...e[2]||(e[2]=[i(" 文本 ",-1)])]),_:1})],64)}const Y=p(v,[["render",D]]),g=`<template>
  <YuumiDivider>文本</YuumiDivider>
  <YuumiDivider align="left"> 文本 </YuumiDivider>
  <YuumiDivider align="right"> 文本 </YuumiDivider>
</template>
`,C={};function B(a,e){const n=s("YuumiDivider");return u(),f(n,{style:{margin:"20px 0",borderColor:"red",color:"green"}},{default:r(()=>[...e[0]||(e[0]=[i(" 文本 ",-1)])]),_:1})}const w=p(C,[["render",B]]),E=`<template>
  <YuumiDivider :style="{ margin: '20px 0', borderColor: 'red', color: 'green' }">
    文本
  </YuumiDivider>
</template>
`,b={class:"markdown-body"},y={},N="",V=x({__name:"index",setup(a,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(n,o)=>{const d=s("example-preview");return u(),c("div",b,[o[0]||(o[0]=l("h3",null,"基本用法",-1)),t(d,{code:m(g)},{default:r(()=>[t(Y)]),_:1},8,["code"]),o[1]||(o[1]=l("h3",null,"自定义样式",-1)),t(d,{code:m(E)},{default:r(()=>[t(w)]),_:1},8,["code"])])}}});export{V as default,N as excerpt,y as frontmatter};
