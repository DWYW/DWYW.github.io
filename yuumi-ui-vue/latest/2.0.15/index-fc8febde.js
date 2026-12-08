import{_ as N,r as l,o as d,c as h,a as v,d as e,w as o,f as s,t as g,F as y,b as m,j as x,h as $,Y as B,e as Y,u as p}from"./index-7efb2957.js";const k={methods:{createNotification(u){this.$yuumi.createNotification({title:"基本用法",message:"基本用法",theme:u})}}};function _(u,t,f,n,r,i){const a=l("YuumiButton");return d(),h(y,null,v(["default","primary","success","warn","danger"],c=>e(a,{key:c,style:{margin:"0 10px 10px 0"},theme:c,onClick:J=>i.createNotification(c)},{default:o(()=>[s(g(c)+" notification ",1)]),_:2},1032,["theme","onClick"])),64)}const C=N(k,[["render",_]]),b=`<template>
  <template v-for="theme in ['default', 'primary', 'success', 'warn', 'danger']" :key="theme">
    <YuumiButton style="margin: 0 10px 10px 0" :theme="theme" @click="createNotification(theme)">
      {{ theme }} notification
    </YuumiButton>
  </template>
</template>

<script>
export default {
  methods: {
    createNotification(theme) {
      this.$yuumi.createNotification({
        title: "基本用法",
        message: "基本用法",
        theme: theme
      })
    }
  }
}
<\/script>
`,V={data(){return{vnodes:[]}},beforeUnmount(){this.$yuumi.removeAllNotification()},methods:{createNotification(){this.vnodes.push(this.$yuumi.createNotification({title:"非自动关闭",message:"非自动关闭"+this.vnodes.length,duration:0}))},removeNotification(){this.$yuumi.removeNotification(this.vnodes.shift())}}};function w(u,t,f,n,r,i){const a=l("YuumiButton");return d(),h(y,null,[e(a,{style:{margin:"0 10px 10px 0"},onClick:i.createNotification},{default:o(()=>[...t[1]||(t[1]=[s(" show notification ",-1)])]),_:1},8,["onClick"]),e(a,{onClick:t[0]||(t[0]=c=>i.removeNotification(u.vnode))},{default:o(()=>[...t[2]||(t[2]=[s(" hide notification ",-1)])]),_:1})],64)}const E=N(V,[["render",w]]),I=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="createNotification">
    show notification
  </YuumiButton>
  <YuumiButton @click="removeNotification(vnode)"> hide notification </YuumiButton>
</template>

<script>
export default {
  data() {
    return {
      vnodes: []
    }
  },
  beforeUnmount() {
    this.$yuumi.removeAllNotification()
  },
  methods: {
    createNotification() {
      this.vnodes.push(
        this.$yuumi.createNotification({
          title: "非自动关闭",
          message: "非自动关闭" + this.vnodes.length,
          duration: 0
        })
      )
    },

    removeNotification() {
      this.$yuumi.removeNotification(this.vnodes.shift())
    }
  }
}
<\/script>
`,S={methods:{createNotification(u){this.$yuumi.createNotification({direction:u,title:"选择位置",message:"选择位置"})}}};function A(u,t,f,n,r,i){const a=l("YuumiButton");return d(),h(y,null,[m("div",null,[e(a,{style:{margin:"0 10px 10px 0"},onClick:t[0]||(t[0]=c=>i.createNotification("tl"))},{default:o(()=>[...t[4]||(t[4]=[s(" top left ",-1)])]),_:1}),e(a,{style:{margin:"0 10px 10px 0"},onClick:t[1]||(t[1]=c=>i.createNotification("tr"))},{default:o(()=>[...t[5]||(t[5]=[s(" top right ",-1)])]),_:1})]),m("div",null,[e(a,{style:{margin:"0 10px 10px 0"},onClick:t[2]||(t[2]=c=>i.createNotification("bl"))},{default:o(()=>[...t[6]||(t[6]=[s(" bottom left ",-1)])]),_:1}),e(a,{style:{margin:"0 10px 10px 0"},onClick:t[3]||(t[3]=c=>i.createNotification("br"))},{default:o(()=>[...t[7]||(t[7]=[s(" bottom right ",-1)])]),_:1})])],64)}const F=N(S,[["render",A]]),P=`<template>
  <div>
    <YuumiButton style="margin: 0 10px 10px 0" @click="createNotification('tl')">
      top left
    </YuumiButton>
    <YuumiButton style="margin: 0 10px 10px 0" @click="createNotification('tr')">
      top right
    </YuumiButton>
  </div>
  <div>
    <YuumiButton style="margin: 0 10px 10px 0" @click="createNotification('bl')">
      bottom left
    </YuumiButton>
    <YuumiButton style="margin: 0 10px 10px 0" @click="createNotification('br')">
      bottom right
    </YuumiButton>
  </div>
