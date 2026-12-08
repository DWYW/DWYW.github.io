import{_ as f,r as s,o as r,c as _,f as a,t,d as u,w as l,F as c,h as x,b as T,e as g,u as d}from"./index-7efb2957.js";const C={data(){return{value:"京"}},methods:{onChange(p){console.log("changed",p)}}};function y(p,n,I,o,e,Y){const m=s("YuumiTabItem"),i=s("YuumiTabs");return r(),_(c,null,[a(" 当前选择的为："+t(e.value)+" ",1),u(i,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=b=>e.value=b),onChange:Y.onChange},{default:l(()=>[u(m,{label:"北京市",value:"京"},{default:l(()=>[a(" 北京市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"上海市",value:"沪"},{default:l(()=>[a(" 上海市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"天津市",value:"津"},{default:l(()=>[a(" 天津市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"重庆市",value:"渝"},{default:l(()=>[a(" 重庆市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"河北省",value:"冀"},{default:l(()=>[a(" 河北省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"河南省",value:"豫"},{default:l(()=>[a(" 河南省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"山东省",value:"鲁"},{default:l(()=>[a(" 山东省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"山西省",value:"晋"},{default:l(()=>[a(" 山西省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"新疆维吾尔自治区",value:"新"},{default:l(()=>[a(" 新疆维吾尔自治区 简称 "+t(e.value),1)]),_:1}),u(m,{label:"西藏自治区",value:"藏"},{default:l(()=>[a(" 西藏自治区 简称 "+t(e.value),1)]),_:1})]),_:1},8,["modelValue","onChange"])],64)}const V=f(C,[["render",y]]),B=`<template>
  当前选择的为：{{ value }}
  <YuumiTabs v-model="value" @change="onChange">
    <YuumiTabItem label="北京市" value="京"> 北京市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="上海市" value="沪"> 上海市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="天津市" value="津"> 天津市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="重庆市" value="渝"> 重庆市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="河北省" value="冀"> 河北省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="河南省" value="豫"> 河南省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="山东省" value="鲁"> 山东省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="山西省" value="晋"> 山西省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="新疆维吾尔自治区" value="新">
      新疆维吾尔自治区 简称 {{ value }}
    </YuumiTabItem>
    <YuumiTabItem label="西藏自治区" value="藏"> 西藏自治区 简称 {{ value }} </YuumiTabItem>
  </YuumiTabs>
</template>

<script>
export default {
  data() {
    return {
      value: "京"
    }
  },
  methods: {
    onChange(detail) {
      console.log("changed", detail)
    }
  }
}
<\/script>
`,k={data(){return{value:"京"}}};function P(p,n,I,o,e,Y){const m=s("YuumiTabItem"),i=s("YuumiTabs");return r(),x(i,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=b=>e.value=b),type:"card"},{default:l(()=>[u(m,{label:"北京市",value:"京"},{default:l(()=>[a(" 北京市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"上海市",value:"沪"},{default:l(()=>[a(" 上海市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"天津市",value:"津"},{default:l(()=>[a(" 天津市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"重庆市",value:"渝"},{default:l(()=>[a(" 重庆市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"河北省",value:"冀"},{default:l(()=>[a(" 河北省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"河南省",value:"豫"},{default:l(()=>[a(" 河南省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"山东省",value:"鲁"},{default:l(()=>[a(" 山东省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"山西省",value:"晋"},{default:l(()=>[a(" 山西省 简称 "+t(e.value),1)]),_:1}),u(m,{label:"新疆维吾尔自治区",value:"新"},{default:l(()=>[a(" 新疆维吾尔自治区 简称 "+t(e.value),1)]),_:1}),u(m,{label:"西藏自治区",value:"藏"},{default:l(()=>[a(" 西藏自治区 简称 "+t(e.value),1)]),_:1})]),_:1},8,["modelValue"])}const E=f(k,[["render",P]]),h=`<template>
  <YuumiTabs v-model="value" type="card">
    <YuumiTabItem label="北京市" value="京"> 北京市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="上海市" value="沪"> 上海市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="天津市" value="津"> 天津市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="重庆市" value="渝"> 重庆市 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="河北省" value="冀"> 河北省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="河南省" value="豫"> 河南省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="山东省" value="鲁"> 山东省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="山西省" value="晋"> 山西省 简称 {{ value }} </YuumiTabItem>
    <YuumiTabItem label="新疆维吾尔自治区" value="新">
      新疆维吾尔自治区 简称 {{ value }}
    </YuumiTabItem>
    <YuumiTabItem label="西藏自治区" value="藏"> 西藏自治区 简称 {{ value }} </YuumiTabItem>
  </YuumiTabs>
</template>

<script>
export default {
  data() {
    return {
      value: "京"
    }
  }
}
<\/script>
`,w={data(){return{value:"京"}}};function U(p,n,I,o,e,Y){const m=s("YuumiTabItem"),i=s("YuumiTabs");return r(),x(i,{modelValue:e.value,"onUpdate:modelValue":n[0]||(n[0]=b=>e.value=b)},{default:l(()=>[u(m,{label:"北京市",value:"京"},{label:l(b=>[a(t(b.label)+"(首都) ",1)]),default:l(()=>[a(" 北京市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"上海市",value:"沪"},{default:l(()=>[a(" 上海市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"天津市",value:"津"},{default:l(()=>[a(" 天津市 简称 "+t(e.value),1)]),_:1}),u(m,{label:"重庆市",value:"渝"},{default:l(()=>[a(" 重庆市 简称 "+t(e.value),1)]),_:1})]),_:1},8,["modelValue"])}const N=f(w,[["render",U]]),F=`<template>
  <YuumiTabs v-model="value">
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
      value: "京"
    }
  }
}
<\/script>
`,D={data(){return{position:"left",value:"鲁"}},methods:{setPosition(p){this.position=p}}},S={style:{height:"200px"}},j={style:{height:"200px"}};function q(p,n,I,o,e,Y){const m=s("YuumiButton"),i=s("YuumiTabItem"),b=s("YuumiTabs");return r(),_(c,null,[u(m,{style:{margin:"0 10px 10px 0"},onClick:n[0]||(n[0]=v=>Y.setPosition("top"))},{default:l(()=>[...n[6]||(n[6]=[a(" top ",-1)])]),_:1}),u(m,{style:{margin:"0 10px 10px 0"},onClick:n[1]||(n[1]=v=>Y.setPosition("bottom"))},{default:l(()=>[...n[7]||(n[7]=[a(" bottom ",-1)])]),_:1}),u(m,{style:{margin:"0 10px 10px 0"},onClick:n[2]||(n[2]=v=>Y.setPosition("left"))},{default:l(()=>[...n[8]||(n[8]=[a(" left ",-1)])]),_:1}),u(m,{style:{margin:"0 10px 10px 0"},onClick:n[3]||(n[3]=v=>Y.setPosition("right"))},{default:l(()=>[...n[9]||(n[9]=[a(" right ",-1)])]),_:1}),T("div",S,[u(b,{modelValue:e.value,"onUpdate:modelValue":n[4]||(n[4]=v=>e.value=v),position:e.position},{default:l(()=>[u(i,{label:"北京市",value:"京"},{label:l(v=>[a(t(v.label)+"(首都) ",1)]),default:l(()=>[a(" 北京市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"上海市",value:"沪"},{default:l(()=>[a(" 上海市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"天津市",value:"津"},{default:l(()=>[a(" 天津市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"重庆市",value:"渝"},{default:l(()=>[a(" 重庆市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"河北省",value:"冀"},{default:l(()=>[a(" 河北省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"河南省",value:"豫"},{default:l(()=>[a(" 河南省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"山东省",value:"鲁"},{default:l(()=>[a(" 山东省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"山西省",value:"晋"},{default:l(()=>[a(" 山西省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"新疆维吾尔自治区",value:"新"},{default:l(()=>[a(" 新疆维吾尔自治区 简称 "+t(e.value),1)]),_:1}),u(i,{label:"西藏自治区",value:"藏"},{default:l(()=>[a(" 西藏自治区 简称 "+t(e.value),1)]),_:1})]),_:1},8,["modelValue","position"])]),T("div",j,[u(b,{modelValue:e.value,"onUpdate:modelValue":n[5]||(n[5]=v=>e.value=v),position:e.position,type:"card"},{default:l(()=>[u(i,{label:"北京市",value:"京"},{label:l(v=>[a(t(v.label)+"(首都) ",1)]),default:l(()=>[a(" 北京市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"上海市",value:"沪"},{default:l(()=>[a(" 上海市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"天津市",value:"津"},{default:l(()=>[a(" 天津市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"重庆市",value:"渝"},{default:l(()=>[a(" 重庆市 简称 "+t(e.value),1)]),_:1}),u(i,{label:"河北省",value:"冀"},{default:l(()=>[a(" 河北省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"河南省",value:"豫"},{default:l(()=>[a(" 河南省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"山东省",value:"鲁"},{default:l(()=>[a(" 山东省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"山西省",value:"晋"},{default:l(()=>[a(" 山西省 简称 "+t(e.value),1)]),_:1}),u(i,{label:"新疆维吾尔自治区",value:"新"},{default:l(()=>[a(" 新疆维吾尔自治区 简称 "+t(e.value),1)]),_:1}),u(i,{label:"西藏自治区",value:"藏"},{default:l(()=>[a(" 西藏自治区 简称 "+t(e.value),1)]),_:1})]),_:1},8,["modelValue","position"])])],64)}const z=f(D,[["render",q]]),A=`<template>
  <YuumiButton style="margin: 0 10px 10px 0" @click="setPosition('top')"> top </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="setPosition('bottom')"> bottom </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="setPosition('left')"> left </YuumiButton>
  <YuumiButton style="margin: 0 10px 10px 0" @click="setPosition('right')"> right </YuumiButton>

  <div style="height: 200px">
    <YuumiTabs v-model="value" :position="position">
      <YuumiTabItem label="北京市" value="京">
        <template #label="$props"> {{ $props.label }}(首都) </template>

        北京市 简称 {{ value }}
      </YuumiTabItem>
      <YuumiTabItem label="上海市" value="沪"> 上海市 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="天津市" value="津"> 天津市 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="重庆市" value="渝"> 重庆市 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="河北省" value="冀"> 河北省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="河南省" value="豫"> 河南省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="山东省" value="鲁"> 山东省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="山西省" value="晋"> 山西省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="新疆维吾尔自治区" value="新">
        新疆维吾尔自治区 简称 {{ value }}
      </YuumiTabItem>
      <YuumiTabItem label="西藏自治区" value="藏"> 西藏自治区 简称 {{ value }} </YuumiTabItem>
    </YuumiTabs>
  </div>

  <div style="height: 200px">
    <YuumiTabs v-model="value" :position="position" type="card">
      <YuumiTabItem label="北京市" value="京">
        <template #label="$props"> {{ $props.label }}(首都) </template>

        北京市 简称 {{ value }}
      </YuumiTabItem>
      <YuumiTabItem label="上海市" value="沪"> 上海市 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="天津市" value="津"> 天津市 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="重庆市" value="渝"> 重庆市 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="河北省" value="冀"> 河北省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="河南省" value="豫"> 河南省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="山东省" value="鲁"> 山东省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="山西省" value="晋"> 山西省 简称 {{ value }} </YuumiTabItem>
      <YuumiTabItem label="新疆维吾尔自治区" value="新">
        新疆维吾尔自治区 简称 {{ value }}
      </YuumiTabItem>
      <YuumiTabItem label="西藏自治区" value="藏"> 西藏自治区 简称 {{ value }} </YuumiTabItem>
    </YuumiTabs>
  </div>
</template>

<script>
export default {
  data() {
    return {
      position: "left",
      value: "鲁"
    }
  },
  methods: {
    setPosition(value) {
      this.position = value
    }
  }
}
<\/script>
`,G={class:"markdown-body"},J={},K="",L=g({__name:"index",setup(p,{expose:n}){return n({frontmatter:{},excerpt:void 0}),(I,o)=>{const e=s("example-preview");return r(),_("div",G,[o[0]||(o[0]=T("h3",null,"基本用法",-1)),u(e,{code:d(B)},{default:l(()=>[u(V)]),_:1},8,["code"]),o[1]||(o[1]=T("h3",null,"卡片风格",-1)),u(e,{code:d(h)},{default:l(()=>[u(E)]),_:1},8,["code"]),o[2]||(o[2]=T("h3",null,"自定义标签页",-1)),u(e,{code:d(F)},{default:l(()=>[u(N)]),_:1},8,["code"]),o[3]||(o[3]=T("h3",null,"自定义位置",-1)),u(e,{code:d(A)},{default:l(()=>[u(z)]),_:1},8,["code"])])}}});export{L as default,K as excerpt,J as frontmatter};
