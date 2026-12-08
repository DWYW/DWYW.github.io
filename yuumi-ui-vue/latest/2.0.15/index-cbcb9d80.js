import{_ as x,r as t,o as m,c as g,d as u,F as b,a as h,b as i,t as r,h as C,e as V,w as v,u as c,g as _}from"./index-7efb2957.js";const k={data(){return{value:"17:05:04",value1:""}},methods:{onChange(s){console.log("onChange",s)}}};function y(s,n,p,o,e,a){const d=t("YuumiTimePicker");return m(),g(b,null,[u(d,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),style:{margin:"0 10px 10px 0"},"disabled-hours":()=>[19,20,21],onChange:a.onChange},null,8,["modelValue","onChange"]),u(d,{modelValue:e.value1,"onUpdate:modelValue":n[1]||(n[1]=l=>e.value1=l),style:{margin:"0 10px 10px 0"},onChange:a.onChange},null,8,["modelValue","onChange"])],64)}const P=x(k,[["render",y]]),T=`<template>
  <YuumiTimePicker
    v-model="value"
    style="margin: 0 10px 10px 0"
    :disabled-hours="() => [19, 20, 21]"
    @change="onChange"
  />
  <YuumiTimePicker v-model="value1" style="margin: 0 10px 10px 0" @change="onChange" />
</template>

<script>
export default {
  data() {
    return {
      value: "17:05:04",
      value1: ""
    }
  },
  methods: {
    onChange(detail) {
      console.log("onChange", detail)
    }
  }
}
<\/script>
`,Y={data(){return{value:["17:05:04","18:05:04"],value1:[]}},methods:{onChange(s){console.log("onChange",s)}}};function E(s,n,p,o,e,a){const d=t("YuumiTimePicker");return m(),g(b,null,[u(d,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),range:"",style:{margin:"0 10px 10px 0"},onChange:a.onChange},null,8,["modelValue","onChange"]),u(d,{modelValue:e.value1,"onUpdate:modelValue":n[1]||(n[1]=l=>e.value1=l),range:"",style:{margin:"0 10px 10px 0"},onChange:a.onChange},null,8,["modelValue","onChange"])],64)}const U=x(Y,[["render",E]]),H=`<template>
  <YuumiTimePicker v-model="value" range style="margin: 0 10px 10px 0" @change="onChange" />
  <YuumiTimePicker v-model="value1" range style="margin: 0 10px 10px 0" @change="onChange" />
</template>

<script>
export default {
  data() {
    return {
      value: ["17:05:04", "18:05:04"],
      value1: []
    }
  },
  methods: {
    onChange(detail) {
      console.log("onChange", detail)
    }
  }
}
<\/script>
`,S={data(){return{value:null}},methods:{onChange(s){console.log("onChange",s)}}};function M(s,n,p,o,e,a){const d=t("YuumiTimePicker");return m(),g(b,null,h(["xl","lg","md","sm","xm"],l=>u(d,{key:l,modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=f=>e.value=f),style:{margin:"0 10px 10px 0"},size:l,onChange:a.onChange},null,8,["modelValue","size","onChange"])),64)}const z=x(S,[["render",M]]),B=`<template>
  <YuumiTimePicker
    v-for="size in ['xl', 'lg', 'md', 'sm', 'xm']"
    :key="size"
    v-model="value"
    style="margin: 0 10px 10px 0"
    :size="size"
    @change="onChange"
  />
</template>

<script>
export default {
  data() {
    return {
      value: null
    }
  },
  methods: {
    onChange(detail) {
      console.log("onChange", detail)
    }
  }
}
<\/script>
`,w={data(){return{value:null,value1:null,value2:null,value3:"00:00:00",value4:["00:00:00","00:00:18"]}},methods:{disabledHours(){return[0,1,2,3,4,5]},disabledMinutes(s){return s===6?[0,1,2,3,4,5]:[58,59]},disabledSeconds(s,n){return n===6?[0,1,2,3,4,5]:[58,59]}}};function F(s,n,p,o,e,a){const d=t("YuumiTimePicker");return m(),g(b,null,[u(d,{disabled:"",style:{margin:"0 10px 10px 0"}}),u(d,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),disabled:"",style:{margin:"0 10px 10px 0"}},null,8,["modelValue"]),u(d,{modelValue:e.value1,"onUpdate:modelValue":n[1]||(n[1]=l=>e.value1=l),"disabled-hours":a.disabledHours,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","disabled-hours"]),u(d,{modelValue:e.value2,"onUpdate:modelValue":n[2]||(n[2]=l=>e.value2=l),"disabled-hours":a.disabledHours,"disabled-minutes":a.disabledMinutes,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","disabled-hours","disabled-minutes"]),u(d,{modelValue:e.value3,"onUpdate:modelValue":n[3]||(n[3]=l=>e.value3=l),"disabled-hours":a.disabledHours,"disabled-minutes":a.disabledMinutes,"disabled-seconds":a.disabledSeconds,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","disabled-hours","disabled-minutes","disabled-seconds"]),u(d,{modelValue:e.value4,"onUpdate:modelValue":n[4]||(n[4]=l=>e.value4=l),range:"","disabled-hours":a.disabledHours,"disabled-minutes":a.disabledMinutes,"disabled-seconds":a.disabledSeconds,style:{margin:"0 10px 10px 0"}},null,8,["modelValue","disabled-hours","disabled-minutes","disabled-seconds"]),i("div",null,"value -> "+r(e.value),1),i("div",null,"value1 -> "+r(e.value1),1),i("div",null,"value2 -> "+r(e.value2),1),i("div",null,"value3 -> "+r(e.value3),1),i("div",null,"value4 -> "+r(e.value4),1)],64)}const D=x(w,[["render",F]]),N=`<template>
  <YuumiTimePicker disabled style="margin: 0 10px 10px 0" />
  <YuumiTimePicker v-model="value" disabled style="margin: 0 10px 10px 0" />

  <YuumiTimePicker v-model="value1" :disabled-hours="disabledHours" style="margin: 0 10px 10px 0" />
  <YuumiTimePicker
    v-model="value2"
    :disabled-hours="disabledHours"
    :disabled-minutes="disabledMinutes"
    style="margin: 0 10px 10px 0"
  />
  <YuumiTimePicker
    v-model="value3"
    :disabled-hours="disabledHours"
    :disabled-minutes="disabledMinutes"
    :disabled-seconds="disabledSeconds"
    style="margin: 0 10px 10px 0"
  />

  <YuumiTimePicker
    v-model="value4"
    range
    :disabled-hours="disabledHours"
    :disabled-minutes="disabledMinutes"
    :disabled-seconds="disabledSeconds"
    style="margin: 0 10px 10px 0"
  />

  <div>value -> {{ value }}</div>
  <div>value1 -> {{ value1 }}</div>
  <div>value2 -> {{ value2 }}</div>
  <div>value3 -> {{ value3 }}</div>
  <div>value4 -> {{ value4 }}</div>
</template>

<script>
export default {
  data() {
    return {
      value: null,
      value1: null,
      value2: null,
      value3: "00:00:00",
      value4: ["00:00:00", "00:00:18"]
    }
  },
  methods: {
    disabledHours() {
      return [0, 1, 2, 3, 4, 5]
    },
    disabledMinutes(hour) {
      if (hour === 6) return [0, 1, 2, 3, 4, 5]
      return [58, 59]
    },
    disabledSeconds(_hour, minute) {
      if (minute === 6) return [0, 1, 2, 3, 4, 5]
      return [58, 59]
    }
  }
}
<\/script>
`,R={data(){return{value1:null,value2:null}}};function L(s,n,p,o,e,a){const d=t("YuumiTimePicker");return m(),g(b,null,[u(d,{modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value1=l),style:{margin:"0 10px 10px 0"},clearable:""},null,8,["modelValue"]),u(d,{modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=l=>e.value2=l),style:{margin:"0 10px 10px 0"},clearable:"",range:""},null,8,["modelValue"]),i("div",null,"value1 ==> "+r(e.value1),1),i("div",null,"value2 ==> "+r(e.value2),1)],64)}const j=x(R,[["render",L]]),q=`<template>
  <YuumiTimePicker v-model="value1" style="margin: 0 10px 10px 0" clearable />
  <YuumiTimePicker v-model="value2" style="margin: 0 10px 10px 0" clearable range />

  <div>value1 ==> {{ value1 }}</div>
  <div>value2 ==> {{ value2 }}</div>
</template>

<script>
export default {
  data() {
    return {
      value1: null,
      value2: null
    }
  }
}
<\/script>
`,A={data(){return{value:null}}};function G(s,n,p,o,e,a){const d=t("YuumiTimePicker");return m(),C(d,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=l=>e.value=l),format:"h:m",style:{margin:"0 10px 10px 0"},clearable:""},null,8,["modelValue"])}const I=x(A,[["render",G]]),J=`<template>
  <YuumiTimePicker v-model="value" format="h:m" style="margin: 0 10px 10px 0" clearable />
</template>

<script>
export default {
  data() {
    return {
      value: null
    }
  }
}
<\/script>
`,K={class:"markdown-body"},Q={},W="",X=V({__name:"index",setup(s,{expose:n}){return n({frontmatter:{},excerpt:void 0}),(p,o)=>{const e=t("example-preview");return m(),g("div",K,[o[0]||(o[0]=i("h3",null,"基本用法",-1)),u(e,{code:c(T)},{default:v(()=>[u(P)]),_:1},8,["code"]),o[1]||(o[1]=i("h3",null,"范围选择",-1)),u(e,{code:c(H)},{default:v(()=>[u(U)]),_:1},8,["code"]),o[2]||(o[2]=_('<h3>设置大小</h3><p>可选值为：<code class="">xl</code>、 <code class="">lg</code>、 <code class="">md</code>、 <code class="">sm</code>、 <code class="">xm</code>， 默认值 <code class="">md</code>。</p>',2)),u(e,{code:c(B)},{default:v(()=>[u(z)]),_:1},8,["code"]),o[3]||(o[3]=i("h3",null,"禁用",-1)),u(e,{code:c(N)},{default:v(()=>[u(D)]),_:1},8,["code"]),o[4]||(o[4]=i("h3",null,"可清除",-1)),u(e,{code:c(q)},{default:v(()=>[u(j)]),_:1},8,["code"]),o[5]||(o[5]=i("h3",null,"其他格式",-1)),u(e,{code:c(J)},{default:v(()=>[u(I)]),_:1},8,["code"])])}}});export{X as default,W as excerpt,Q as frontmatter};
