import{_,e as s,r,o as l,c as u,d as o,b as a,w as d,f as x,t as b,F as v,u as y}from"./index-254a89c3.js";const R=s({data(){return{ratio:"1"}}}),$={style:{width:"300px"}};function w(e,n,p,t,i,V){const m=r("YuumiInput"),c=r("YuumiRatioRect");return l(),u(v,null,[o(m,{modelValue:e.ratio,"onUpdate:modelValue":n[0]||(n[0]=f=>e.ratio=f),limit:/^\d+(\.\d*)?$/},null,8,["modelValue"]),a("div",$,[o(c,{ratio:Number(e.ratio),style:{"background-color":"blue","border-radius":"4px",display:"flex","justify-content":"center","align-items":"center",color:"#ffffff"}},{default:d(()=>[x(" ratio: "+b(e.ratio),1)]),_:1},8,["ratio"])])],64)}const Y=_(R,[["render",w]]),g=`<template>
  <YuumiInput v-model="ratio" :limit="/^\\d+(\\.\\d*)?$/" />
  <div style="width: 300px">
    <YuumiRatioRect
      :ratio="Number(ratio)"
      style="
        background-color: blue;
        border-radius: 4px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #ffffff;
      "
    >
      ratio: {{ ratio }}
    </YuumiRatioRect>
  </div>
</template>

<script>
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      ratio: "1"
    }
  }
})
<\/script>
`,C={class:"markdown-body"},B={},N="",E=s({__name:"index",setup(e,{expose:n}){return n({frontmatter:{},excerpt:void 0}),(p,t)=>{const i=r("example-preview");return l(),u("div",C,[t[0]||(t[0]=a("h3",null,"基本用法",-1)),t[1]||(t[1]=a("p",null,"ratio 表示矩形的宽高比，默认为1。",-1)),o(i,{code:y(g)},{default:d(()=>[o(Y)]),_:1},8,["code"])])}}});export{E as default,N as excerpt,B as frontmatter};
