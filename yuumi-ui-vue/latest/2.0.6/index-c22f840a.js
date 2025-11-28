import{_ as h,r as c,o as l,c as v,a as x,d as s,w as a,f as m,t as $,F as _,j as f,h as M,Y as y,e as B,b as p,u as g}from"./index-254a89c3.js";const k={methods:{createMessage(t){this.$yuumi.createMessage({message:"this is a message",theme:t})}}};function Y(t,e,d,n,o,u){const r=c("YuumiButton");return l(),v(_,null,x(["default","primary","success","warn","danger"],i=>s(r,{key:i,style:{margin:"0 10px 10px 0"},theme:i,onClick:q=>u.createMessage(i)},{default:a(()=>[m($(i)+" message ",1)]),_:2},1032,["theme","onClick"])),64)}const C=h(k,[["render",Y]]),w=`<template>
  <template v-for="theme in ['default', 'primary', 'success', 'warn', 'danger']" :key="theme">
    <YuumiButton style="margin: 0 10px 10px 0" :theme="theme" @click="createMessage(theme)">
      {{ theme }} message
    </YuumiButton>
  </template>
</template>

<script>
export default {
  methods: {
    createMessage(theme) {
      this.$yuumi.createMessage({
        message: "this is a message",
        theme: theme
      })
    }
  }
}
<\/script>
`,E={data(){return{vnode:null}},beforeUnmount(){this.$yuumi.removeAllMessage()},methods:{createMessage(){const t=this.vnode;t&&this.removeMessage(t),this.vnode=this.$yuumi.createMessage({message:"this is a message, you can close it.",duration:0})},removeMessage(t){this.$yuumi.removeMessage(t)}}};function N(t,e,d,n,o,u){const r=c("YuumiButton");return l(),v(_,null,[s(r,{onClick:u.createMessage},{default:a(()=>[...e[1]||(e[1]=[m(" show message ",-1)])]),_:1},8,["onClick"]),s(r,{onClick:e[0]||(e[0]=i=>u.removeMessage(o.vnode))},{default:a(()=>[...e[2]||(e[2]=[m(" hide message ",-1)])]),_:1})],64)}const V=h(E,[["render",N]]),b=`<template>
  <YuumiButton @click="createMessage"> show message </YuumiButton>
  <YuumiButton @click="removeMessage(vnode)"> hide message </YuumiButton>
</template>

<script>
export default {
  data() {
    return {
      vnode: null
    }
  },
  beforeUnmount() {
    this.$yuumi.removeAllMessage()
  },
  methods: {
    createMessage() {
      const vnode = this.vnode
      if (vnode) {
        this.removeMessage(vnode)
      }

      this.vnode = this.$yuumi.createMessage({
        message: "this is a message, you can close it.",
        duration: 0
      })
    },

    removeMessage(vnode) {
      this.$yuumi.removeMessage(vnode)
    }
  }
}
<\/script>
`,I={data(){return{vnode:null}},methods:{createMessage(){this.vnode=this.$yuumi.createMessage({message:f("span",{style:{color:"red"}},["this is a ",f("span",{style:{backgroundColor:"green",color:"#fff"}},["message"]),", you can close it."])})}}};function S(t,e,d,n,o,u){const r=c("YuumiButton");return l(),M(r,{onClick:u.createMessage},{default:a(()=>[...e[0]||(e[0]=[m(" 使用VNode ",-1)])]),_:1},8,["onClick"])}const A=h(I,[["render",S]]),F=`<template>
  <YuumiButton @click="createMessage"> 使用VNode </YuumiButton>
</template>

<script>
import { h } from "vue"
export default {
  data() {
    return {
      vnode: null
    }
  },
  methods: {
    createMessage() {
      this.vnode = this.$yuumi.createMessage({
        message: h(
          "span",
          {
            style: {
              color: "red"
            }
          },
          [
            "this is a ",
            h(
              "span",
              {
                style: { backgroundColor: "green", color: "#fff" }
              },
              ["message"]
            ),
            ", you can close it."
          ]
        )
      })
    }
  }
}
<\/script>
`,U={data(){return{vnode:null}},methods:{createMessage(){this.vnode=this.$yuumi.createMessage({message:"custom icon",icon:f(y,{icon:"line-shield-info"})})}}};function j(t,e,d,n,o,u){const r=c("YuumiButton");return l(),M(r,{onClick:u.createMessage},{default:a(()=>[...e[0]||(e[0]=[m(" 自定义图标 ",-1)])]),_:1},8,["onClick"])}const D=h(U,[["render",j]]),L=`<template>
  <YuumiButton @click="createMessage"> 自定义图标 </YuumiButton>
</template>

<script>
import { h } from "vue"
import { YuumiIcon } from "../../packages"

export default {
  data() {
    return {
      vnode: null
    }
  },
  methods: {
    createMessage() {
      this.vnode = this.$yuumi.createMessage({
        message: "custom icon",
        icon: h(YuumiIcon, {
          icon: "line-shield-info"
        })
      })
    }
  }
}
<\/script>
`,T={class:"markdown-body"},G={},H="",J=B({__name:"index",setup(t,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(d,n)=>{const o=c("example-preview");return l(),v("div",T,[n[0]||(n[0]=p("h3",null,"基本用法",-1)),s(o,{code:g(w)},{default:a(()=>[s(C)]),_:1},8,["code"]),n[1]||(n[1]=p("h3",null,"非自动关闭",-1)),s(o,{code:g(b)},{default:a(()=>[s(V)]),_:1},8,["code"]),n[2]||(n[2]=p("h3",null,"使用VNode",-1)),s(o,{code:g(F)},{default:a(()=>[s(A)]),_:1},8,["code"]),n[3]||(n[3]=p("h3",null,"自定义图标",-1)),s(o,{code:g(L)},{default:a(()=>[s(D)]),_:1},8,["code"])])}}});export{J as default,H as excerpt,G as frontmatter};
