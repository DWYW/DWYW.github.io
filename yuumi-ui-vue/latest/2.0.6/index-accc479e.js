import{_ as f,r as i,o as m,h as $,w as o,f as a,c as y,d as n,F as h,e as A,b as d,u as x}from"./index-254a89c3.js";const _={data(){return{}},methods:{showAlert(){this.$yuumi.createAlert({title:"基本用法",content:"基本用法",onClose:()=>{this.$yuumi.createMessage({message:"close",theme:"info"})},onCancel:()=>{this.$yuumi.createMessage({message:"cancel",theme:"warn"})},onConfirm:()=>{this.$yuumi.createMessage({message:"confirm",theme:"success"})}})}}};function g(u,t,c,e,l,s){const r=i("YuumiButton");return m(),$(r,{style:{margin:"0 10px 10px 0"},onClick:s.showAlert},{default:o(()=>[...t[0]||(t[0]=[a(" 基本用法 ",-1)])]),_:1},8,["onClick"])}const w=f(_,[["render",g]]),B=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert"> 基本用法 </YuumiButton>
</template>

<script>
export default {
  data() {
    return {}
  },
  methods: {
    showAlert() {
      this.$yuumi.createAlert({
        title: "基本用法",
        content: "基本用法",
        onClose: () => {
          this.$yuumi.createMessage({ message: "close", theme: "info" })
        },
        onCancel: () => {
          this.$yuumi.createMessage({ message: "cancel", theme: "warn" })
        },
        onConfirm: () => {
          this.$yuumi.createMessage({ message: "confirm", theme: "success" })
        }
      })
    }
  }
}
<\/script>
`,C={data(){return{}},methods:{showAlert(u){this.$yuumi.createAlert({...u,title:"部分显示",content:"部分显示"})}}};function Y(u,t,c,e,l,s){const r=i("YuumiButton");return m(),y(h,null,[n(r,{style:{margin:"0 10px 10px 0"},onClick:t[0]||(t[0]=p=>s.showAlert({closeEnable:!1}))},{default:o(()=>[...t[3]||(t[3]=[a(" 不显示关闭 ",-1)])]),_:1}),n(r,{style:{margin:"0 10px 10px 0"},onClick:t[1]||(t[1]=p=>s.showAlert({cancelEnable:!1}))},{default:o(()=>[...t[4]||(t[4]=[a(" 不显示取消 ",-1)])]),_:1}),n(r,{style:{margin:"0 10px 10px 0"},onClick:t[2]||(t[2]=p=>s.showAlert({confirmEnable:!1}))},{default:o(()=>[...t[5]||(t[5]=[a(" 不显示确认 ",-1)])]),_:1})],64)}const k=f(C,[["render",Y]]),E=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert({ closeEnable: false })">
    不显示关闭
  </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert({ cancelEnable: false })">
    不显示取消
  </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert({ confirmEnable: false })">
    不显示确认
  </YuumiButton>
</template>

<script>
export default {
  data() {
    return {}
  },
  methods: {
    showAlert(options) {
      this.$yuumi.createAlert({
        ...options,
        title: "部分显示",
        content: "部分显示"
      })
    }
  }
}
<\/script>
`,v={data(){return{}},methods:{showAlert(){this.$yuumi.createAlert({title:n("span",{style:{color:"red"}},"自定义标题"),content:n("span",{style:{color:"green"}},"自定义内容"),cancelText:"撤销",confirmText:"保存"})}}};function b(u,t,c,e,l,s){const r=i("YuumiButton");return m(),$(r,{style:{margin:"0 10px 10px 0"},onClick:t[0]||(t[0]=p=>s.showAlert())},{default:o(()=>[...t[1]||(t[1]=[a(" 自定义显示 ",-1)])]),_:1})}const M=f(v,[["render",b]]),N=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert()"> 自定义显示 </YuumiButton>
</template>

<script>
import { createVNode } from "vue"
export default {
  data() {
    return {}
  },
  methods: {
    showAlert() {
      this.$yuumi.createAlert({
        title: createVNode("span", { style: { color: "red" } }, "自定义标题"),
        content: createVNode("span", { style: { color: "green" } }, "自定义内容"),
        cancelText: "撤销",
        confirmText: "保存"
      })
    }
  }
}
<\/script>
`,V={data(){return{}},methods:{showAlert(){this.$yuumi.createAlert({stopPenetrate:!0,title:"阻止穿透",content:"阻止穿透"})}}};function T(u,t,c,e,l,s){const r=i("YuumiButton");return m(),$(r,{style:{margin:"0 10px 10px 0"},onClick:t[0]||(t[0]=p=>s.showAlert())},{default:o(()=>[...t[1]||(t[1]=[a(" 阻止穿透 ",-1)])]),_:1})}const P=f(V,[["render",T]]),F=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert()"> 阻止穿透 </YuumiButton>
</template>

<script>
export default {
  data() {
    return {}
  },
  methods: {
    showAlert() {
      this.$yuumi.createAlert({
        stopPenetrate: true,
        title: "阻止穿透",
        content: "阻止穿透"
      })
    }
  }
}
<\/script>
`,H={data(){return{}},methods:{showAlert(){this.$yuumi.createAlert({alignCenter:!0,title:"居中显示",content:"居中显示"})}}};function S(u,t,c,e,l,s){const r=i("YuumiButton");return m(),$(r,{style:{margin:"0 10px 10px 0"},onClick:t[0]||(t[0]=p=>s.showAlert())},{default:o(()=>[...t[1]||(t[1]=[a(" 居中显示 ",-1)])]),_:1})}const j=f(H,[["render",S]]),q=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showAlert()"> 居中显示 </YuumiButton>
</template>

<script>
export default {
  data() {
    return {}
  },
  methods: {
    showAlert() {
      this.$yuumi.createAlert({
        alignCenter: true,
        title: "居中显示",
        content: "居中显示"
      })
    }
  }
}
<\/script>
`,z={class:"markdown-body"},G={},I="",J=A({__name:"index",setup(u,{expose:t}){return t({frontmatter:{},excerpt:void 0}),(c,e)=>{const l=i("example-preview");return m(),y("div",z,[e[0]||(e[0]=d("h3",null,"基本用法",-1)),n(l,{code:x(B)},{default:o(()=>[n(w)]),_:1},8,["code"]),e[1]||(e[1]=d("h3",null,"部分显示",-1)),n(l,{code:x(E)},{default:o(()=>[n(k)]),_:1},8,["code"]),e[2]||(e[2]=d("h3",null,"自定义显示",-1)),n(l,{code:x(N)},{default:o(()=>[n(M)]),_:1},8,["code"]),e[3]||(e[3]=d("h3",null,"阻止穿透",-1)),n(l,{code:x(F)},{default:o(()=>[n(P)]),_:1},8,["code"]),e[4]||(e[4]=d("h3",null,"居中显示",-1)),n(l,{code:x(q)},{default:o(()=>[n(j)]),_:1},8,["code"])])}}});export{J as default,I as excerpt,G as frontmatter};
