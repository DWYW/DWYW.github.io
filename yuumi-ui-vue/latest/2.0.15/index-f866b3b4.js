import{e as b,_ as Y,r as h,o as p,h as T,w as o,c as w,a as $,F as C,d as e,b as u,f as d,i as x,t as _,u as f}from"./index-7efb2957.js";const S=b({data(){return{columns:[{title:"姓名",prop:"name"},{title:"语文",prop:"chinese"},{title:"数学",prop:"math"},{title:"英语",prop:"english"}],students:[{name:"Dwayne Johnson",chinese:0,math:80,english:90},{name:"李四",chinese:86,math:70,english:92},{name:"王五",chinese:96,math:90,english:80},{name:"小丽",chinese:83,math:89,english:92},{name:"小红",chinese:79,math:99,english:100},{name:"小明",chinese:88,math:80,english:95}]}}});function E(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable");return p(),T(a,{data:t.students},{default:o(()=>[(p(!0),w(C,null,$(t.columns,c=>(p(),T(n,{key:c.prop,title:c.title,prop:c.prop},null,8,["title","prop"]))),128))]),_:1},8,["data"])}const N=Y(S,[["render",E]]),A=`<template>
  <YuumiTable :data="students">
    <template v-for="item in columns" :key="item.prop">
      <YuumiTableColumn :title="item.title" :prop="item.prop" />
    </template>
  </YuumiTable>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      columns: [
        { title: "姓名", prop: "name" },
        { title: "语文", prop: "chinese" },
        { title: "数学", prop: "math" },
        { title: "英语", prop: "english" }
      ],
      students: [
        { name: "Dwayne Johnson", chinese: 0, math: 80, english: 90 },
        { name: "李四", chinese: 86, math: 70, english: 92 },
        { name: "王五", chinese: 96, math: 90, english: 80 },
        { name: "小丽", chinese: 83, math: 89, english: 92 },
        { name: "小红", chinese: 79, math: 99, english: 100 },
        { name: "小明", chinese: 88, math: 80, english: 95 }
      ]
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,F=b({data(){return{students:[{name:"张三",chinese:10,math:80,english:90},{name:"李四",chinese:86,math:70,english:92},{name:"王五",chinese:96,math:90,english:80},{name:"小丽",chinese:83,math:89,english:92},{name:"小红",chinese:79,math:99,english:100},{name:"小明",chinese:88,math:80,english:95}]}}});function k(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable");return p(),T(a,{data:t.students,stripe:""},{default:o(()=>[e(n,{title:"姓名",prop:"name"}),e(n,{width:150,title:"语文",prop:"chinese"}),e(n,{width:150,title:"数学",prop:"math"}),e(n,{width:150,title:"英语",prop:"english"})]),_:1},8,["data"])}const V=Y(F,[["render",k]]),R=`<template>
  <YuumiTable :data="students" stripe>
    <YuumiTableColumn title="姓名" prop="name" />
    <YuumiTableColumn :width="150" title="语文" prop="chinese" />
    <YuumiTableColumn :width="150" title="数学" prop="math" />
    <YuumiTableColumn :width="150" title="英语" prop="english" />
  </YuumiTable>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: [
        { name: "张三", chinese: 10, math: 80, english: 90 },
        { name: "李四", chinese: 86, math: 70, english: 92 },
        { name: "王五", chinese: 96, math: 90, english: 80 },
        { name: "小丽", chinese: 83, math: 89, english: 92 },
        { name: "小红", chinese: 79, math: 99, english: 100 },
        { name: "小明", chinese: 88, math: 80, english: 95 }
      ]
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,z=b({data(){return{size:"default",students:[{name:"张三",chinese:10,math:80,english:90},{name:"李四",chinese:86,math:70,english:92},{name:"王五",chinese:96,math:90,english:80},{name:"小丽",chinese:83,math:89,english:92},{name:"小红",chinese:79,math:99,english:100},{name:"小明",chinese:88,math:80,english:95}]}}});function I(t,i,l,s,m,r){const n=h("YuumiRadio"),a=h("YuumiRadioGroup"),c=h("YuumiTableColumn"),y=h("YuumiTable");return p(),w(C,null,[i[4]||(i[4]=u("span",null,"size:",-1)),e(a,{modelValue:t.size,"onUpdate:modelValue":i[0]||(i[0]=g=>t.size=g)},{default:o(()=>[e(n,{unique:"default",style:{margin:"0 10px 10px 0"}},{default:o(()=>[...i[1]||(i[1]=[d(" default ",-1)])]),_:1}),e(n,{unique:"middle",style:{margin:"0 10px 10px 0"}},{default:o(()=>[...i[2]||(i[2]=[d(" middle ",-1)])]),_:1}),e(n,{unique:"small",style:{margin:"0 10px 10px 0"}},{default:o(()=>[...i[3]||(i[3]=[d(" small ",-1)])]),_:1})]),_:1},8,["modelValue"]),e(y,{data:t.students,stripe:"",size:t.size},{default:o(()=>[e(c,{title:"姓名",prop:"name"}),e(c,{width:150,title:"语文",prop:"chinese"}),e(c,{width:150,title:"数学",prop:"math"}),e(c,{width:150,title:"英语",prop:"english"})]),_:1},8,["data","size"])],64)}const j=Y(z,[["render",I]]),M=`<template>
  <span>size:</span>
  <YuumiRadioGroup v-model="size">
    <YuumiRadio unique="default" style="margin: 0 10px 10px 0"> default </YuumiRadio>
    <YuumiRadio unique="middle" style="margin: 0 10px 10px 0"> middle </YuumiRadio>
    <YuumiRadio unique="small" style="margin: 0 10px 10px 0"> small </YuumiRadio>
  </YuumiRadioGroup>

  <YuumiTable :data="students" stripe :size="size">
    <YuumiTableColumn title="姓名" prop="name" />
    <YuumiTableColumn :width="150" title="语文" prop="chinese" />
    <YuumiTableColumn :width="150" title="数学" prop="math" />
    <YuumiTableColumn :width="150" title="英语" prop="english" />
  </YuumiTable>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      size: "default",
      students: [
        { name: "张三", chinese: 10, math: 80, english: 90 },
        { name: "李四", chinese: 86, math: 70, english: 92 },
        { name: "王五", chinese: 96, math: 90, english: 80 },
        { name: "小丽", chinese: 83, math: 89, english: 92 },
        { name: "小红", chinese: 79, math: 99, english: 100 },
        { name: "小明", chinese: 88, math: 80, english: 95 }
      ]
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,O=b({data(){return{students:[{name:"张三",chinese:10,math:80,english:90},{name:"李四",chinese:86,math:70,english:92},{name:"王五",chinese:96,math:90,english:80},{name:"小丽",chinese:83,math:89,english:92},{name:"小红",chinese:79,math:99,english:100},{name:"小明",chinese:88,math:80,english:95}]}},methods:{rowClassName({rowIndex:t}){switch(console.log(t),t%4){case 0:return"__success";case 1:return"__warn";case 2:return"__error";case 3:return"__info"}},cellClassName({colIndex:t,rowIndex:i}){switch((i+t)%4){case 0:return"__success";case 1:return"__warn";case 2:return"__error";case 3:return"__info"}}}});function q(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable");return p(),T(a,{data:t.students,"row-class-name":t.rowClassName,"cell-class-name":t.cellClassName},{default:o(()=>[e(n,{title:"姓名",prop:"name"}),e(n,{width:150,title:"语文",prop:"chinese"}),e(n,{width:150,title:"数学",prop:"math"}),e(n,{width:150,title:"英语",prop:"english"})]),_:1},8,["data","row-class-name","cell-class-name"])}const G=Y(O,[["render",q],["__scopeId","data-v-be3cd216"]]),U=`<template>
  <YuumiTable :data="students" :row-class-name="rowClassName" :cell-class-name="cellClassName">
    <YuumiTableColumn title="姓名" prop="name" />
    <YuumiTableColumn :width="150" title="语文" prop="chinese" />
    <YuumiTableColumn :width="150" title="数学" prop="math" />
    <YuumiTableColumn :width="150" title="英语" prop="english" />
  </YuumiTable>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: [
        { name: "张三", chinese: 10, math: 80, english: 90 },
        { name: "李四", chinese: 86, math: 70, english: 92 },
        { name: "王五", chinese: 96, math: 90, english: 80 },
        { name: "小丽", chinese: 83, math: 89, english: 92 },
        { name: "小红", chinese: 79, math: 99, english: 100 },
        { name: "小明", chinese: 88, math: 80, english: 95 }
      ]
    }
  },
  methods: {
    rowClassName({ rowIndex }: any) {
      console.log(rowIndex)
      switch (rowIndex % 4) {
        case 0:
          return "__success"
        case 1:
          return "__warn"
        case 2:
          return "__error"
        case 3:
          return "__info"
      }
    },
    cellClassName({ colIndex, rowIndex }: any) {
      switch ((rowIndex + colIndex) % 4) {
        case 0:
          return "__success"
        case 1:
          return "__warn"
        case 2:
          return "__error"
        case 3:
          return "__info"
      }
    }
  }
})
<\/script>