</template>

<script>
export default {
  methods: {
    createNotification(direction) {
      this.$yuumi.createNotification({
        direction,
        title: "选择位置",
        message: "选择位置"
      })
    }
  }
}
<\/script>
`,U={methods:{createNotification(){this.$yuumi.createNotification({title:x("span",{style:{color:"red"}},"VNode"),message:x("span",{style:{color:"red"}},["use ",x("span",{style:{backgroundColor:"green",color:"#fff"}},["VNode"]),", you can close it."])})}}};function j(u,t,f,n,r,i){const a=l("YuumiButton");return d(),$(a,{onClick:i.createNotification},{default:o(()=>[...t[0]||(t[0]=[s(" 使用VNode ",-1)])]),_:1},8,["onClick"])}const D=N(U,[["render",j]]),L=`<template>
  <YuumiButton @click="createNotification"> 使用VNode </YuumiButton>
</template>

<script>
import { h } from "vue"
export default {
  methods: {
    createNotification() {
      this.$yuumi.createNotification({
        title: h("span", { style: { color: "red" } }, "VNode"),
        message: h(
          "span",
          {
            style: { color: "red" }
          },
          [
            "use ",
            h(
              "span",
              {
                style: { backgroundColor: "green", color: "#fff" }
              },
              ["VNode"]
            ),
            ", you can close it."
          ]
        )
      })
    }
  }
}
<\/script>
`,T={methods:{createNotification(){this.$yuumi.createNotification({title:"自定义图标",message:"自定义图标",icon:x(B,{icon:"flat-shield-correct"}),theme:"success"})}}};function q(u,t,f,n,r,i){const a=l("YuumiButton");return d(),$(a,{onClick:i.createNotification},{default:o(()=>[...t[0]||(t[0]=[s(" 自定义图标 ",-1)])]),_:1},8,["onClick"])}const z=N(T,[["render",q]]),G=`<template>
  <YuumiButton @click="createNotification"> 自定义图标 </YuumiButton>
</template>

<script>
import { h } from "vue"
import { YuumiIcon } from "../../packages"

export default {
  methods: {
    createNotification() {
      this.$yuumi.createNotification({
        title: "自定义图标",
        message: "自定义图标",
        icon: h(YuumiIcon, {
          icon: "flat-shield-correct"
        }),
        theme: "success"
      })
    }
  }
}
<\/script>
`,H={class:"markdown-body"},M={},O="",Q=Y({__name:"index",setup(u,{expose:t}){return t({frontmatter:{},excerpt:void 0}),(f,n)=>{const r=l("example-preview");return d(),h("div",H,[n[0]||(n[0]=m("h3",null,"基本用法",-1)),e(r,{code:p(b)},{default:o(()=>[e(C)]),_:1},8,["code"]),n[1]||(n[1]=m("h3",null,"非自动关闭",-1)),n[2]||(n[2]=m("p",null,[s("默认 "),m("code",{class:""},"3s"),s(" 后自动关闭")],-1)),e(r,{code:p(I)},{default:o(()=>[e(E)]),_:1},8,["code"]),n[3]||(n[3]=m("h3",null,"选择位置",-1)),e(r,{code:p(P)},{default:o(()=>[e(F)]),_:1},8,["code"]),n[4]||(n[4]=m("h3",null,"使用VNode",-1)),e(r,{code:p(L)},{default:o(()=>[e(D)]),_:1},8,["code"]),n[5]||(n[5]=m("h3",null,"自定图标",-1)),e(r,{code:p(G)},{default:o(()=>[e(z)]),_:1},8,["code"])])}}});export{Q as default,O as excerpt,M as frontmatter};
