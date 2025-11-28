import{_ as u,r as d,o as c,c as i,d as a,e as v,b as p,w as b,u as x}from"./index-254a89c3.js";const N={data(){const e=[{label:"一年级",value:1,icon:"line-setting",expand:!0,children:[{label:"1班",value:101,checked:!0},{label:"2班",value:102,disabled:!0,icon:"line-setting",children:[{label:"实验班",value:10201},{label:"普通班",value:10202}]},{label:"3班",value:103}]},{label:"二年级",value:2,icon:"line-setting",children:[{label:"1班",value:201},{label:"2班",value:202}]},{label:"三年级",value:3,icon:"line-setting",children:[{label:"1班",value:301},{label:"2班",value:302},{label:"3班",value:303}]}];return{data:e,selectedNode:e[0].children[0]}},methods:{onNodeExpand(e){console.log("onNodeExpand",e)},onNodeClick(e){console.log("onNodeClick",e),e.node.children||(this.selectedNode=e.node)},onEvent(e){console.log("onEvent",e)}}},_={style:{width:"200px"}};function h(e,o,s,l,n,t){const r=d("YuumiNavs");return c(),i("div",_,[a(r,{data:n.data,"selected-node":n.selectedNode,onNodeExpand:t.onNodeExpand,onNodeClick:t.onNodeClick},null,8,["data","selected-node","onNodeExpand","onNodeClick"])])}const m=u(N,[["render",h]]),f=`<template>
  <div style="width: 200px">
    <YuumiNavs
      :data="data"
      :selected-node="selectedNode"
      @node-expand="onNodeExpand"
      @node-click="onNodeClick"
    />
  </div>
</template>
<script>
export default {
  data() {
    const navs = [
      {
        label: "一年级",
        value: 1,
        icon: "line-setting",
        expand: true,
        children: [
          { label: "1班", value: 101, checked: true },
          {
            label: "2班",
            value: 102,
            disabled: true,
            icon: "line-setting",
            children: [
              { label: "实验班", value: 10201 },
              { label: "普通班", value: 10202 }
            ]
          },
          { label: "3班", value: 103 }
        ]
      },
      {
        label: "二年级",
        value: 2,
        icon: "line-setting",
        children: [
          { label: "1班", value: 201 },
          { label: "2班", value: 202 }
        ]
      },
      {
        label: "三年级",
        value: 3,
        icon: "line-setting",
        children: [
          { label: "1班", value: 301 },
          { label: "2班", value: 302 },
          { label: "3班", value: 303 }
        ]
      }
    ]
    return {
      data: navs,
      selectedNode: navs[0].children[0]
    }
  },
  methods: {
    onNodeExpand(detail) {
      console.log("onNodeExpand", detail)
    },
    onNodeClick(detail) {
      console.log("onNodeClick", detail)
      if (!detail.node.children) {
        this.selectedNode = detail.node
      }
    },
    onEvent(detail) {
      console.log("onEvent", detail)
    }
  }
}
<\/script>
`,E={class:"markdown-body"},k={},C="",w=v({__name:"index",setup(e,{expose:o}){return o({frontmatter:{},excerpt:void 0}),(s,l)=>{const n=d("example-preview");return c(),i("div",E,[l[0]||(l[0]=p("h3",null,"基本用法",-1)),a(n,{code:x(f)},{default:b(()=>[a(m)]),_:1},8,["code"])])}}});export{w as default,C as excerpt,k as frontmatter};
