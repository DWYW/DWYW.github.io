import{_ as b,r as d,o as r,c as p,b as u,d as t,F as f,a as _,e as V,w as c,u as v,g as I,f as x}from"./index-254a89c3.js";const y={data(){return{value:0}},methods:{onChange(m){console.log("`change` event: ",m)},onInput(m){console.log("`input` event: ",m)},onFocus(m){console.log("`focus` event: ",m)},onBlur(m){console.log("`blur` event: ",m)}}},N={style:{"margin-bottom":"16px"}};function Y(m,n,i,o,e,s){const a=d("YuumiNumberInput");return r(),p(f,null,[u("div",N,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),onChange:s.onChange,onInput:s.onInput,onFocus:s.onFocus,onBlur:s.onBlur,style:{width:"400px"}},null,8,["modelValue","onChange","onInput","onFocus","onBlur"])]),u("div",null,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[1]||(n[1]=l=>e.value=l),disabled:"",style:{width:"400px"}},null,8,["modelValue"])])],64)}const h=b(y,[["render",Y]]),C=`<template>
  <div style="margin-bottom: 16px">
    <YuumiNumberInput
      v-model="value"
      @change="onChange"
      @input="onInput"
      @focus="onFocus"
      @blur="onBlur"
      style="width: 400px;"
    />
  </div>
  <div>
    <YuumiNumberInput v-model="value" disabled style="width: 400px;"/>
  </div>
</template>

<script>
export default {
  data() {
    return {
      value: 0
    }
  },
  methods: {
    onChange(value) {
      console.log("\`change\` event: ", value)
    },
    onInput(value) {
      console.log("\`input\` event: ", value)
    },
    onFocus(e) {
      console.log("\`focus\` event: ", e)
    },
    onBlur(e) {
      console.log("\`blur\` event: ", e)
    }
  }
}
<\/script>
`,w={data(){return{value:10}}};function B(m,n,i,o,e,s){const a=d("YuumiNumberInput");return r(),p("div",null,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),max:10,min:-10,style:{width:"400px"}},null,8,["modelValue"])])}const E=b(w,[["render",B]]),z=`<template>
  <div>
    <YuumiNumberInput v-model="value" :max="10" :min="-10" style="width: 400px;"/>
  </div>
</template>

<script>
export default {
  data() {
    return {
      value: 10
    }
  }
}
<\/script>
`,U={data(){return{value:0}}};function $(m,n,i,o,e,s){const a=d("YuumiNumberInput");return r(),p("div",null,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),step:.1,style:{width:"400px"}},null,8,["modelValue"])])}const F=b(U,[["render",$]]),k=`<template>
  <div>
    <YuumiNumberInput v-model="value" :step="0.1"  style="width: 400px;"/>
  </div>
</template>

<script>
export default {
  data() {
    return {
      value: 0
    }
  }
}
<\/script>
`,S={data(){return{value:0}}};function P(m,n,i,o,e,s){const a=d("YuumiNumberInput");return r(),p(f,null,_(["xl","lg","md","sm","xm"],l=>u("div",{key:l,style:{"margin-bottom":"10px"}},[t(a,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=g=>e.value=g),size:l},null,8,["modelValue","size"])])),64)}const R=b(S,[["render",P]]),L=`<template>
  <div v-for="size in ['xl', 'lg', 'md', 'sm', 'xm']" :key="size" style="margin-bottom: 10px">
    <YuumiNumberInput v-model="value" :size="size" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      value: 0
    }
  }
}
<\/script>
`,T={data(){return{value:0}}},j={style:{"margin-bottom":"10px"}},q={style:{"margin-bottom":"10px"}},A={style:{"margin-bottom":"10px"}},D={style:{"margin-bottom":"10px"}};function G(m,n,i,o,e,s){const a=d("YuumiNumberInput");return r(),p(f,null,[u("div",j,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),"hide-btn":"","btn-placement":"default"},null,8,["modelValue"])]),u("div",q,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[1]||(n[1]=l=>e.value=l),"btn-placement":"left"},null,8,["modelValue"])]),u("div",A,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[2]||(n[2]=l=>e.value=l),"btn-placement":"right"},null,8,["modelValue"])]),u("div",D,[t(a,{modelValue:e.value,"onUpdate:modelValue":n[3]||(n[3]=l=>e.value=l),size:"xm","btn-placement":"right"},null,8,["modelValue"])])],64)}const H=b(T,[["render",G]]),J=`<template>
  <div style="margin-bottom: 10px">
    <YuumiNumberInput v-model="value" hide-btn btn-placement="default" />
  </div>

  <div style="margin-bottom: 10px">
    <YuumiNumberInput v-model="value" btn-placement="left" />
  </div>

  <div style="margin-bottom: 10px">
    <YuumiNumberInput v-model="value" btn-placement="right" />
  </div>

  <div style="margin-bottom: 10px">
    <YuumiNumberInput v-model="value" size="xm" btn-placement="right" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      value: 0
    }
  }
}
<\/script>
`,K={class:"markdown-body"},O={},Q="",W=V({__name:"index",setup(m,{expose:n}){return n({frontmatter:{},excerpt:void 0}),(i,o)=>{const e=d("example-preview");return r(),p("div",K,[o[0]||(o[0]=u("h3",null,"基本用法",-1)),t(e,{code:v(C)},{default:c(()=>[t(h)]),_:1},8,["code"]),o[1]||(o[1]=u("h3",null,"设置范围",-1)),t(e,{code:v(z)},{default:c(()=>[t(E)]),_:1},8,["code"]),o[2]||(o[2]=u("h3",null,"设置步长",-1)),t(e,{code:v(k)},{default:c(()=>[t(F)]),_:1},8,["code"]),o[3]||(o[3]=I('<h3>设置大小</h3><p>可选值 <code class="">xl</code>、<code class="">lg</code>、<code class="">md</code>、<code class="">sm</code>、<code class="">xm</code>，默认为 <code class="">md</code>。</p>',2)),t(e,{code:v(L)},{default:c(()=>[t(R)]),_:1},8,["code"]),o[4]||(o[4]=u("h3",null,"按钮位置",-1)),o[5]||(o[5]=u("p",null,[x("可选值 "),u("code",{class:""},"default"),x("、"),u("code",{class:""},"left"),x("、"),u("code",{class:""},"right"),x("，默认为 "),u("code",{class:""},"default"),x("。")],-1)),t(e,{code:v(J)},{default:c(()=>[t(H)]),_:1},8,["code"])])}}});export{W as default,Q as excerpt,O as frontmatter};