<style lang="scss" scoped>
.yuumi-table :deep() table {
  tr.__success td {
    background-color: rgba(#00b450, 0.15);
  }

  tr.__warn td {
    background-color: rgba(#ffc107, 0.15);
  }

  tr.__error td {
    background-color: rgba(#dc3545, 0.15);
  }

  tr.__info td {
    background-color: rgba(#0d6efd, 0.15);
  }

  td.__success {
    color: rgba(#00b450, 1);
  }

  td.__warn {
    color: rgba(#ffc107, 1);
  }

  td.__error {
    color: rgba(#dc3545, 1);
  }

  td.__info {
    color: rgba(#0d6efd, 1);
  }
}
</style>
`,J=b({data(){return{students:[{name:"张三",chinese:110,math:145,english:136,physics:108,chemistry:97,biology:72},{name:"李四",chinese:114,math:125,english:132,physics:101,chemistry:94,biology:76},{name:"王五",chinese:105,math:132,english:124,physics:90,chemistry:87,biology:78},{name:"小丽",chinese:96,math:115,english:106,physics:98,chemistry:91,biology:70},{name:"小红",chinese:112,math:135,english:113,physics:98,chemistry:87,biology:76},{name:"小明",chinese:105,math:125,english:124,physics:101,chemistry:77,biology:73},{name:"李明",chinese:102,math:135,english:118,physics:99,chemistry:67,biology:72},{name:"韩梅",chinese:100,math:105,english:109,physics:100,chemistry:93,biology:78}].map(t=>(t.summary=Object.values(t).filter(i=>typeof i=="number").reduce((i,l)=>i+l,0),t))}}}),L={style:{height:"320px",margin:"0 0 40px"}},H={style:{height:"320px"}};function K(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable");return p(),w(C,null,[u("div",L,[e(a,{data:t.students},{default:o(()=>[e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:120,title:"语文",prop:"chinese"}),e(n,{width:120,title:"数学",prop:"math"}),e(n,{width:120,title:"英语",prop:"english"}),e(n,{width:120,title:"物理",prop:"physics"}),e(n,{width:120,title:"化学",prop:"chemistry"}),e(n,{width:120,title:"生物",prop:"biology"}),e(n,{width:120,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data"])]),u("div",H,[e(a,{data:t.students,border:""},{default:o(()=>[e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:120,title:"语文",prop:"chinese"}),e(n,{width:120,title:"数学",prop:"math"}),e(n,{width:120,title:"英语",prop:"english"}),e(n,{width:120,title:"物理",prop:"physics"}),e(n,{width:120,title:"化学",prop:"chemistry"}),e(n,{width:120,title:"生物",prop:"biology"}),e(n,{width:120,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data"])])],64)}const P=Y(J,[["render",K]]),Q=`<template>
  <div style="height: 320px; margin: 0 0 40px">
    <YuumiTable :data="students">
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="120" title="语文" prop="chinese" />
      <YuumiTableColumn :width="120" title="数学" prop="math" />
      <YuumiTableColumn :width="120" title="英语" prop="english" />
      <YuumiTableColumn :width="120" title="物理" prop="physics" />
      <YuumiTableColumn :width="120" title="化学" prop="chemistry" />
      <YuumiTableColumn :width="120" title="生物" prop="biology" />
      <YuumiTableColumn :width="120" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>

  <div style="height: 320px">
    <YuumiTable :data="students" border>
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="120" title="语文" prop="chinese" />
      <YuumiTableColumn :width="120" title="数学" prop="math" />
      <YuumiTableColumn :width="120" title="英语" prop="english" />
      <YuumiTableColumn :width="120" title="物理" prop="physics" />
      <YuumiTableColumn :width="120" title="化学" prop="chemistry" />
      <YuumiTableColumn :width="120" title="生物" prop="biology" />
      <YuumiTableColumn :width="120" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: [
        {
          name: "张三",
          chinese: 110,
          math: 145,
          english: 136,
          physics: 108,
          chemistry: 97,
          biology: 72
        },
        {
          name: "李四",
          chinese: 114,
          math: 125,
          english: 132,
          physics: 101,
          chemistry: 94,
          biology: 76
        },
        {
          name: "王五",
          chinese: 105,
          math: 132,
          english: 124,
          physics: 90,
          chemistry: 87,
          biology: 78
        },
        {
          name: "小丽",
          chinese: 96,
          math: 115,
          english: 106,
          physics: 98,
          chemistry: 91,
          biology: 70
        },
        {
          name: "小红",
          chinese: 112,
          math: 135,
          english: 113,
          physics: 98,
          chemistry: 87,
          biology: 76
        },
        {
          name: "小明",
          chinese: 105,
          math: 125,
          english: 124,
          physics: 101,
          chemistry: 77,
          biology: 73
        },
        {
          name: "李明",
          chinese: 102,
          math: 135,
          english: 118,
          physics: 99,
          chemistry: 67,
          biology: 72
        },
        {
          name: "韩梅",
          chinese: 100,
          math: 105,
          english: 109,
          physics: 100,
          chemistry: 93,
          biology: 78
        }
      ].map((item: { [key: string]: string | number }) => {
        item.summary = (
          Object.values(item).filter(value => typeof value === "number") as number[]
        ).reduce((acc, value) => acc + value, 0)
        return item
      })
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,W=b({data(){return{students:[{name:"张三",chinese:110,math:145,english:136,physics:108,chemistry:97,biology:72},{name:"李四",chinese:114,math:125,english:132,physics:101,chemistry:94,biology:76},{name:"王五",chinese:105,math:132,english:124,physics:90,chemistry:87,biology:78},{name:"小丽",chinese:96,math:115,english:106,physics:98,chemistry:91,biology:70},{name:"小红",chinese:112,math:135,english:113,physics:98,chemistry:87,biology:76},{name:"小明",chinese:105,math:125,english:124,physics:101,chemistry:77,biology:73},{name:"李明",chinese:102,math:135,english:118,physics:99,chemistry:67,biology:72},{name:"韩梅",chinese:100,math:105,english:109,physics:100,chemistry:93,biology:78}].map(t=>(t.summary=Object.values(t).filter(i=>typeof i=="number").reduce((i,l)=>i+l,0),t))}},methods:{getAverages({data:t,columns:i}){const l=Array(i.length).fill(0);return t.forEach(s=>{i.forEach((m,r)=>{if(r==0&&(l[r]="平均分"),typeof l[r]!="number")return;const n=Number(s[m.props.prop]);if(n.toString()==="NaN"){l[r]="N/A";return}l[r]+=n})}),l.map(s=>typeof s!="number"?s:(s/t.length).toFixed(2))}}}),X={style:{height:"320px",margin:"0 0 40px"}},Z={style:{height:"320px"}};function ee(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable");return p(),w(C,null,[u("div",X,[e(a,{data:t.students,summary:""},{default:o(()=>[e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:150,title:"语文",prop:"chinese"}),e(n,{width:150,title:"数学",prop:"math"}),e(n,{width:150,title:"英语",prop:"english"}),e(n,{width:150,title:"物理",prop:"physics"}),e(n,{width:150,title:"化学",prop:"chemistry"}),e(n,{width:150,title:"生物",prop:"biology"}),e(n,{width:150,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data"])]),u("div",Z,[e(a,{data:t.students,border:"",summary:"","summary-method":t.getAverages},{default:o(()=>[e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:150,title:"语文",prop:"chinese"}),e(n,{width:150,title:"数学",prop:"math"}),e(n,{width:150,title:"英语",prop:"english"}),e(n,{width:150,title:"物理",prop:"physics"}),e(n,{width:150,title:"化学",prop:"chemistry"}),e(n,{width:150,title:"生物",prop:"biology"}),e(n,{width:150,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data","summary-method"])])],64)}const ne=Y(W,[["render",ee]]),te=`<template>
  <div style="height: 320px; margin: 0 0 40px">
    <YuumiTable :data="students" summary>
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="150" title="语文" prop="chinese" />
      <YuumiTableColumn :width="150" title="数学" prop="math" />
      <YuumiTableColumn :width="150" title="英语" prop="english" />
      <YuumiTableColumn :width="150" title="物理" prop="physics" />
      <YuumiTableColumn :width="150" title="化学" prop="chemistry" />
      <YuumiTableColumn :width="150" title="生物" prop="biology" />
      <YuumiTableColumn :width="150" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>

  <div style="height: 320px">
    <YuumiTable :data="students" border summary :summary-method="getAverages">
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="150" title="语文" prop="chinese" />
      <YuumiTableColumn :width="150" title="数学" prop="math" />
      <YuumiTableColumn :width="150" title="英语" prop="english" />
      <YuumiTableColumn :width="150" title="物理" prop="physics" />
      <YuumiTableColumn :width="150" title="化学" prop="chemistry" />
      <YuumiTableColumn :width="150" title="生物" prop="biology" />
      <YuumiTableColumn :width="150" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: [
        {
          name: "张三",
          chinese: 110,
          math: 145,
          english: 136,
          physics: 108,
          chemistry: 97,
          biology: 72
        },
        {
          name: "李四",
          chinese: 114,
          math: 125,
          english: 132,
          physics: 101,
          chemistry: 94,
          biology: 76
        },
        {
          name: "王五",
          chinese: 105,
          math: 132,
          english: 124,
          physics: 90,
          chemistry: 87,
          biology: 78
        },
        {
          name: "小丽",
          chinese: 96,
          math: 115,
          english: 106,
          physics: 98,
          chemistry: 91,
          biology: 70
        },
        {
          name: "小红",
          chinese: 112,
          math: 135,
          english: 113,
          physics: 98,
          chemistry: 87,
          biology: 76
        },
        {
          name: "小明",
          chinese: 105,
          math: 125,
          english: 124,
          physics: 101,
          chemistry: 77,
          biology: 73
        },
        {
          name: "李明",
          chinese: 102,
          math: 135,
          english: 118,
          physics: 99,
          chemistry: 67,
          biology: 72
        },
        {
          name: "韩梅",
          chinese: 100,
          math: 105,
          english: 109,
          physics: 100,
          chemistry: 93,
          biology: 78
        }
      ].map((item: { [key: string]: string | number }) => {
        item.summary = (
          Object.values(item).filter(value => typeof value === "number") as number[]
        ).reduce((acc, value) => acc + value, 0)
        return item
      })
    }
  },
  methods: {
    getAverages({ data, columns }: any) {
      const sum = Array(columns.length).fill(0)

      data.forEach((row: any) => {
        columns.forEach((column: any, index: number) => {
          if (index == 0) sum[index] = "平均分"

          if (typeof sum[index] !== "number") return

          const itemValue = Number(row[column.props.prop])
          if (itemValue.toString() === "NaN") {
            sum[index] = "N/A"
            return
          }

          sum[index] += itemValue
        })
      })

      return sum.map(item => {
        if (typeof item !== "number") return item
        return (item / data.length).toFixed(2)
      })
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,ie=b({data(){return{students:[{name:"张三",chinese:110,math:145,english:136,physics:108,chemistry:97,biology:72},{name:"李四",chinese:114,math:125,english:132,physics:101,chemistry:94,biology:76},{name:"王五",chinese:105,math:132,english:124,physics:90,chemistry:87,biology:78},{name:"小丽",chinese:96,math:115,english:106,physics:98,chemistry:91,biology:70},{name:"小红",chinese:112,math:135,english:113,physics:98,chemistry:87,biology:76},{name:"小明",chinese:105,math:125,english:124,physics:101,chemistry:77,biology:73},{name:"李明",chinese:102,math:135,english:118,physics:99,chemistry:67,biology:72},{name:"韩梅",chinese:100,math:105,english:109,physics:100,chemistry:93,biology:78}].map(t=>(t.summary=Object.values(t).filter(i=>typeof i=="number").reduce((i,l)=>i+l,0),t))}},methods:{getAverages({data:t,columns:i}){const l=Array(i.length).fill(0);return t.forEach(s=>{i.forEach((m,r)=>{if(r==0&&(l[r]="平均分"),typeof l[r]!="number")return;const n=Number(s[m.props.prop]);if(n.toString()==="NaN"){l[r]="N/A";return}l[r]+=n})}),l.map(s=>typeof s!="number"?s:(s/t.length).toFixed(2))},toggleRowsSelected(t){this.$refs.table.toggleRowsSelection(this.students.slice(1,3),t)},getSelections(){const t=this.$refs.table.selections;console.log(t)},logSelectionEventDetail(...t){console.log(t)}}}),se={style:{height:"320px",margin:"0 0 10px"}};function le(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable"),c=h("YuumiButton");return p(),w(C,null,[u("div",se,[e(a,{ref:"table",data:t.students,summary:"",onSelect:i[0]||(i[0]=y=>t.logSelectionEventDetail(y,"select")),onSelectAll:i[1]||(i[1]=y=>t.logSelectionEventDetail(y,"selectAll")),onSelectionChange:i[2]||(i[2]=y=>t.logSelectionEventDetail(y,"selectionChange"))},{default:o(()=>[e(n,{width:45,type:"selection",fixed:"left"}),e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:150,title:"语文",prop:"chinese"}),e(n,{width:150,title:"数学",prop:"math"}),e(n,{width:150,title:"英语",prop:"english"}),e(n,{width:150,title:"物理",prop:"physics"}),e(n,{width:150,title:"化学",prop:"chemistry"}),e(n,{width:150,title:"生物",prop:"biology"}),e(n,{width:150,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data"])]),u("div",null,[e(c,{style:{margin:"0 10px 10px 0"},onClick:i[3]||(i[3]=y=>t.toggleRowsSelected(!0))},{default:o(()=>[...i[5]||(i[5]=[d(" 设置第二和第三行选中 ",-1)])]),_:1}),e(c,{style:{margin:"0 10px 10px 0"},onClick:i[4]||(i[4]=y=>t.toggleRowsSelected(!1))},{default:o(()=>[...i[6]||(i[6]=[d(" 取消第二和第三行选中 ",-1)])]),_:1}),e(c,{style:{margin:"0 10px 10px 0"},onClick:t.getSelections},{default:o(()=>[...i[7]||(i[7]=[d(" 获取选中的行 ",-1)])]),_:1},8,["onClick"])])],64)}const ue=Y(ie,[["render",le]]),oe=`<template>
  <div style="height: 320px; margin: 0 0 10px">
    <YuumiTable
      ref="table"
      :data="students"
      summary
      @select="logSelectionEventDetail($event, 'select')"
      @selectAll="logSelectionEventDetail($event, 'selectAll')"
      @selectionChange="logSelectionEventDetail($event, 'selectionChange')"
    >
      <YuumiTableColumn :width="45" type="selection" fixed="left" />
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="150" title="语文" prop="chinese" />
      <YuumiTableColumn :width="150" title="数学" prop="math" />
      <YuumiTableColumn :width="150" title="英语" prop="english" />
      <YuumiTableColumn :width="150" title="物理" prop="physics" />
      <YuumiTableColumn :width="150" title="化学" prop="chemistry" />
      <YuumiTableColumn :width="150" title="生物" prop="biology" />
      <YuumiTableColumn :width="150" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>

  <div>
    <YuumiButton style="margin: 0 10px 10px 0" @click="toggleRowsSelected(true)">
      设置第二和第三行选中
    </YuumiButton>
    <YuumiButton style="margin: 0 10px 10px 0" @click="toggleRowsSelected(false)">
      取消第二和第三行选中
    </YuumiButton>
    <YuumiButton style="margin: 0 10px 10px 0" @click="getSelections"> 获取选中的行 </YuumiButton>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: [
        {
          name: "张三",
          chinese: 110,
          math: 145,
          english: 136,
          physics: 108,
          chemistry: 97,
          biology: 72
        },
        {
          name: "李四",
          chinese: 114,
          math: 125,
          english: 132,
          physics: 101,
          chemistry: 94,
          biology: 76
        },
        {
          name: "王五",
          chinese: 105,
          math: 132,
          english: 124,
          physics: 90,
          chemistry: 87,
          biology: 78
        },
        {
          name: "小丽",
          chinese: 96,
          math: 115,
          english: 106,
          physics: 98,
          chemistry: 91,
          biology: 70
        },
        {
          name: "小红",
          chinese: 112,
          math: 135,
          english: 113,
          physics: 98,
          chemistry: 87,
          biology: 76
        },
        {
          name: "小明",
          chinese: 105,
          math: 125,
          english: 124,
          physics: 101,
          chemistry: 77,
          biology: 73
        },
        {
          name: "李明",
          chinese: 102,
          math: 135,
          english: 118,
          physics: 99,
          chemistry: 67,
          biology: 72
        },
        {
          name: "韩梅",
          chinese: 100,
          math: 105,
          english: 109,
          physics: 100,
          chemistry: 93,
          biology: 78
        }
      ].map((item: { [key: string]: string | number }) => {
        item.summary = (
          Object.values(item).filter(value => typeof value === "number") as number[]
        ).reduce((acc, value) => acc + value, 0)
        return item
      })
    }
  },
  methods: {
    getAverages({ data, columns }: any) {
      const sum = Array(columns.length).fill(0)

      data.forEach((row: any) => {
        columns.forEach((column: any, index: number) => {
          if (index == 0) sum[index] = "平均分"

          if (typeof sum[index] !== "number") return

          const itemValue = Number(row[column.props.prop])
          if (itemValue.toString() === "NaN") {
            sum[index] = "N/A"
            return
          }

          sum[index] += itemValue
        })
      })

      return sum.map(item => {
        if (typeof item !== "number") return item
        return (item / data.length).toFixed(2)
      })
    },

    toggleRowsSelected(value: boolean) {
      (this.$refs.table as any).toggleRowsSelection(this.students.slice(1, 3), value)
    },

    getSelections() {
      const selections = (this.$refs.table as any).selections
      console.log(selections)
    },
    logSelectionEventDetail(...args: any[]) {
      console.log(args)
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,me=b({data(){return{students:[]}}}),ae={style:{margin:"0 0 40px"}};function re(t,i,l,s,m,r){const n=h("YuumiTableColumn"),a=h("YuumiTable");return p(),w(C,null,[u("div",ae,[e(a,{data:t.students},{default:o(()=>[e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:120,title:"语文",prop:"chinese"}),e(n,{width:120,title:"数学",prop:"math"}),e(n,{width:120,title:"英语",prop:"english"}),e(n,{width:120,title:"物理",prop:"physics"}),e(n,{width:120,title:"化学",prop:"chemistry"}),e(n,{width:120,title:"生物",prop:"biology"}),e(n,{width:120,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data"])]),u("div",null,[e(a,{data:t.students,"empty-placeholder":"这是一个自定义提示",border:""},{default:o(()=>[e(n,{title:"姓名",prop:"name",fixed:"left"}),e(n,{width:120,title:"语文",prop:"chinese"}),e(n,{width:120,title:"数学",prop:"math"}),e(n,{width:120,title:"英语",prop:"english"}),e(n,{width:120,title:"总分",prop:"summary",fixed:"right",align:"center"})]),_:1},8,["data"])])],64)}const he=Y(me,[["render",re]]),pe=`<template>
  <div style="margin: 0 0 40px">
    <YuumiTable :data="students">
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="120" title="语文" prop="chinese" />
      <YuumiTableColumn :width="120" title="数学" prop="math" />
      <YuumiTableColumn :width="120" title="英语" prop="english" />
      <YuumiTableColumn :width="120" title="物理" prop="physics" />
      <YuumiTableColumn :width="120" title="化学" prop="chemistry" />
      <YuumiTableColumn :width="120" title="生物" prop="biology" />
      <YuumiTableColumn :width="120" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>

  <div>
    <YuumiTable :data="students" empty-placeholder="这是一个自定义提示" border>
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="120" title="语文" prop="chinese" />
      <YuumiTableColumn :width="120" title="数学" prop="math" />
      <YuumiTableColumn :width="120" title="英语" prop="english" />
      <YuumiTableColumn :width="120" title="总分" prop="summary" fixed="right" align="center" />
    </YuumiTable>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: []
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,ce=b({data(){return{students:[{name:"张三",chinese:110,math:145,english:136,physics:108,chemistry:97,biology:72},{name:"李四",chinese:114,math:125,english:132,physics:101,chemistry:94,biology:76},{name:"王五",chinese:105,math:132,english:124,physics:90,chemistry:87,biology:78},{name:"小丽",chinese:96,math:115,english:106,physics:98,chemistry:91,biology:70},{name:"小红",chinese:112,math:135,english:113,physics:98,chemistry:87,biology:76},{name:"小明",chinese:105,math:125,english:124,physics:101,chemistry:77,biology:73},{name:"李明",chinese:102,math:135,english:118,physics:99,chemistry:67,biology:72},{name:"韩梅",chinese:100,math:105,english:109,physics:100,chemistry:93,biology:78}],onlyShowMain:!1,showSummary:!0}},computed:{studentScore(){return this.students.map(t=>{const i=Object.entries(t).filter(l=>typeof l[1]=="number");return t.summary=i.reduce((l,[s,m])=>this.onlyShowMain?/chinese|math|english/.test(s)?l+m:l:/summary/.test(s)?l:l+m,0),t})}},methods:{getAverages({data:t,columns:i}){const l=Array(i.length).fill(0);return t.forEach(s=>{i.forEach((m,r)=>{if(r==0&&(l[r]="平均分"),typeof l[r]!="number")return;const n=Number(s[m.props.prop]);if(n.toString()==="NaN"){l[r]="";return}l[r]+=n})}),l.map(s=>typeof s!="number"?s:(s/t.length).toFixed(2))}}}),de={style:{margin:"0 10px 10px 0",display:"flex","align-items":"center"}},ye={style:{height:"530px"}};function ge(t,i,l,s,m,r){const n=h("YuumiSwitch"),a=h("YuumiTableColumn"),c=h("YuumiIcon"),y=h("YuumiTable");return p(),w(C,null,[u("div",de,[i[2]||(i[2]=u("span",null,"只显示主科",-1)),e(n,{modelValue:t.onlyShowMain,"onUpdate:modelValue":i[0]||(i[0]=g=>t.onlyShowMain=g),size:"sm"},null,8,["modelValue"]),i[3]||(i[3]=u("span",{style:{"margin-left":"20px"}},"显示总计",-1)),e(n,{modelValue:t.showSummary,"onUpdate:modelValue":i[1]||(i[1]=g=>t.showSummary=g),size:"sm"},null,8,["modelValue"])]),u("div",ye,[e(y,{data:t.studentScore,border:"",summary:"","summary-method":t.getAverages},{default:o(()=>[e(a,{title:"姓名",prop:"name",fixed:"left"}),e(a,{width:150,title:"语文",prop:"chinese"}),e(a,{width:150,title:"数学",prop:"math"}),e(a,{width:150,title:"英语",prop:"english"}),t.onlyShowMain?x("",!0):(p(),w(C,{key:0},[e(a,{width:150,title:"物理",prop:"physics"}),e(a,{width:150,title:"化学",prop:"chemistry"}),e(a,{width:150,title:"生物",prop:"biology"})],64)),t.showSummary?(p(),T(a,{key:1,width:150,title:"总分",prop:"summary",fixed:"right",align:"center"},{header:o(({props:g})=>[u("span",null,_(g.title)+"(班级)",1)]),default:o(({row:g,rowIndex:v,props:D,content:B})=>[u("div",null,"index: "+_(v),1),u("div",null,"value: "+_(g[D.prop]),1),B>640?(p(),T(c,{key:0,icon:"flat-praise",style:{color:"green"}})):x("",!0)]),footer:o(({props:g,value:v})=>[d(" 班级"+_(g.title)+" ",1),u("span",null,_(v),1)]),_:1})):x("",!0)]),_:1},8,["data","summary-method"])])],64)}const be=Y(ce,[["render",ge]]),fe=`<template>
  <div style="margin: 0 10px 10px 0; display: flex; align-items: center">
    <span>只显示主科</span>
    <YuumiSwitch v-model="onlyShowMain" size="sm" />

    <span style="margin-left: 20px">显示总计</span>
    <YuumiSwitch v-model="showSummary" size="sm" />
  </div>
  <div style="height: 530px">
    <YuumiTable :data="studentScore" border summary :summary-method="getAverages">
      <YuumiTableColumn title="姓名" prop="name" fixed="left" />
      <YuumiTableColumn :width="150" title="语文" prop="chinese" />
      <YuumiTableColumn :width="150" title="数学" prop="math" />
      <YuumiTableColumn :width="150" title="英语" prop="english" />

      <template v-if="!onlyShowMain">
        <YuumiTableColumn :width="150" title="物理" prop="physics" />
        <YuumiTableColumn :width="150" title="化学" prop="chemistry" />
        <YuumiTableColumn :width="150" title="生物" prop="biology" />
      </template>

      <template v-if="showSummary">
        <YuumiTableColumn :width="150" title="总分" prop="summary" fixed="right" align="center">
          <template #header="{ props }">
            <span>{{ props.title }}(班级)</span>
          </template>

          <template #default="{ row, rowIndex, props, content }">
            <div>index: {{ rowIndex }}</div>
            <div>value: {{ row[props.prop] }}</div>
            <YuumiIcon v-if="content > 640" icon="flat-praise" style="color: green" />
          </template>

          <template #footer="{ props, value }">
            班级{{ props.title }} <span>{{ value }}</span>
          </template>
        </YuumiTableColumn>
      </template>
    </YuumiTable>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue"

export default defineComponent({
  data() {
    return {
      students: [
        {
          name: "张三",
          chinese: 110,
          math: 145,
          english: 136,
          physics: 108,
          chemistry: 97,
          biology: 72
        },
        {
          name: "李四",
          chinese: 114,
          math: 125,
          english: 132,
          physics: 101,
          chemistry: 94,
          biology: 76
        },
        {
          name: "王五",
          chinese: 105,
          math: 132,
          english: 124,
          physics: 90,
          chemistry: 87,
          biology: 78
        },
        {
          name: "小丽",
          chinese: 96,
          math: 115,
          english: 106,
          physics: 98,
          chemistry: 91,
          biology: 70
        },
        {
          name: "小红",
          chinese: 112,
          math: 135,
          english: 113,
          physics: 98,
          chemistry: 87,
          biology: 76
        },
        {
          name: "小明",
          chinese: 105,
          math: 125,
          english: 124,
          physics: 101,
          chemistry: 77,
          biology: 73
        },
        {
          name: "李明",
          chinese: 102,
          math: 135,
          english: 118,
          physics: 99,
          chemistry: 67,
          biology: 72
        },
        {
          name: "韩梅",
          chinese: 100,
          math: 105,
          english: 109,
          physics: 100,
          chemistry: 93,
          biology: 78
        }
      ],
      onlyShowMain: false,
      showSummary: true
    }
  },
  computed: {
    studentScore(): any[] {
      return this.students.map((item: { [key: string]: string | number }) => {
        const projects = Object.entries(item).filter(entry => typeof entry[1] === "number") as [
          string,
          number
        ][]
        item.summary = projects.reduce((acc, [key, value]) => {
          if (this.onlyShowMain) {
            return /chinese|math|english/.test(key) ? acc + value : acc
          } else {
            return /summary/.test(key) ? acc : acc + value
          }
        }, 0)

        return item
      })
    }
  },
  methods: {
    getAverages({ data, columns }: any) {
      const sum: (number | string)[] = Array(columns.length).fill(0)

      data.forEach((row: any) => {
        columns.forEach((column: any, index: number) => {
          if (index == 0) sum[index] = "平均分"

          if (typeof sum[index] !== "number") return

          const itemValue = Number(row[column.props.prop])

          if (itemValue.toString() === "NaN") {
            sum[index] = ""
            return
          }

          (sum[index] as number) += itemValue
        })
      })

      return sum.map(item => {
        if (typeof item !== "number") return item
        return (item / data.length).toFixed(2)
      })
    }
  }
})
<\/script>

<style lang="scss" scoped></style>
`,we={class:"markdown-body"},Ce={},Te="",_e=b({__name:"index",setup(t,{expose:i}){return i({frontmatter:{},excerpt:void 0}),(l,s)=>{const m=h("example-preview");return p(),w("div",we,[s[0]||(s[0]=u("h3",null,"基本用法",-1)),e(m,{code:f(A)},{default:o(()=>[e(N)]),_:1},8,["code"]),s[1]||(s[1]=u("h3",null,"斑马线",-1)),e(m,{code:f(R)},{default:o(()=>[e(V)]),_:1},8,["code"]),s[2]||(s[2]=u("h3",null,"紧凑程度",-1)),e(m,{code:f(M)},{default:o(()=>[e(j)]),_:1},8,["code"]),s[3]||(s[3]=u("h3",null,"自定义样式",-1)),s[4]||(s[4]=u("p",null,[d("通过 "),u("code",{class:""},"rowClassName"),d(" 和 "),u("code",{class:""},"cellClassName"),d(" 实现自定义样式。")],-1)),e(m,{code:f(U)},{default:o(()=>[e(G)]),_:1},8,["code"]),s[5]||(s[5]=u("h3",null,"浮动头 和 浮动列",-1)),e(m,{code:f(Q)},{default:o(()=>[e(P)]),_:1},8,["code"]),s[6]||(s[6]=u("h3",null,"总结栏",-1)),s[7]||(s[7]=u("p",null,[d("通过 "),u("code",{class:""},"summary"),d(" 和 "),u("code",{class:""},"summary-method"),d(" 实现总结栏。")],-1)),e(m,{code:f(te)},{default:o(()=>[e(ne)]),_:1},8,["code"]),s[8]||(s[8]=u("h3",null,"多选",-1)),e(m,{code:f(oe)},{default:o(()=>[e(ue)]),_:1},8,["code"]),s[9]||(s[9]=u("h3",null,"空表格",-1)),e(m,{code:f(pe)},{default:o(()=>[e(he)]),_:1},8,["code"]),s[10]||(s[10]=u("h3",null,"使用插槽实现更多",-1)),e(m,{code:f(fe)},{default:o(()=>[e(be)]),_:1},8,["code"])])}}});export{_e as default,Te as excerpt,Ce as frontmatter};
