import{_ as Y,r as p,o as r,c as a,d as e,w as n,f as i,F as I,h as _,b as o,e as k,u as d}from"./index-7efb2957.js";const E={data(){return{step:0}},methods:{setStep(s){this.step=Math.min(Math.max(0,this.step+s),3)}}};function y(s,t,u,m,l,f){const S=p("YuumiStepItem"),x=p("YuumiStep"),c=p("YuumiButton");return r(),a(I,null,[e(x,{active:l.step},{default:n(()=>[e(S,{title:"step 1"},{default:n(()=>[...t[2]||(t[2]=[i(" 这里描述信息 ",-1)])]),_:1}),e(S,{title:"step 2"},{default:n(()=>[...t[3]||(t[3]=[i(" 这里描述信息 ",-1)])]),_:1}),e(S,{title:"step 3"},{default:n(()=>[...t[4]||(t[4]=[i(" 这里描述信息 ",-1)])]),_:1})]),_:1},8,["active"]),e(c,{style:{margin:"10px"},onClick:t[0]||(t[0]=v=>f.setStep(-1))},{default:n(()=>[...t[5]||(t[5]=[i(" prev step ",-1)])]),_:1}),e(c,{onClick:t[1]||(t[1]=v=>f.setStep(1))},{default:n(()=>[...t[6]||(t[6]=[i(" next step ",-1)])]),_:1})],64)}const $=Y(E,[["render",y]]),B=`<template>
  <YuumiStep :active="step">
    <YuumiStepItem title="step 1"> 这里描述信息 </YuumiStepItem>
    <YuumiStepItem title="step 2"> 这里描述信息 </YuumiStepItem>

    <YuumiStepItem title="step 3"> 这里描述信息 </YuumiStepItem>
  </YuumiStep>

  <YuumiButton style="margin: 10px" @click="setStep(-1)"> prev step </YuumiButton>
  <YuumiButton @click="setStep(1)"> next step </YuumiButton>
</template>

<script>
export default {
  data() {
    return {
      step: 0
    }
  },
  methods: {
    setStep(step) {
      this.step = Math.min(Math.max(0, this.step + step), 3)
    }
  }
}
<\/script>
`,C={};function g(s,t){const u=p("YuumiStepItem"),m=p("YuumiStep"),l=p("YuumiIcon");return r(),a(I,null,[e(m,{active:1},{default:n(()=>[e(u,{title:"设置账号",icon:"line-edit"},{default:n(()=>[...t[0]||(t[0]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"设置密码",icon:"line-key"},{default:n(()=>[...t[1]||(t[1]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"完成",icon:"line-shield-correct"},{default:n(()=>[...t[2]||(t[2]=[i(" 这里描述信息 ",-1)])]),_:1})]),_:1}),e(m,{active:1},{default:n(()=>[e(u,{title:"设置账号"},{icon:n(()=>[e(l,{icon:"line-edit"})]),default:n(()=>[t[3]||(t[3]=i(" 这里描述信息 ",-1))]),_:1}),e(u,{title:"设置密码"},{icon:n(()=>[e(l,{icon:"line-key"})]),default:n(()=>[t[4]||(t[4]=i(" 这里描述信息 ",-1))]),_:1}),e(u,{title:"完成"},{icon:n(()=>[e(l,{icon:"line-shield-correct"})]),default:n(()=>[t[5]||(t[5]=i(" 这里描述信息 ",-1))]),_:1})]),_:1})],64)}const b=Y(C,[["render",g]]),M=`<template>
  <YuumiStep :active="1">
    <YuumiStepItem title="设置账号" icon="line-edit"> 这里描述信息 </YuumiStepItem>
    <YuumiStepItem title="设置密码" icon="line-key"> 这里描述信息 </YuumiStepItem>
    <YuumiStepItem title="完成" icon="line-shield-correct"> 这里描述信息 </YuumiStepItem>
  </YuumiStep>

  <YuumiStep :active="1">
    <YuumiStepItem title="设置账号">
      <template #icon>
        <YuumiIcon icon="line-edit"></YuumiIcon>
      </template>
      这里描述信息
    </YuumiStepItem>
    <YuumiStepItem title="设置密码">
      <template #icon>
        <YuumiIcon icon="line-key"></YuumiIcon>
      </template>
      这里描述信息
    </YuumiStepItem>
    <YuumiStepItem title="完成">
      <template #icon>
        <YuumiIcon icon="line-shield-correct"></YuumiIcon>
      </template>
      这里描述信息
    </YuumiStepItem>
  </YuumiStep>
</template>
`,w={};function V(s,t){const u=p("YuumiStepItem"),m=p("YuumiStep");return r(),_(m,{active:1,mini:""},{default:n(()=>[e(u,{title:"step 1"},{default:n(()=>[...t[0]||(t[0]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"step 2"},{default:n(()=>[...t[1]||(t[1]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"step 3"},{default:n(()=>[...t[2]||(t[2]=[i(" 这里描述信息 ",-1)])]),_:1})]),_:1})}const N=Y(w,[["render",V]]),F=`<template>
  <YuumiStep :active="1" mini>
    <YuumiStepItem title="step 1"> 这里描述信息 </YuumiStepItem>
    <YuumiStepItem title="step 2"> 这里描述信息 </YuumiStepItem>
    <YuumiStepItem title="step 3"> 这里描述信息 </YuumiStepItem>
  </YuumiStep>
</template>
`,T={};function j(s,t){const u=p("YuumiStepItem"),m=p("YuumiStep");return r(),_(m,{active:1,mini:"",error:""},{default:n(()=>[e(u,{title:"step 1"},{default:n(()=>[...t[0]||(t[0]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"Error"},{default:n(()=>[...t[1]||(t[1]=[i(" 这里错误描述信息 ",-1)])]),_:1}),e(u,{title:"step 3"},{default:n(()=>[...t[2]||(t[2]=[i(" 这里描述信息 ",-1)])]),_:1})]),_:1})}const q=Y(T,[["render",j]]),z=`<template>
  <YuumiStep :active="1" mini error>
    <YuumiStepItem title="step 1"> 这里描述信息 </YuumiStepItem>
    <YuumiStepItem title="Error"> 这里错误描述信息 </YuumiStepItem>
    <YuumiStepItem title="step 3"> 这里描述信息 </YuumiStepItem>
  </YuumiStep>
</template>
`,A={},D={style:{height:"300px",display:"inline-block","margin-right":"50px"}},G={style:{height:"300px",display:"inline-block"}};function H(s,t){const u=p("YuumiStepItem"),m=p("YuumiStep");return r(),a(I,null,[o("div",D,[e(m,{active:1,direction:"vertical"},{default:n(()=>[e(u,{title:"step 1"},{default:n(()=>[...t[0]||(t[0]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"step 2"},{default:n(()=>[...t[1]||(t[1]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"step 3"},{default:n(()=>[...t[2]||(t[2]=[i(" 这里描述信息 ",-1)])]),_:1})]),_:1})]),o("div",G,[e(m,{active:2,direction:"vertical",mini:""},{default:n(()=>[e(u,{title:"step 1"},{default:n(()=>[...t[3]||(t[3]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"step 2"},{default:n(()=>[...t[4]||(t[4]=[i(" 这里描述信息 ",-1)])]),_:1}),e(u,{title:"step 3"},{default:n(()=>[...t[5]||(t[5]=[i(" 这里描述信息 ",-1)])]),_:1})]),_:1})])],64)}const J=Y(A,[["render",H]]),K=`<template>
  <div style="height: 300px; display: inline-block; margin-right: 50px">
    <YuumiStep :active="1" direction="vertical">
      <YuumiStepItem title="step 1"> 这里描述信息 </YuumiStepItem>
      <YuumiStepItem title="step 2"> 这里描述信息 </YuumiStepItem>
      <YuumiStepItem title="step 3"> 这里描述信息 </YuumiStepItem>
    </YuumiStep>
  </div>

  <div style="height: 300px; display: inline-block">
    <YuumiStep :active="2" direction="vertical" mini>
      <YuumiStepItem title="step 1"> 这里描述信息 </YuumiStepItem>
      <YuumiStepItem title="step 2"> 这里描述信息 </YuumiStepItem>
      <YuumiStepItem title="step 3"> 这里描述信息 </YuumiStepItem>
    </YuumiStep>
  </div>
</template>
`,L={class:"markdown-body"},P={},Q="",R=k({__name:"index",setup(s,{expose:t}){return t({frontmatter:{},excerpt:void 0}),(u,m)=>{const l=p("example-preview");return r(),a("div",L,[m[0]||(m[0]=o("h3",null,"基本用法",-1)),m[1]||(m[1]=o("p",null,[i("通过 "),o("code",{class:""},"active"),i(" 指定当前的步骤，初始值为 0。")],-1)),e(l,{code:d(B)},{default:n(()=>[e($)]),_:1},8,["code"]),m[2]||(m[2]=o("h3",null,"自定义图标",-1)),e(l,{code:d(M)},{default:n(()=>[e(b)]),_:1},8,["code"]),m[3]||(m[3]=o("h3",null,"mini版",-1)),e(l,{code:d(F)},{default:n(()=>[e(N)]),_:1},8,["code"]),m[4]||(m[4]=o("h3",null,"Error",-1)),e(l,{code:d(z)},{default:n(()=>[e(q)]),_:1},8,["code"]),m[5]||(m[5]=o("h3",null,"垂直的",-1)),e(l,{code:d(K)},{default:n(()=>[e(J)]),_:1},8,["code"])])}}});export{R as default,Q as excerpt,P as frontmatter};
