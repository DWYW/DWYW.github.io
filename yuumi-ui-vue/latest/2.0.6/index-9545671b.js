import{_ as x,r as p,o as m,c as d,F as w,a as _,d as s,w as u,f as r,t as g,e as D,g as Y,u as h,b as a}from"./index-254a89c3.js";const B={data(){return{position:"right",show:!1}},methods:{showDrawer(i){this.position=i,this.show=!0}}};function b(i,e,v,n,t,l){const f=p("YuumiButton"),c=p("YuumiDrawer");return m(),d(w,null,[(m(),d(w,null,_(["right","left","top","bottom"],o=>s(f,{key:o,style:{margin:"0 10px 10px 0"},onClick:N=>l.showDrawer(o)},{default:u(()=>[r(g(o),1)]),_:2},1032,["onClick"])),64)),s(c,{modelValue:t.show,"onUpdate:modelValue":e[0]||(e[0]=o=>t.show=o),position:t.position},{default:u(()=>[r(g(t.position),1)]),_:1},8,["modelValue","position"])],64)}const L=x(B,[["render",b]]),k=`<template>
  <template v-for="item in ['right', 'left', 'top', 'bottom']" :key="item">
    <YuumiButton style="margin: 0 10px 10px 0" @click="showDrawer(item)">
      {{ item }}
    </YuumiButton>
  </template>

  <YuumiDrawer v-model="show" :position="position">
    {{ position }}
  </YuumiDrawer>
</template>

<script>
export default {
  data() {
    return {
      position: "right",
      show: false
    }
  },
  methods: {
    showDrawer(position) {
      this.position = position
      this.show = true
    }
  }
}
<\/script>
`,C={data(){return{show:!1}},methods:{showDrawer(){this.show=!0},eventLog(i,e){console.log(e,i)}}};function V(i,e,v,n,t,l){const f=p("YuumiButton"),c=p("YuumiDrawer");return m(),d(w,null,[s(f,{onClick:e[0]||(e[0]=o=>l.showDrawer())},{default:u(()=>[...e[6]||(e[6]=[r(" 默认(right) ",-1)])]),_:1}),s(c,{modelValue:t.show,"onUpdate:modelValue":e[1]||(e[1]=o=>t.show=o),onBeforeOpen:e[2]||(e[2]=o=>l.eventLog(o,"before-open")),onAfterOpen:e[3]||(e[3]=o=>l.eventLog(o,"after-open")),onBeforeClose:e[4]||(e[4]=o=>l.eventLog(o,"before-close")),onAfterClose:e[5]||(e[5]=o=>l.eventLog(o,"after-close"))},{default:u(()=>[...e[7]||(e[7]=[r(" events ",-1)])]),_:1},8,["modelValue"])],64)}const y=x(C,[["render",V]]),E=`<template>
  <YuumiButton @click="showDrawer()"> 默认(right) </YuumiButton>

  <YuumiDrawer
    v-model="show"
    @before-open="eventLog($event, 'before-open')"
    @after-open="eventLog($event, 'after-open')"
    @before-close="eventLog($event, 'before-close')"
    @after-close="eventLog($event, 'after-close')"
  >
    events
  </YuumiDrawer>
</template>

<script>
export default {
  data() {
    return {
      show: false
    }
  },
  methods: {
    showDrawer() {
      this.show = true
    },
    eventLog(el, type) {
      console.log(type, el)
    }
  }
}
<\/script>
`,$={class:"markdown-body"},F={},O="",S=D({__name:"index",setup(i,{expose:e}){return e({frontmatter:{},excerpt:void 0}),(v,n)=>{const t=p("example-preview");return m(),d("div",$,[n[0]||(n[0]=Y('<h3>基本用法</h3><p>position 可选值为 <code class="">top</code>、 <code class="">right</code>、 <code class="">bottom</code>、 <code class="">left</code>， 默认值 <code class="">right</code>。</p>',2)),s(t,{code:h(k)},{default:u(()=>[s(L)]),_:1},8,["code"]),n[1]||(n[1]=a("h3",null,"事件",-1)),n[2]||(n[2]=a("p",null,[a("code",{class:""},"before-open"),r(", "),a("code",{class:""},"after-open"),r(", "),a("code",{class:""},"before-close"),r(", "),a("code",{class:""},"after-close"),r("。")],-1)),s(t,{code:h(E)},{default:u(()=>[s(y)]),_:1},8,["code"])])}}});export{S as default,O as excerpt,F as frontmatter};
