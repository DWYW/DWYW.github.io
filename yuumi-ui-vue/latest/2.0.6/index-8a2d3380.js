import{_ as Y,r as u,o as f,c as g,d as o,w as s,f as p,b as c,F as D,m as x,e as v,u as h,g as E}from"./index-254a89c3.js";const C={data(){return{show:!1}},methods:{showDialog(){this.show=!0},onclose(){console.log("on close")},oncancel(){console.log("on cancel")},onconfirm(){console.log("on confirm")}}};function B(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[1]||(n[1]=[p(" show dialog ",-1)])]),_:1},8,["onClick"]),o(r,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=l=>e.show=l),title:"dialog title",onClose:t.onclose,onCancel:t.oncancel,onConfirm:t.onconfirm},{default:s(()=>[o(m,{icon:"line-help"}),n[2]||(n[2]=c("span",null,"基本用法",-1))]),_:1},8,["modelValue","onClose","onCancel","onConfirm"])],64)}const _=Y(C,[["render",B]]),V=`<template>
  <YuumiButton @click="showDialog"> show dialog </YuumiButton>
  <YuumiDialog
    v-model="show"
    title="dialog title"
    @close="onclose"
    @cancel="oncancel"
    @confirm="onconfirm"
  >
    <YuumiIcon icon="line-help" />
    <span>基本用法</span>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDialog() {
      this.show = true
    },
    onclose() {
      console.log("on close")
    },
    oncancel() {
      console.log("on cancel")
    },
    onconfirm() {
      console.log("on confirm")
    }
  }
}
<\/script>
`,k={data(){return{show:!1,enable:null}},methods:{showDialog(d){this.enable=d,this.show=!0}}};function b(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{style:{margin:"0 10px 10px 0"},onClick:n[0]||(n[0]=l=>t.showDialog({closeEnable:!1}))},{default:s(()=>[...n[5]||(n[5]=[p(" 不显示关闭 ",-1)])]),_:1}),o(a,{style:{margin:"0 10px 10px 0"},onClick:n[1]||(n[1]=l=>t.showDialog({cancelEnable:!1}))},{default:s(()=>[...n[6]||(n[6]=[p(" 不显示取消 ",-1)])]),_:1}),o(a,{style:{margin:"0 10px 10px 0"},onClick:n[2]||(n[2]=l=>t.showDialog({confirmEnable:!1}))},{default:s(()=>[...n[7]||(n[7]=[p(" 不显示确认 ",-1)])]),_:1}),o(a,{style:{margin:"0 10px 10px 0"},onClick:n[3]||(n[3]=l=>t.showDialog({cancelEnable:!1,confirmEnable:!1}))},{default:s(()=>[...n[8]||(n[8]=[p(" 不显示取消和确认 ",-1)])]),_:1}),o(r,x({modelValue:e.show,"onUpdate:modelValue":n[4]||(n[4]=l=>e.show=l),title:"dialog title"},e.enable),{default:s(()=>[o(m,{icon:"line-help"}),n[9]||(n[9]=c("span",null,"部分显示",-1))]),_:1},16,["modelValue"])],64)}const y=Y(k,[["render",b]]),I=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showDialog({ closeEnable: false })">
    不显示关闭
  </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showDialog({ cancelEnable: false })">
    不显示取消
  </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="showDialog({ confirmEnable: false })">
    不显示确认
  </YuumiButton>
  <YuumiButton
    style="margin: 0 10px 10px 0"
    @click="showDialog({ cancelEnable: false, confirmEnable: false })"
  >
    不显示取消和确认
  </YuumiButton>

  <YuumiDialog v-model="show" title="dialog title" v-bind="enable">
    <YuumiIcon icon="line-help" />
    <span>部分显示</span>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false,
      enable: null
    }
  },
  methods: {
    showDialog(options) {
      this.enable = options
      this.show = true
    }
  }
}
<\/script>
`,$={data(){return{show:!1}},methods:{showDialog(){this.show=!0}}};function L(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[1]||(n[1]=[p(" 自定义按钮文字 ",-1)])]),_:1},8,["onClick"]),o(r,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=l=>e.show=l),title:"dialog title","cancel-text":"撤销","confirm-text":"保存"},{default:s(()=>[o(m,{icon:"line-help"}),n[2]||(n[2]=c("span",null,"自定义按钮文字",-1))]),_:1},8,["modelValue"])],64)}const N=Y($,[["render",L]]),U=`<template>
  <YuumiButton @click="showDialog"> 自定义按钮文字 </YuumiButton>
  <YuumiDialog v-model="show" title="dialog title" cancel-text="撤销" confirm-text="保存">
    <YuumiIcon icon="line-help" />
    <span>自定义按钮文字</span>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDialog() {
      this.show = true
    }
  }
}
<\/script>
`,T={data(){return{show:!1,timeout:0}},methods:{showDialog(){this.show=!0},hideDialog(){this.timeout&&clearTimeout(this.timeout),this.$yuumi.createMessage({message:"3s后关闭",theme:"warn"}),this.timeout=setTimeout(()=>{this.show=!1},3e3)},onclose(){console.log("on close"),this.hideDialog()},oncancel(){console.log("on cancel"),this.hideDialog()},onconfirm(){console.log("on confirm"),this.hideDialog()}}};function A(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[1]||(n[1]=[p(" 异步操作 ",-1)])]),_:1},8,["onClick"]),o(r,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=l=>e.show=l),title:"dialog title",async:"",onClose:t.onclose,onCancel:t.oncancel,onConfirm:t.onconfirm},{default:s(()=>[o(m,{icon:"line-help"}),n[2]||(n[2]=c("span",null,"异步操作",-1))]),_:1},8,["modelValue","onClose","onCancel","onConfirm"])],64)}const P=Y(T,[["render",A]]),S=`<template>
  <YuumiButton @click="showDialog"> 异步操作 </YuumiButton>
  <YuumiDialog
    v-model="show"
    title="dialog title"
    async
    @close="onclose"
    @cancel="oncancel"
    @confirm="onconfirm"
  >
    <YuumiIcon icon="line-help" />
    <span>异步操作</span>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false,
      timeout: 0
    }
  },
  methods: {
    showDialog() {
      this.show = true
    },
    hideDialog() {
      if (this.timeout) clearTimeout(this.timeout)

      this.$yuumi.createMessage({ message: "3s后关闭", theme: "warn" })

      this.timeout = setTimeout(() => {
        this.show = false
      }, 3000)
    },
    onclose() {
      console.log("on close")
      this.hideDialog()
    },
    oncancel() {
      console.log("on cancel")
      this.hideDialog()
    },
    onconfirm() {
      console.log("on confirm"), this.hideDialog()
    }
  }
}
<\/script>
`,F={data(){return{show:!1}},methods:{showDialog(){this.show=!0},onEvent(d,n){console.log(`on ${n} event.`,d)}}};function M(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[8]||(n[8]=[p(" 事件监听 ",-1)])]),_:1},8,["onClick"]),o(r,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=l=>e.show=l),title:"dialog title",onClose:n[1]||(n[1]=l=>t.onEvent(l,"close")),onCancel:n[2]||(n[2]=l=>t.onEvent(l,"cancel")),onConfirm:n[3]||(n[3]=l=>t.onEvent(l,"confirm")),onBeforeEnter:n[4]||(n[4]=l=>t.onEvent(l,"beforeEnter")),onAfterEnter:n[5]||(n[5]=l=>t.onEvent(l,"afterEnter")),onBeforeLeave:n[6]||(n[6]=l=>t.onEvent(l,"beforeLeave")),onAfterLeave:n[7]||(n[7]=l=>t.onEvent(l,"afterLeave"))},{default:s(()=>[o(m,{icon:"line-help"}),n[9]||(n[9]=c("span",null,"事件监听",-1))]),_:1},8,["modelValue"])],64)}const W=Y(F,[["render",M]]),j=`<template>
  <YuumiButton @click="showDialog"> 事件监听 </YuumiButton>

  <YuumiDialog
    v-model="show"
    title="dialog title"
    @close="onEvent($event, 'close')"
    @cancel="onEvent($event, 'cancel')"
    @confirm="onEvent($event, 'confirm')"
    @beforeEnter="onEvent($event, 'beforeEnter')"
    @afterEnter="onEvent($event, 'afterEnter')"
    @beforeLeave="onEvent($event, 'beforeLeave')"
    @afterLeave="onEvent($event, 'afterLeave')"
  >
    <YuumiIcon icon="line-help" />
    <span>事件监听</span>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDialog() {
      this.show = true
    },
    onEvent(e, type) {
      console.log(\`on \${type} event.\`, e)
    }
  }
}
<\/script>
`,q={data(){return{show:!1}},methods:{showDialog(){this.show=!0}}};function z(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[1]||(n[1]=[p(" 阻止穿透 ",-1)])]),_:1},8,["onClick"]),o(r,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=l=>e.show=l),title:"dialog title","stop-penetrate":!0},{default:s(()=>[o(m,{icon:"line-help"}),n[2]||(n[2]=c("span",null,"阻止穿透",-1))]),_:1},8,["modelValue"])],64)}const G=Y(q,[["render",z]]),H=`<template>
  <YuumiButton @click="showDialog"> 阻止穿透 </YuumiButton>

  <YuumiDialog v-model="show" title="dialog title" :stop-penetrate="true">
    <YuumiIcon icon="line-help" />
    <span>阻止穿透</span>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDialog() {
      this.show = true
    }
  }
}
<\/script>
`,J={data(){return{show:!1}},methods:{showDialog(){this.show=!0}}};function K(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiIcon"),r=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[1]||(n[1]=[p(" 自定义标题VNode ",-1)])]),_:1},8,["onClick"]),o(r,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=l=>e.show=l)},{title:s(()=>[o(m,{icon:"line-help",style:{"vertical-align":"middle","margin-right":"5px"}}),n[2]||(n[2]=c("span",{style:{color:"red"}},"自定义标题VNode",-1))]),_:1},8,["modelValue"])],64)}const O=Y(J,[["render",K]]),Q=`<template>
  <YuumiButton @click="showDialog"> 自定义标题VNode </YuumiButton>

  <YuumiDialog v-model="show">
    <template #title>
      <YuumiIcon icon="line-help" style="vertical-align: middle; margin-right: 5px" />
      <span style="color: red">自定义标题VNode</span>
    </template>
  </YuumiDialog>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDialog() {
      this.show = true
    }
  }
}
<\/script>
`,R={data(){return{show:!1}},methods:{showDialog(){this.show=!0}}};function X(d,n,w,i,e,t){const a=u("YuumiButton"),m=u("YuumiDialog");return f(),g(D,null,[o(a,{onClick:t.showDialog},{default:s(()=>[...n[1]||(n[1]=[p(" 自定义宽度 ",-1)])]),_:1},8,["onClick"]),o(m,{modelValue:e.show,"onUpdate:modelValue":n[0]||(n[0]=r=>e.show=r),title:"自定义宽度",width:"900px"},null,8,["modelValue"])],64)}const Z=Y(R,[["render",X]]),nn=`<template>
  <YuumiButton @click="showDialog"> 自定义宽度 </YuumiButton>

  <YuumiDialog v-model="show" title="自定义宽度" width="900px" />
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDialog() {
      this.show = true
    }
  }
}
<\/script>
`,on={class:"markdown-body"},tn={},ln="",sn=v({__name:"index",setup(d,{expose:n}){return n({frontmatter:{},excerpt:void 0}),(w,i)=>{const e=u("example-preview");return f(),g("div",on,[i[0]||(i[0]=c("h3",null,"基本用法",-1)),o(e,{code:h(V)},{default:s(()=>[o(_)]),_:1},8,["code"]),i[1]||(i[1]=c("h3",null,"部分显示",-1)),o(e,{code:h(I)},{default:s(()=>[o(y)]),_:1},8,["code"]),i[2]||(i[2]=c("h3",null,"自定义按钮文字",-1)),o(e,{code:h(U)},{default:s(()=>[o(N)]),_:1},8,["code"]),i[3]||(i[3]=c("h3",null,"异步操作",-1)),o(e,{code:h(S)},{default:s(()=>[o(P)]),_:1},8,["code"]),i[4]||(i[4]=E('<h3>事件监听</h3><p><code class="">close</code>、<code class="">cancel</code>、<code class="">confirm</code>、<code class="">beforeEnter</code>、<code class="">afterEnter</code>、<code class="">beforeLeave</code>、<code class="">afterLeave</code></p>',2)),o(e,{code:h(j)},{default:s(()=>[o(W)]),_:1},8,["code"]),i[5]||(i[5]=c("h3",null,"阻止穿透",-1)),i[6]||(i[6]=c("p",null,"阻止 window 的滚动",-1)),o(e,{code:h(H)},{default:s(()=>[o(G)]),_:1},8,["code"]),i[7]||(i[7]=c("h3",null,"自定义标题VNode",-1)),o(e,{code:h(Q)},{default:s(()=>[o(O)]),_:1},8,["code"]),i[8]||(i[8]=c("h3",null,"自定义宽度",-1)),o(e,{code:h(nn)},{default:s(()=>[o(Z)]),_:1},8,["code"])])}}});export{sn as default,ln as excerpt,tn as frontmatter};
