import{_ as r,r as p,o as m,c as f,b as u,d as e,w as o,f as l,F as g,h as x,e as c,u as a}from"./index-7efb2957.js";const Y={},h={style:{width:"400px"}},y={style:{display:"flex","flex-direction":"row","justify-content":"space-between"}},_={style:{overflow:"hidden"}},w={style:{float:"left",display:"flex","flex-direction":"column"}},B={style:{float:"right",display:"flex","flex-direction":"column"}},T={style:{display:"flex","flex-direction":"row","justify-content":"space-between","margin-top":"10px"}};function v(s,t){const i=p("YuumiButton"),n=p("YuumiTooltip");return m(),f("div",h,[u("div",y,[e(n,{content:"top start tooltip message",placement:"top-start"},{default:o(()=>[e(i,{style:{width:"120px"}},{default:o(()=>[...t[0]||(t[0]=[l(" top start ",-1)])]),_:1})]),_:1}),e(n,{content:"top center tooltip message",placement:"top"},{default:o(()=>[e(i,{style:{width:"120px"}},{default:o(()=>[...t[1]||(t[1]=[l(" top ",-1)])]),_:1})]),_:1}),e(n,{content:"top end tooltip message",placement:"top-end"},{default:o(()=>[e(i,{style:{width:"120px"}},{default:o(()=>[...t[2]||(t[2]=[l(" top end ",-1)])]),_:1})]),_:1})]),u("div",_,[u("div",w,[e(n,{content:"left start tooltip message",placement:"left-start"},{default:o(()=>[e(i,{style:{"margin-top":"10px",width:"120px"}},{default:o(()=>[...t[3]||(t[3]=[l(" left start ",-1)])]),_:1})]),_:1}),e(n,{content:"left center tooltip message",placement:"left"},{default:o(()=>[e(i,{style:{"margin-top":"10px",width:"120px"}},{default:o(()=>[...t[4]||(t[4]=[l(" left ",-1)])]),_:1})]),_:1}),e(n,{content:"left end tooltip message",placement:"left-end"},{default:o(()=>[e(i,{style:{"margin-top":"10px",width:"120px"}},{default:o(()=>[...t[5]||(t[5]=[l(" left end ",-1)])]),_:1})]),_:1})]),u("div",B,[e(n,{content:"right start tooltip message",placement:"right-start"},{default:o(()=>[e(i,{style:{"margin-top":"10px",width:"120px"}},{default:o(()=>[...t[6]||(t[6]=[l(" right start ",-1)])]),_:1})]),_:1}),e(n,{content:"right center tooltip message",placement:"right"},{default:o(()=>[e(i,{style:{"margin-top":"10px",width:"120px"}},{default:o(()=>[...t[7]||(t[7]=[l(" right ",-1)])]),_:1})]),_:1}),e(n,{content:"right end tooltip message",placement:"right-end"},{default:o(()=>[e(i,{style:{"margin-top":"10px",width:"120px"}},{default:o(()=>[...t[8]||(t[8]=[l(" right end ",-1)])]),_:1})]),_:1})])]),u("div",T,[e(n,{content:"bottom start tooltip message",placement:"bottom-start"},{default:o(()=>[e(i,{style:{width:"120px"}},{default:o(()=>[...t[9]||(t[9]=[l(" bottom start ",-1)])]),_:1})]),_:1}),e(n,{content:"bottom center tooltip message",placement:"bottom"},{default:o(()=>[e(i,{style:{width:"120px"}},{default:o(()=>[...t[10]||(t[10]=[l(" bottom ",-1)])]),_:1})]),_:1}),e(n,{content:"bottom end tooltip message",placement:"bottom-end"},{default:o(()=>[e(i,{style:{width:"120px"}},{default:o(()=>[...t[11]||(t[11]=[l(" bottom end ",-1)])]),_:1})]),_:1})])])}const b=r(Y,[["render",v]]),k=`<template>
  <div style="width: 400px">
    <div style="display: flex; flex-direction: row; justify-content: space-between">
      <YuumiTooltip content="top start tooltip message" placement="top-start">
        <YuumiButton style="width: 120px"> top start </YuumiButton>
      </YuumiTooltip>

      <YuumiTooltip content="top center tooltip message" placement="top">
        <YuumiButton style="width: 120px"> top </YuumiButton>
      </YuumiTooltip>

      <YuumiTooltip content="top end tooltip message" placement="top-end">
        <YuumiButton style="width: 120px"> top end </YuumiButton>
      </YuumiTooltip>
    </div>

    <div style="overflow: hidden">
      <div style="float: left; display: flex; flex-direction: column">
        <YuumiTooltip content="left start tooltip message" placement="left-start">
          <YuumiButton style="margin-top: 10px; width: 120px"> left start </YuumiButton>
        </YuumiTooltip>

        <YuumiTooltip content="left center tooltip message" placement="left">
          <YuumiButton style="margin-top: 10px; width: 120px"> left </YuumiButton>
        </YuumiTooltip>

        <YuumiTooltip content="left end tooltip message" placement="left-end">
          <YuumiButton style="margin-top: 10px; width: 120px"> left end </YuumiButton>
        </YuumiTooltip>
      </div>

      <div style="float: right; display: flex; flex-direction: column">
        <YuumiTooltip content="right start tooltip message" placement="right-start">
          <YuumiButton style="margin-top: 10px; width: 120px"> right start </YuumiButton>
        </YuumiTooltip>

        <YuumiTooltip content="right center tooltip message" placement="right">
          <YuumiButton style="margin-top: 10px; width: 120px"> right </YuumiButton>
        </YuumiTooltip>

        <YuumiTooltip content="right end tooltip message" placement="right-end">
          <YuumiButton style="margin-top: 10px; width: 120px"> right end </YuumiButton>
        </YuumiTooltip>
      </div>
    </div>

    <div
      style="display: flex; flex-direction: row; justify-content: space-between; margin-top: 10px"
    >
      <YuumiTooltip content="bottom start tooltip message" placement="bottom-start">
        <YuumiButton style="width: 120px"> bottom start </YuumiButton>
      </YuumiTooltip>

      <YuumiTooltip content="bottom center tooltip message" placement="bottom">
        <YuumiButton style="width: 120px"> bottom </YuumiButton>
      </YuumiTooltip>

      <YuumiTooltip content="bottom end tooltip message" placement="bottom-end">
        <YuumiButton style="width: 120px"> bottom end </YuumiButton>
      </YuumiTooltip>
    </div>
  </div>
</template>
`,C={};function E(s,t){const i=p("YuumiButton"),n=p("YuumiTooltip");return m(),f(g,null,[e(n,{content:"light tooltip message",theme:"light"},{default:o(()=>[e(i,{style:{width:"120px","margin-right":"20px"}},{default:o(()=>[...t[0]||(t[0]=[l(" light ",-1)])]),_:1})]),_:1}),e(n,{content:"dark tooltip message",theme:"dark"},{default:o(()=>[e(i,{style:{width:"120px","margin-right":"20px"}},{default:o(()=>[...t[1]||(t[1]=[l(" dark ",-1)])]),_:1})]),_:1})],64)}const $=r(C,[["render",E]]),j=`<template>
  <YuumiTooltip content="light tooltip message" theme="light">
    <YuumiButton style="width: 120px; margin-right: 20px"> light </YuumiButton>
  </YuumiTooltip>

  <YuumiTooltip content="dark tooltip message" theme="dark">
    <YuumiButton style="width: 120px; margin-right: 20px"> dark </YuumiButton>
  </YuumiTooltip>
</template>
`,N={};function V(s,t){const i=p("YuumiButton"),n=p("YuumiTooltip");return m(),x(n,{content:"light tooltip message"},{content:o(()=>[...t[0]||(t[0]=[u("div",null,"tooltip message",-1),u("div",null,"more...",-1)])]),default:o(()=>[e(i,{style:{width:"120px","margin-right":"20px"}},{default:o(()=>[...t[1]||(t[1]=[l(" light ",-1)])]),_:1})]),_:1})}const F=r(N,[["render",V]]),S=`<template>
  <YuumiTooltip content="light tooltip message">
    <template #content>
      <div>tooltip message</div>
      <div>more...</div>
    </template>
    <YuumiButton style="width: 120px; margin-right: 20px"> light </YuumiButton>
  </YuumiTooltip>
</template>
`,q={class:"markdown-body"},A={},D="",G=c({__name:"index",setup(s,{expose:t}){return t({frontmatter:{},excerpt:void 0}),(i,n)=>{const d=p("example-preview");return m(),f("div",q,[n[0]||(n[0]=u("h3",null,"基本用法",-1)),e(d,{code:a(k)},{default:o(()=>[e(b)]),_:1},8,["code"]),n[1]||(n[1]=u("h3",null,"主题 Theme",-1)),e(d,{code:a(j)},{default:o(()=>[e($)]),_:1},8,["code"]),n[2]||(n[2]=u("h3",null,"Content 插槽",-1)),e(d,{code:a(S)},{default:o(()=>[e(F)]),_:1},8,["code"])])}}});export{G as default,D as excerpt,A as frontmatter};
