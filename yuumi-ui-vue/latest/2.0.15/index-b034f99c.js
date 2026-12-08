import{_,r,o as s,c as i,d as n,w as l,f,b as o,F as u,a as y,t as v,e as Y,u as w}from"./index-7efb2957.js";const h={computed:{icon(){return{primary:"line-help",warn:"line-info",success:"line-circle-correct",danger:"line-circle-close"}}}};function W(d,e,g,a,c,x){const m=r("YuumiIcon"),p=r("YuumiWarning");return s(),i(u,null,[n(p,{style:{margin:"0 10px 10px 0"}},{default:l(()=>[n(m,{icon:"line-help",style:{"vertical-align":"middle"}}),e[0]||(e[0]=f()),e[1]||(e[1]=o("span",null,"default message",-1))]),_:1}),(s(),i(u,null,y(["primary","success","warn","danger"],t=>n(p,{key:t,style:{margin:"0 10px 10px 0"},theme:t},{default:l(()=>[n(m,{icon:x.icon[t],style:{"vertical-align":"middle"}},null,8,["icon"]),o("span",null,v(t)+" message",1)]),_:2},1032,["theme"])),64))],64)}const k=_(h,[["render",W]]),B=`<template>
  <YuumiWarning style="margin: 0 10px 10px 0">
    <YuumiIcon icon="line-help" style="vertical-align: middle" /> <span>default message</span>
  </YuumiWarning>

  <template v-for="theme in ['primary', 'success', 'warn', 'danger']" :key="theme">
    <YuumiWarning style="margin: 0 10px 10px 0" :theme="theme">
      <YuumiIcon :icon="icon[theme]" style="vertical-align: middle" />
      <span>{{ theme }} message</span>
    </YuumiWarning>
  </template>
</template>

<script>
export default {
  computed: {
    icon() {
      return {
        primary: "line-help",
        warn: "line-info",
        success: "line-circle-correct",
        danger: "line-circle-close"
      }
    }
  }
}
<\/script>
`,C={class:"markdown-body"},$={},E="",N=Y({__name:"index",setup(d,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(g,a)=>{const c=r("example-preview");return s(),i("div",C,[a[0]||(a[0]=o("h3",null,"基本用法",-1)),n(c,{code:w(B)},{default:l(()=>[n(k)]),_:1},8,["code"])])}}});export{N as default,E as excerpt,$ as frontmatter};
