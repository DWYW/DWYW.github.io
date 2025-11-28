import{_ as b,r as d,k as T,l as x,o as p,h as _,w as n,d as t,f as u,t as r,j as w,e as Y,c as L,b as v,u as f}from"./index-254a89c3.js";const C={data(){return{loading:!0,value:"京"}},mounted(){this.showLoading()},methods:{showLoading(){this.loading=!0,setTimeout(()=>{this.loading=!1},400)}}};function k(i,a,m,l,e,s){const o=d("YuumiTabItem"),g=d("YuumiTabs"),h=T("loading");return x((p(),_(g,{modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=c=>e.value=c),onChange:s.showLoading},{default:n(()=>[t(o,{label:"北京市",value:"京"},{label:n(c=>[u(r(c.label)+"(首都) ",1)]),default:n(()=>[u(" 北京市 简称 "+r(e.value),1)]),_:1}),t(o,{label:"上海市",value:"沪"},{default:n(()=>[u(" 上海市 简称 "+r(e.value),1)]),_:1}),t(o,{label:"天津市",value:"津"},{default:n(()=>[u(" 天津市 简称 "+r(e.value),1)]),_:1}),t(o,{label:"重庆市",value:"渝"},{default:n(()=>[u(" 重庆市 简称 "+r(e.value),1)]),_:1})]),_:1},8,["modelValue","onChange"])),[[h,e.loading]])}const I=b(C,[["render",k]]),D=`<template>
  <YuumiTabs v-model="value" v-loading="loading" @change="showLoading">
    <YuumiTabItem label="北京市" value="京">
      <template #label="$props"> {{ $props.label }}(首都) </template>

      北京市 简称 {{ value }}
    </YuumiTabItem>
    <YuumiTabItem label="上海市" value="沪"> 上海市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="天津市" value="津"> 天津市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="重庆市" value="渝"> 重庆市 简称 {{ value }} </YuumiTabItem>
  </YuumiTabs>
</template>

<script>
export default {
  data() {
    return {
      loading: true,
      value: "京"
    }
  },
  mounted() {
    this.showLoading()
  },
  methods: {
    showLoading() {
      this.loading = true

      setTimeout(() => {
        this.loading = false
      }, 400)
    }
  }
}
<\/script>
`,y={methods:{showLoading(){const{createLoading:i,removeLoading:a}=this.$yuumi,m=i();setTimeout(()=>{a(m)},1e3)}}};function B(i,a,m,l,e,s){const o=d("YuumiButton");return p(),_(o,{onClick:s.showLoading},{default:n(()=>[...a[0]||(a[0]=[u(" show global loading ",-1)])]),_:1},8,["onClick"])}const V=b(y,[["render",B]]),E=`<template>
  <YuumiButton @click="showLoading"> show global loading </YuumiButton>
</template>

<script>
export default {
  methods: {
    showLoading() {
      const { createLoading, removeLoading } = this.$yuumi
      const vnode = createLoading()

      setTimeout(() => {
        removeLoading(vnode)
      }, 1000)
    }
  }
}
<\/script>
`,N={data(){return{spinner:"circle",loading:!1}},computed:{loadingData(){let i=this.spinner;return i==="custom"&&(i=w("svg",{width:"48px",height:"48px",viewBox:"0 0 100 100",innerHTML:'<path fill="none" stroke="#e90c59" stroke-width="8" stroke-dasharray="42.76482137044271 42.76482137044271" d="M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40 C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z" stroke-linecap="round" style="transform:scale(0.8);transform-origin:50px 50px"><animate attributeName="stroke-dashoffset" repeatCount="indefinite" dur="1s" keyTimes="0;1" values="0;256.58892822265625"/></path>'})),{value:this.loading,spinner:i}}},mounted(){this.showLoading()},methods:{showLoading(){this.loading=!0,setTimeout(()=>{this.loading=!1},400)}}};function $(i,a,m,l,e,s){const o=d("YuumiTabItem"),g=d("YuumiTabs"),h=T("loading");return x((p(),_(g,{modelValue:e.spinner,"onUpdate:modelValue":a[0]||(a[0]=c=>e.spinner=c),onChange:s.showLoading},{default:n(()=>[t(o,{label:"圆环",value:"circle"},{default:n(()=>[u(r(s.loadingData),1)]),_:1}),t(o,{label:"方块",value:"rect"},{default:n(()=>[u(r(s.loadingData),1)]),_:1}),t(o,{label:"自定义",value:"custom"},{default:n(()=>[u(r(s.loadingData),1)]),_:1})]),_:1},8,["modelValue","onChange"])),[[h,s.loadingData]])}const M=b(N,[["render",$]]),z=`<template>
  <YuumiTabs v-model="spinner" v-loading="loadingData" @change="showLoading">
    <YuumiTabItem label="圆环" value="circle">
      {{ loadingData }}
    </YuumiTabItem>
    <YuumiTabItem label="方块" value="rect">
      {{ loadingData }}
    </YuumiTabItem>
    <YuumiTabItem label="自定义" value="custom">
      {{ loadingData }}
    </YuumiTabItem>
  </YuumiTabs>
</template>

<script>
import { h } from "vue"

export default {
  data() {
    return {
      spinner: "circle",
      loading: false
    }
  },
  computed: {
    loadingData() {
      let spinner = this.spinner

      if (spinner === "custom") {
        spinner = h("svg", {
          width: "48px",
          height: "48px",
          viewBox: "0 0 100 100",
          innerHTML: \`<path fill="none" stroke="#e90c59" stroke-width="8" stroke-dasharray="42.76482137044271 42.76482137044271" d="M24.3 30C11.4 30 5 43.3 5 50s6.4 20 19.3 20c19.3 0 32.1-40 51.4-40 C88.6 30 95 43.3 95 50s-6.4 20-19.3 20C56.4 70 43.6 30 24.3 30z" stroke-linecap="round" style="transform:scale(0.8);transform-origin:50px 50px"><animate attributeName="stroke-dashoffset" repeatCount="indefinite" dur="1s" keyTimes="0;1" values="0;256.58892822265625"/></path>\`
        })
      }

      return {
        value: this.loading,
        spinner: spinner
      }
    }
  },
  mounted() {
    this.showLoading()
  },
  methods: {
    showLoading() {
      this.loading = true

      setTimeout(() => {
        this.loading = false
      }, 400)
    }
  }
}
<\/script>
`,G={class:"markdown-body"},U={},j="",S=Y({__name:"index",setup(i,{expose:a}){return a({frontmatter:{},excerpt:void 0}),(m,l)=>{const e=d("example-preview");return p(),L("div",G,[l[0]||(l[0]=v("h3",null,"局部加载",-1)),t(e,{code:f(D)},{default:n(()=>[t(I)]),_:1},8,["code"]),l[1]||(l[1]=v("h3",null,"全局加载",-1)),t(e,{code:f(E)},{default:n(()=>[t(V)]),_:1},8,["code"]),l[2]||(l[2]=v("h3",null,"自定义loading",-1)),t(e,{code:f(z)},{default:n(()=>[t(M)]),_:1},8,["code"])])}}});export{S as default,j as excerpt,U as frontmatter};
