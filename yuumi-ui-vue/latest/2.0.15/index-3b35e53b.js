import{_ as c,r as p,o as m,c as x,d as l,F as _,a as b,h as g,w as o,f as r,e as w,b as v,u as i,g as y}from"./index-7efb2957.js";const S={data(){return{value:!1}}};function Y(d,e,a,t,n,f){const s=p("YuumiSwitch");return m(),x(_,null,[l(s,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value=u),style:{margin:"0 10px 10px 0"}},null,8,["modelValue"]),l(s,{modelValue:n.value,"onUpdate:modelValue":e[1]||(e[1]=u=>n.value=u),style:{margin:"0 10px 10px 0"}},null,8,["modelValue"])],64)}const $=c(S,[["render",Y]]),V=`<template>
  <YuumiSwitch v-model="value" style="margin: 0 10px 10px 0" />
  <YuumiSwitch v-model="value" style="margin: 0 10px 10px 0" />
</template>

<script>
export default {
  data() {
    return {
      value: false
    }
  }
}
<\/script>
`,E={data(){return{value:null}},computed:{options(){return[{label:"香蕉",value:"香蕉"},{label:"苹果",value:"苹果"},{label:"梨",value:"梨"},{label:"奇异果",value:"奇异果"},{label:"榴莲",value:"榴莲"},{label:"芒果",value:"芒果"},{label:"橘子",value:"橘子"},{label:"樱桃",value:"樱桃"},{label:"柚子",value:"柚子"},{label:"西瓜",value:"西瓜"},{label:"哈密瓜",value:"哈密瓜"}]}}};function C(d,e,a,t,n,f){const s=p("YuumiSwitch");return m(),x(_,null,b(["xl","lg","md","sm","xm"],u=>l(s,{key:u,style:{margin:"0 10px 10px 0"},size:u},null,8,["size"])),64)}const h=c(E,[["render",C]]),z=`<template>
  <YuumiSwitch
    v-for="size in ['xl', 'lg', 'md', 'sm', 'xm']"
    :key="size"
    style="margin: 0 10px 10px 0"
    :size="size"
  />
</template>

<script>
export default {
  data() {
    return {
      value: null
    }
  },
  computed: {
    options() {
      return [
        { label: "香蕉", value: "香蕉" },
        { label: "苹果", value: "苹果" },
        { label: "梨", value: "梨" },
        { label: "奇异果", value: "奇异果" },
        { label: "榴莲", value: "榴莲" },
        { label: "芒果", value: "芒果" },
        { label: "橘子", value: "橘子" },
        { label: "樱桃", value: "樱桃" },
        { label: "柚子", value: "柚子" },
        { label: "西瓜", value: "西瓜" },
        { label: "哈密瓜", value: "哈密瓜" }
      ]
    }
  }
}
<\/script>
`,k={data(){return{value:!1}}};function B(d,e,a,t,n,f){const s=p("YuumiSwitch");return m(),g(s,{modelValue:n.value,"onUpdate:modelValue":e[0]||(e[0]=u=>n.value=u),style:{margin:"0 10px 10px 0"},"open-color":"green","close-color":"red"},{open:o(()=>[...e[1]||(e[1]=[r(" 开 ",-1)])]),close:o(()=>[...e[2]||(e[2]=[r(" 关 ",-1)])]),_:1},8,["modelValue"])}const N=c(k,[["render",B]]),U=`<template>
  <YuumiSwitch v-model="value" style="margin: 0 10px 10px 0" open-color="green" close-color="red">
    <template #open> 开 </template>
    <template #close> 关 </template>
  </YuumiSwitch>
</template>

<script>
export default {
  data() {
    return {
      value: false
    }
  }
}
<\/script>
`,D={};function F(d,e){const a=p("YuumiSwitch");return m(),x("div",null,[l(a,{style:{margin:"0 10px 10px 0"},disabled:""}),l(a,{style:{margin:"0 10px 10px 0"},"open-color":"green","close-color":"red",disabled:""},{open:o(()=>[...e[0]||(e[0]=[r(" 开 ",-1)])]),close:o(()=>[...e[1]||(e[1]=[r(" 关 ",-1)])]),_:1})])}const R=c(D,[["render",F]]),L=`<template>
  <div>
    <YuumiSwitch style="margin: 0 10px 10px 0" disabled />
    <YuumiSwitch style="margin: 0 10px 10px 0" open-color="green" close-color="red" disabled>
      <template #open> 开 </template>
      <template #close> 关 </template>
    </YuumiSwitch>
  </div>
</template>
`,T={};function j(d,e){const a=p("YuumiSwitch");return m(),x("div",null,[l(a,{style:{margin:"0 10px 10px 0"},readonly:""}),l(a,{style:{margin:"0 10px 10px 0"},"open-color":"green","close-color":"red",readonly:""},{open:o(()=>[...e[0]||(e[0]=[r(" 开 ",-1)])]),close:o(()=>[...e[1]||(e[1]=[r(" 关 ",-1)])]),_:1})])}const q=c(T,[["render",j]]),A=`<template>
  <div>
    <YuumiSwitch style="margin: 0 10px 10px 0" readonly />
    <YuumiSwitch style="margin: 0 10px 10px 0" open-color="green" close-color="red" readonly>
      <template #open> 开 </template>
      <template #close> 关 </template>
    </YuumiSwitch>
  </div>
</template>
`,G={class:"markdown-body"},I={},J="",K=w({__name:"index",setup(d,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(a,t)=>{const n=p("example-preview");return m(),x("div",G,[t[0]||(t[0]=v("h3",null,"基本用法",-1)),l(n,{code:i(V)},{default:o(()=>[l($)]),_:1},8,["code"]),t[1]||(t[1]=y('<h3>设置大小</h3><p>可选值为：<code class="">xl</code>、 <code class="">lg</code>、 <code class="">md</code>、 <code class="">sm</code>、 <code class="">xm</code>， 默认值 <code class="">md</code>。</p>',2)),l(n,{code:i(z)},{default:o(()=>[l(h)]),_:1},8,["code"]),t[2]||(t[2]=v("h3",null,"设置颜色和内容",-1)),l(n,{code:i(U)},{default:o(()=>[l(N)]),_:1},8,["code"]),t[3]||(t[3]=v("h3",null,"禁用",-1)),l(n,{code:i(L)},{default:o(()=>[l(R)]),_:1},8,["code"]),t[4]||(t[4]=v("h3",null,"只读",-1)),l(n,{code:i(A)},{default:o(()=>[l(q)]),_:1},8,["code"])])}}});export{K as default,J as excerpt,I as frontmatter};
