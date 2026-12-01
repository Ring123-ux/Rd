(()=>{var $t=(i,t,e,n,s,r,o={})=>({id:i,name:t,cat:e,w:n,d:s,h:r,color:"#bda17c",tag:"\u65B0\u751F\u6D3B\u7684\u5C0F\u7EC6\u8282",solid:!0,...o}),Tu=[$t("stairs","\u901A\u5F80\u697C\u4E0A\u7684\u6728\u697C\u68AF","architecture",1,3,3.15,{tag:"\u81EA\u52A8\u8FDE\u63A5\u4E0A\u5C42 \xB7 \u7559\u51FA\u697C\u68AF\u6D1E\u53E3"}),$t("bench","\u82B1\u56ED\u957F\u6905","outdoor",1.45,.5,.8,{color:"#99aa87",tag:"\u5750\u7740\u7B49\u4E00\u9635\u98CE"}),$t("picnic","\u5EAD\u9662\u91CE\u9910\u684C","outdoor",1.65,1.3,.78,{surface:.78,tag:"\u628A\u665A\u9910\u642C\u5230\u82B1\u56ED"}),$t("swing","\u85E4\u6728\u79CB\u5343","outdoor",1.6,1.1,2.1,{color:"#b8b693",interact:"swing",tag:"\u8F7B\u8F7B\u8361\u8D77\u6765"}),$t("pergola","\u5F00\u82B1\u7684\u6728\u51C9\u68DA","outdoor",2.2,2.2,2.5,{solid:!1,layer:"canopy",tag:"\u82B1\u4E0E\u9633\u5149\u7684\u5C4B\u9876"}),$t("greenhouse","\u73BB\u7483\u82B1\u623F","outdoor",2.1,1.8,2.25,{tag:"\u4E00\u5EA7\u900F\u660E\u7684\u5C0F\u68EE\u6797"}),$t("planter","\u957F\u6761\u82B1\u7BB1","outdoor",1.2,.4,.55,{color:"#b58f70",tag:"\u6CBF\u7740\u9633\u53F0\u5F00\u82B1"}),$t("pond","\u7761\u83B2\u5C0F\u6C60\u5858","outdoor",1.7,1.25,.12,{color:"#98c1b2",interact:"water",tag:"\u6C34\u9762\u4E0A\u7684\u4E00\u70B9\u6D9F\u6F2A"}),$t("fountain","\u5C0F\u9E1F\u55B7\u6CC9","outdoor",.85,.85,.85,{color:"#c6c5af",interact:"water",tag:"\u542C\u5F97\u89C1\u7684\u6E05\u51C9"}),$t("parasol","\u5348\u540E\u906E\u9633\u4F1E","outdoor",1.6,1.6,2.25,{color:"#e4d3ab",solid:!1,layer:"canopy",tag:"\u7559\u4E00\u5C0F\u5757\u9634\u51C9"}),$t("gardenlamp","\u5EAD\u9662\u8424\u706B\u706F","outdoor",.25,.25,.85,{color:"#aaa27d",interact:"lamp",tag:"\u6CBF\u7740\u5C0F\u8DEF\u4EAE\u8D77\u6765"}),$t("hydrangea","\u7EE3\u7403\u82B1\u4E1B","green",.6,.6,.75,{color:"#bac0b1",tag:"\u8F6F\u8F6F\u7684\u84DD\u7D2B\u82B1\u56E2"}),$t("lemon","\u67E0\u6AAC\u5C0F\u6811","green",.65,.65,1.4,{color:"#c4a582",tag:"\u628A\u590F\u5929\u79CD\u5728\u5BB6\u91CC"}),$t("trellis","\u722C\u85E4\u82B1\u67B6","outdoor",1.15,.22,1.65,{tag:"\u7EFF\u610F\u5F80\u9AD8\u5904\u751F\u957F"}),$t("fence","\u6728\u8D28\u5C0F\u56F4\u680F","outdoor",1,.15,.8,{tag:"\u4E3A\u82B1\u56ED\u753B\u4E00\u6761\u8FB9\u754C"}),$t("bicycle","\u8584\u8377\u8272\u81EA\u884C\u8F66","outdoor",1.45,.4,.88,{color:"#9db9a5",tag:"\u60F3\u51FA\u53BB\u515C\u4E00\u5708"}),$t("mailbox","\u95E8\u53E3\u7684\u5C0F\u4FE1\u7BB1","outdoor",.35,.35,1.1,{color:"#bb9f89",interact:"letter",tag:"\u4ECA\u5929\u4E5F\u6709\u4E00\u5C01\u6765\u4FE1"}),$t("hammock","\u6811\u836B\u540A\u5E8A","outdoor",1.7,.8,.9,{color:"#d8cfaa",interact:"swing",tag:"\u8F7B\u8F7B\u6447\u4E00\u4E2A\u5348\u89C9"}),$t("barbecue","\u5C0F\u5C0F\u70E7\u70E4\u67B6","outdoor",.8,.5,.82,{color:"#778775",interact:"fire",tag:"\u5468\u672B\u7684\u9999\u6C14"}),$t("firepit","\u661F\u7A7A\u7BDD\u706B\u76C6","outdoor",.9,.9,.42,{color:"#9d8c75",interact:"fire",tag:"\u591C\u91CC\u7684\u6696\u610F"}),$t("easel","\u7A97\u8FB9\u753B\u67B6","study",.6,.5,1.35,{tag:"\u753B\u4E0B\u773C\u524D\u7684\u98CE\u666F"}),$t("recordplayer","\u6162\u65F6\u5149\u5531\u7247\u673A","objects",.45,.35,.22,{color:"#b2aa8d",small:!0,solid:!1,interact:"radio",tag:"\u8BA9\u65E7\u5531\u7247\u8F6C\u8D77\u6765"}),$t("laptop","\u4E00\u53F0\u5C0F\u7535\u8111","objects",.4,.28,.3,{color:"#b5bfb9",small:!0,solid:!1,interact:"screen",tag:"\u7075\u611F\u548C\u5DE5\u4F5C\u90FD\u5B89\u653E\u597D"}),$t("fireplace","\u51AC\u65E5\u58C1\u7089","living",1.2,.4,1.18,{color:"#dfd2bd",interact:"fire",tag:"\u4E00\u6574\u4E2A\u51AC\u5929\u7684\u6E29\u6696"}),$t("futon","\u69BB\u69BB\u7C73\u8F6F\u5E8A","bedroom",1.35,1.95,.32,{color:"#c3c4a0",tag:"\u65E5\u5F0F\u597D\u68A6"}),$t("lowtable","\u65E5\u5F0F\u77EE\u8336\u684C","living",1.1,.65,.34,{surface:.34,tag:"\u628A\u65E5\u5B50\u6CE1\u8FDB\u8336\u91CC"}),$t("zabuton","\u4E00\u679A\u68C9\u9EBB\u5750\u57AB","living",.5,.5,.1,{color:"#9eac94",tag:"\u968F\u610F\u5750\u4E0B\u804A\u804A\u5929"}),$t("shoji","\u6728\u683C\u79FB\u95E8\u5C4F\u98CE","architecture",1.35,.15,1.95,{color:"#cbb58d",tag:"\u5149\u5F71\u900F\u8FC7\u7EB8\u7A97"}),$t("tatami","\u7F16\u7EC7\u69BB\u69BB\u7C73","living",1.8,.9,.025,{color:"#bfc39d",solid:!1,layer:"rug",tag:"\u628A\u5730\u9762\u94FA\u6210\u5B89\u9759"}),$t("island","\u53A8\u623F\u4E2D\u5C9B\u53F0","kitchen",1.4,.78,.9,{surface:.92,tag:"\u4ECE\u5BB9\u51C6\u5907\u4E00\u987F\u996D"}),$t("toilet","\u5976\u6CB9\u5C0F\u9A6C\u6876","kitchen",.5,.7,.72,{color:"#eee9da",tag:"\u6D74\u5BA4\u4E5F\u8981\u5B8C\u6574"}),$t("shower","\u73BB\u7483\u6DCB\u6D74\u95F4","kitchen",.85,.85,1.9,{color:"#b9cdc5",interact:"water",tag:"\u6D17\u53BB\u4E00\u5929\u7684\u75B2\u60EB"}),$t("dresser","\u5C0F\u5C0F\u68B3\u5986\u53F0","bedroom",1.1,.45,1.28,{surface:.73,interact:"drawer",tag:"\u8BA4\u771F\u5BF9\u5F85\u6BCF\u4E2A\u6E05\u6668"}),$t("washer","\u5706\u7A97\u6D17\u8863\u673A","kitchen",.6,.6,.82,{color:"#e0ded1",interact:"washer",tag:"\u6D17\u597D\u667E\u4E00\u6574\u4E2A\u6674\u5929"}),$t("walllamp","\u9EC4\u94DC\u58C1\u706F","objects",.24,.15,.4,{color:"#c7b18b",mount:"wall",solid:!1,interact:"lamp",tag:"\u5899\u4E0A\u7684\u5C0F\u5149\u6591"}),$t("succulent","\u4E00\u7EC4\u591A\u8089\u670B\u53CB","green",.32,.23,.25,{color:"#c9b29a",small:!0,solid:!1,tag:"\u5C0F\u5C0F\u7684\uFF0C\u4E5F\u5F88\u70ED\u95F9"}),$t("teaset","\u4E00\u5957\u5348\u540E\u8336\u5177","objects",.4,.3,.2,{color:"#b9c9b5",small:!0,solid:!1,interact:"tea",tag:"\u4E24\u4E2A\u4EBA\u7684\u6162\u65F6\u5149"}),$t("bread","\u521A\u51FA\u7089\u7684\u9762\u5305","objects",.3,.22,.12,{color:"#d0a36d",small:!0,solid:!1,tag:"\u65E5\u5E38\u91CC\u7684\u4E00\u70B9\u9999\u751C"}),$t("basket","\u85E4\u7F16\u6536\u7EB3\u7BEE","objects",.4,.35,.32,{color:"#c6ad85",tag:"\u559C\u6B22\u7684\u5C0F\u7269\u90FD\u6536\u597D"}),$t("vase","\u4E00\u679D\u82B1\u7684\u82B1\u74F6","green",.23,.23,.42,{color:"#c6b8bf",small:!0,solid:!1,tag:"\u4E0D\u7528\u5F88\u591A\uFF0C\u4E5F\u5F88\u7F8E"})];var Eu=["#9aa886","#d7c5a1","#d5a694","#a5bbc0","#c4b5cb","#f0ead8","#7d8a73","#bd8f60"],Au=["#eee6d4","#c8d5bf","#d8bfae","#c8dce0","#d9cfe0","#eddba7"],ts=[{id:"oak",name:"\u539F\u6728\u5730\u677F",a:"#c7a279",b:"#b78e65"},{id:"honey",name:"\u8702\u871C\u6728\u8272",a:"#b78857",b:"#c99865"},{id:"white",name:"\u5976\u6CB9\u6A61\u6728",a:"#ddd3b5",b:"#cdbf9e"},{id:"tile",name:"\u8584\u8377\u65B9\u7816",a:"#d7ded2",b:"#a5b9a5"},{id:"rose",name:"\u9676\u571F\u68CB\u76D8",a:"#d5b5a1",b:"#eee1cd"},{id:"dark",name:"\u80E1\u6843\u6728\u7EB9",a:"#82684f",b:"#967957"}],pc=[["all","\u5168\u90E8"],["living","\u8D77\u5C45"],["bedroom","\u5367\u5BA4"],["study","\u4E66\u623F"],["green","\u7EFF\u610F"],["objects","\u5C0F\u7269"],["kitchen","\u53A8\u536B"]],ne=(i,t,e,n,s,r,o={})=>({id:i,name:t,cat:e,w:n,d:s,h:r,color:"#c1a078",tag:"\u6E29\u6DA6\u6728\u4F5C",solid:!0,...o}),br=[ne("sofa","\u82D4\u7EFF\u53CC\u4EBA\u6C99\u53D1","living",2.1,.88,.92,{color:"#99a785",tag:"\u67D4\u8F6F\u68C9\u9EBB"}),ne("armchair","\u5348\u540E\u9605\u8BFB\u6905","living",.86,.86,.94,{color:"#d5b59a",tag:"\u5B89\u9759\u89D2\u843D"}),ne("coffee","\u5706\u89D2\u8336\u51E0","living",1.3,.7,.48,{surface:.48,tag:"\u653E\u4E00\u676F\u70ED\u8336"}),ne("roundtable","\u5C0F\u5706\u9910\u684C","living",1.2,1.2,.8,{surface:.8,tag:"\u4E24\u4E2A\u4EBA\u7684\u665A\u9910"}),ne("console","\u85E4\u7F16\u8FB9\u67DC","living",1.4,.42,.75,{surface:.75,interact:"drawer",tag:"\u6536\u7EB3\u5C0F\u79D8\u5BC6"}),ne("rug","\u624B\u7EC7\u65B9\u5730\u6BEF","living",2.45,1.8,.025,{color:"#d6bd91",solid:!1,layer:"rug",tag:"\u7ED9\u811A\u6B65\u4E00\u70B9\u6E29\u67D4"}),ne("roundrug","\u4E91\u6735\u5706\u5730\u6BEF","living",1.65,1.65,.025,{color:"#a6b9ae",solid:!1,layer:"rug",tag:"\u67D4\u8F6F\u7684\u5706\u5FC3"}),ne("floorlamp","\u8611\u83C7\u843D\u5730\u706F","living",.38,.38,1.55,{color:"#d8c69f",interact:"lamp",tag:"\u4E00\u76CF\u6696\u5149"}),ne("bed","\u68EE\u6797\u597D\u68A6\u5E8A","bedroom",1.62,2.22,.9,{color:"#9ead86",tag:"\u628A\u665A\u5B89\u7559\u7ED9\u81EA\u5DF1"}),ne("nightstand","\u5E8A\u5934\u5C0F\u67DC","bedroom",.6,.52,.58,{surface:.58,interact:"drawer",tag:"\u7761\u524D\u7684\u966A\u4F34"}),ne("wardrobe","\u767E\u53F6\u8863\u6A71","bedroom",1.2,.6,1.95,{interact:"door",tag:"\u88C5\u4E0B\u56DB\u5B63"}),ne("catbed","\u5976\u7CD6\u7684\u5C0F\u7A9D","bedroom",.7,.62,.22,{color:"#c9ad91",tag:"\u732B\u54AA\u4E13\u5C5E"}),ne("desk","\u6A61\u6728\u5199\u5B57\u53F0","study",1.55,.7,.79,{surface:.79,interact:"drawer",tag:"\u7075\u611F\u53D1\u751F\u7684\u5730\u65B9"}),ne("chair","\u5F2F\u6728\u9760\u80CC\u6905","study",.5,.55,.85,{color:"#99aa8b",tag:"\u5750\u4E00\u4F1A\u513F\u5427"}),ne("bookshelf","\u6EE1\u6EE1\u6545\u4E8B\u4E66\u67B6","study",1.15,.36,1.95,{tag:"\u4E00\u672C\u4E66\u4E00\u4E2A\u4E16\u754C"}),ne("piano","\u65E7\u65F6\u5149\u7ACB\u5F0F\u7434","study",1.35,.53,1.15,{interact:"piano",tag:"\u5F39\u4E00\u5C0F\u6BB5\u65CB\u5F8B"}),ne("monstera","\u9F9F\u80CC\u7AF9\u670B\u53CB","green",.65,.65,1.25,{color:"#d8c6a5",tag:"\u70ED\u5E26\u7684\u547C\u5438"}),ne("fern","\u84EC\u677E\u5C0F\u8568","green",.5,.5,.68,{color:"#c2c6a4",tag:"\u4E00\u5C0F\u7247\u68EE\u6797"}),ne("rubber","\u6A61\u76AE\u6811","green",.56,.56,1.5,{color:"#d0a78f",tag:"\u5411\u7740\u5149\u751F\u957F"}),ne("flowers","\u7A97\u8FB9\u5C0F\u96CF\u83CA","green",.32,.32,.48,{color:"#d3b99f",small:!0,solid:!1,tag:"\u4ECA\u5929\u4E5F\u8981\u76DB\u5F00"}),ne("cactus","\u8F6F\u840C\u4ED9\u4EBA\u638C","green",.28,.28,.48,{color:"#d9c5a4",small:!0,solid:!1,tag:"\u4E00\u70B9\u70B9\u6C99\u6F20"}),ne("plant","\u5C0F\u5C0F\u7EFF\u841D","green",.34,.34,.46,{color:"#a9b698",small:!0,solid:!1,tag:"\u7EFF\u610F\u6162\u6162\u8513\u5EF6"}),ne("lamp","\u5E03\u7F69\u5E8A\u5934\u706F","objects",.3,.3,.52,{color:"#e6d4ac",small:!0,solid:!1,interact:"lamp",tag:"\u6E29\u67D4\u7684\u4E00\u76CF\u5149"}),ne("books","\u7FFB\u5F00\u7684\u6545\u4E8B","objects",.4,.28,.12,{color:"#aab79e",small:!0,solid:!1,tag:"\u8BFB\u5230\u559C\u6B22\u7684\u4E00\u9875"}),ne("mug","\u5192\u70ED\u6C14\u7684\u8336","objects",.22,.22,.22,{color:"#b9c9b3",small:!0,solid:!1,interact:"tea",tag:"\u6162\u4E00\u70B9\uFF0C\u559D\u53E3\u8336"}),ne("radio","\u590D\u53E4\u5C0F\u6536\u97F3\u673A","objects",.48,.23,.31,{color:"#9cbaa9",small:!0,solid:!1,interact:"radio",tag:"\u8BA9\u65CB\u5F8B\u4F4F\u8FDB\u6765"}),ne("candle","\u6696\u9999\u8721\u70DB","objects",.19,.19,.24,{color:"#e5cba8",small:!0,solid:!1,interact:"candle",tag:"\u5FAE\u5FAE\u6447\u66F3\u7684\u706B"}),ne("painting","\u68EE\u6797\u5C0F\u753B\u6846","objects",.68,.08,.62,{color:"#c4a375",mount:"wall",solid:!1,tag:"\u5899\u4E0A\u7684\u5C0F\u98CE\u666F"}),ne("clock","\u6728\u8FB9\u5C0F\u6302\u949F","objects",.4,.1,.4,{color:"#bc9b72",mount:"wall",solid:!1,tag:"\u65F6\u95F4\u53EF\u4EE5\u6162\u6162\u8D70"}),ne("kitchen","\u4E61\u95F4\u6599\u7406\u53F0","kitchen",1.65,.65,.88,{surface:.9,interact:"drawer",tag:"\u7096\u4E00\u9505\u559C\u6B22\u7684\u6C64"}),ne("fridge","\u5976\u6CB9\u5C0F\u51B0\u7BB1","kitchen",.6,.62,1.5,{color:"#e5e2d1",interact:"door",tag:"\u85CF\u4E00\u4EFD\u751C\u70B9"}),ne("bathtub","\u6CE1\u6CE1\u6D74\u7F38","kitchen",1.7,.8,.6,{color:"#eee8d8",interact:"bath",tag:"\u628A\u75B2\u60EB\u6CE1\u8FDB\u6C34\u91CC"}),ne("basin","\u6E05\u6668\u6D17\u624B\u53F0","kitchen",.68,.5,.82,{color:"#c5b194",tag:"\u4E00\u5929\u7684\u6E05\u723D\u5F00\u573A"}),ne("catfood","\u5976\u7CD6\u7684\u996D\u7897","objects",.4,.35,.12,{color:"#b4bea2",interact:"feed",solid:!0,tag:"\u5F00\u996D\u5566\uFF0C\u5976\u7CD6"})];br.push(...Tu);pc.push(["outdoor","\u5EAD\u9662"],["architecture","\u5EFA\u7B51"]);ts.push({id:"deck",name:"\u9732\u53F0\u6728\u677F",a:"#b69a73",b:"#aa8b64"},{id:"stone",name:"\u82B1\u56ED\u77F3\u7816",a:"#b7bbaa",b:"#d1d1bd"},{id:"grass",name:"\u67D4\u8F6F\u8349\u576A",a:"#9dae82",b:"#9dae82"},{id:"tatami",name:"\u69BB\u69BB\u7C73\u5E2D",a:"#bec4a0",b:"#b0b893"});var It=Object.fromEntries(br.map(i=>[i.id,i])),Cu=[["floor-add","\u25A7","\u6269\u5EFA\u5730\u677F"],["floor-remove","\u25B1","\u62C6\u9664\u5730\u677F"],["wall","\u25EB","\u6DFB\u52A0\u9694\u5899"],["door","\u2229","\u8BBE\u7F6E\u95E8\u6D1E"],["window","\u229E","\u8BBE\u7F6E\u7A97\u6237"],["wall-remove","\u2301","\u62C6\u9664\u5899\u9762"],["floor-paint","\u25A8","\u94FA\u8BBE\u6750\u8D28"],["balcony","\u2311","\u6269\u5EFA\u9732\u53F0"],["void","\u25A2","\u6311\u7A7A\u6D1E\u53E3"]],Sr=[{id:"green",icon:"\u2767",title:"\u628A\u68EE\u6797\u8BF7\u8FDB\u6765",description:"\u5728\u5BB6\u91CC\u6446\u653E 6 \u76C6\u4E0D\u540C\u5927\u5C0F\u7684\u7EFF\u690D\u3002",target:6,reward:40,type:"plants"},{id:"sleep",icon:"\u263E",title:"\u597D\u68A6\u6709\u4E86\u7740\u843D",description:"\u642D\u914D\u4E00\u5F20\u5E8A\u3001\u5E8A\u5934\u67DC\u548C\u4E00\u76CF\u5E8A\u5934\u706F\u3002",target:3,reward:35,type:"sleep"},{id:"read",icon:"\u25A4",title:"\u7ED9\u7075\u611F\u7559\u4E2A\u4F4D\u7F6E",description:"\u51C6\u5907\u4E66\u684C\u3001\u6905\u5B50\u3001\u4E66\u67B6\u548C\u4E00\u645E\u4E66\u3002",target:4,reward:40,type:"read"},{id:"expand",icon:"\u2302",title:"\u5BB6\u5728\u6162\u6162\u957F\u5927",description:"\u628A\u623F\u5C4B\u6269\u5EFA\u5230 72 \u683C\u5730\u677F\u3002",target:72,reward:60,type:"area"},{id:"cat",icon:"\u2661",title:"\u5976\u7CD6\u4E5F\u559C\u6B22\u8FD9\u91CC",description:"\u6478\u6478\u5976\u7CD6\u6216\u5582\u98DF\uFF0C\u7D2F\u8BA1\u4E92\u52A8 3 \u6B21\u3002",target:3,reward:30,type:"pets"},{id:"photo",icon:"\u25A3",title:"\u6536\u85CF\u4E00\u4E2A\u597D\u5929\u6C14",description:"\u8FDB\u5165\u6444\u5F71\u6A21\u5F0F\uFF0C\u4E3A\u4F60\u7684\u5C0F\u5C4B\u4FDD\u5B58\u4E00\u5F20\u7167\u7247\u3002",target:1,reward:30,type:"photos"},{id:"cozy",icon:"\u273F",title:"\u8FD9\u5C31\u662F\u7406\u60F3\u7684\u5BB6",description:"\u8BA9\u8212\u9002\u5EA6\u8FBE\u5230 90\u3002\u591A\u6837\u5BB6\u5177\u3001\u7EFF\u690D\u4E0E\u706F\u5149\u90FD\u4F1A\u5E26\u6765\u63D0\u5347\u3002",target:90,reward:80,type:"comfort"}];function mc(i="forest"){let t={version:1,name:i==="blank"?"\u7B49\u5F85\u88AB\u586B\u6EE1\u7684\u5C0F\u5929\u5730":i==="bedroom"?"\u4E00\u95F4\u88C5\u7740\u597D\u68A6\u7684\u623F\u95F4":"\u68EE\u6797\u91CC\u7684\u7B2C\u4E00\u95F4\u5BB6",template:i,items:[],floors:[],edges:{},wallColor:i==="bedroom"?"#e7d9cd":"#eee6d4",time:"afternoon",weather:"sunny",season:"spring",stars:0,claimed:[],pets:0,photos:0,tipSeen:!1,sound:{muted:!1,ambience:.25,effects:.5},nextId:1},e=i==="blank"?7:8,n=i==="bedroom"?6:7;for(let u=0;u<e;u++)for(let f=0;f<n;f++)t.floors.push({x:u,z:f,material:i==="bedroom"?"white":"oak"});let s=(u,f,d,h=0,p={})=>{let _={id:"f"+t.nextId++,type:u,x:f,z:d,rot:h,color:It[u].color,active:["lamp","floorlamp","candle"].includes(u),...p};return t.items.push(_),_.id};if(i==="blank")return t.edges["2,0,x"]="window",t.edges["3,0,x"]="window",t;t.edges["3,0,x"]="window",t.edges["4,0,x"]="window",t.edges["0,3,z"]="window",t.edges["0,4,z"]="window",s("bed",1.35,1.55);let r=s("nightstand",2.58,.75);s("lamp",2.58,.75,0,{supportId:r});let o=s("desk",4.5,.55);if(s("chair",4.5,1.5,2),s("books",4.13,.57,0,{supportId:o}),s("radio",4.72,.47,0,{supportId:o}),s("bookshelf",.28,3.65,1),s("monstera",2.8,1.8),s("fern",2.8,2.8),s("painting",1.1,.115,0,{wallKey:"1,0,x"}),s("clock",5.8,.13,0,{wallKey:"5,0,x"}),i==="bedroom"){s("wardrobe",7.22,.45),s("armchair",6.3,3.7,3),s("roundrug",5.9,3.8),s("floorlamp",7.25,3.65);let u=s("nightstand",5.45,4.75);return s("mug",5.45,4.75,0,{supportId:u}),s("catbed",1.45,4.7),s("rubber",7.3,5.2),s("catfood",2.45,4.8),t}let a=s("kitchen",6.28,.45);s("fridge",7.55,.46),s("flowers",6.85,.45,0,{supportId:a}),s("sofa",5.65,4.1),s("rug",5.55,4.88,0,{color:"#c8baa0"});let l=s("coffee",5.55,5.35);s("mug",5.23,5.35,0,{supportId:l}),s("books",5.74,5.35,0,{supportId:l}),s("armchair",3.57,4.6,1),s("floorlamp",7.18,3.65),s("rubber",7.25,5.8);let c=s("console",.32,5.75,1);return s("plant",.32,5.8,0,{supportId:c}),s("catbed",1.72,5.65),s("catfood",1.75,4.82),s("roundrug",1.7,4.85,0,{color:"#c2c8ad"}),t}var es=4,ue={forest:{name:"\u6797\u95F4\u539F\u6728",icon:"\u2767",wall:"#e8dfc9",wood:"#b78f63",trim:"#947652",roof:"#75866a",floor:"oak",accent:"#9eae89",roofType:"gable",description:"\u6696\u6728\u3001\u82D4\u7EFF\u3001\u73BB\u7483\u9601\u697C\u4E0E\u9732\u53F0"},japanese:{name:"\u65E5\u5F0F\u5EAD\u9662",icon:"\u5EAD",wall:"#e7e1cf",wood:"#a18361",trim:"#685b48",roof:"#6d7470",floor:"tatami",accent:"#afb99a",roofType:"hip",description:"\u6DF1\u6728\u683C\u7A97\u3001\u56DE\u5ECA\u3001\u69BB\u69BB\u7C73\u4E0E\u576A\u5EAD"},nordic:{name:"\u5317\u6B27\u6797\u5C45",icon:"\u25B3",wall:"#dce1db",wood:"#c9b797",trim:"#89958c",roof:"#63736c",floor:"white",accent:"#a6b8b2",roofType:"steep",description:"\u9661\u5761\u5C4B\u9876\u3001\u6D45\u6728\u3001\u58C1\u7089\u4E0E\u96EA\u666F"},coastal:{name:"\u6E56\u7554\u5EA6\u5047",icon:"\u2248",wall:"#e8eee1",wood:"#ceb992",trim:"#8daaa7",roof:"#abc6bd",floor:"white",accent:"#9dbdb4",roofType:"flat",description:"\u767D\u5899\u3001\u5927\u7247\u73BB\u7483\u3001\u4E34\u6C34\u5E73\u53F0\u4E0E\u906E\u9633\u4F1E"},cottage:{name:"\u5976\u6CB9\u82B1\u56ED",icon:"\u2740",wall:"#efdfcc",wood:"#c4a07e",trim:"#b49479",roof:"#b48573",floor:"rose",accent:"#d7b6a5",roofType:"gable",description:"\u7EA2\u74E6\u3001\u51F8\u7A97\u3001\u95E8\u5ECA\u4E0E\u76DB\u5F00\u7684\u82B1\u7BB1"},treehouse:{name:"\u68EE\u6797\u6811\u5C4B",icon:"\u2667",wall:"#b4b28c",wood:"#9b805b",trim:"#6f704f",roof:"#779071",floor:"honey",accent:"#a7ba88",roofType:"gable",description:"\u67B6\u9AD8\u6728\u5C4B\u3001\u73AF\u6811\u5E73\u53F0\u3001\u79CB\u5343\u4E0E\u722C\u85E4"}},wr=[{id:"forest",name:"\u6797\u95F4\u590D\u5F0F\u4E0E\u9601\u697C",style:"forest",icon:"\u2302",detail:"\u4E09\u5C42 \xB7 \u9601\u697C \xB7 \u53CC\u697C\u68AF \xB7 \u89C2\u666F\u9633\u53F0"},{id:"japanese",name:"\u65E5\u5F0F\u5EAD\u9662\u4E4B\u5BB6",style:"japanese",icon:"\u5EAD",detail:"\u4E24\u5C42 \xB7 L \u5F62\u9662\u843D \xB7 \u69BB\u69BB\u7C73\u8336\u5BA4"},{id:"nordic",name:"\u5317\u6B27\u96EA\u5883\u5C0F\u5C4B",style:"nordic",icon:"\u25B3",detail:"\u4E24\u5C42 \xB7 \u9661\u5761\u9876 \xB7 \u51AC\u65E5\u58C1\u7089"},{id:"coastal",name:"\u6E56\u7554\u73BB\u7483\u522B\u5885",style:"coastal",icon:"\u2248",detail:"\u4E24\u5C42 \xB7 \u9732\u53F0 \xB7 \u6C34\u5CB8\u82B1\u56ED"},{id:"cottage",name:"\u5976\u6CB9\u82B1\u56ED\u522B\u5885",style:"cottage",icon:"\u2740",detail:"\u4E09\u5C42 \xB7 \u82B1\u623F \xB7 \u5976\u6CB9\u7EA2\u74E6"},{id:"treehouse",name:"\u68EE\u6797\u91CC\u7684\u6811\u5C4B",style:"treehouse",icon:"\u2667",detail:"\u4E24\u5C42 \xB7 \u67B6\u7A7A\u5E73\u53F0 \xB7 \u85E4\u6728\u79CB\u5343"},{id:"blank",name:"\u4ECE\u4E00\u5757\u5730\u5F00\u59CB",style:"forest",icon:"\u25A2",detail:"\u5355\u5C42\u7A7A\u767D \xB7 \u53EF\u52A0\u81F3\u56DB\u5C42 \xB7 \u81EA\u7531\u6269\u5EFA"},{id:"bedroom",name:"\u4FDD\u7559\u7ECF\u5178\u5355\u5C42",style:"forest",icon:"\u263E",detail:"\u539F\u6765\u7684\u5976\u6CB9\u597D\u68A6\u5C4B \xB7 \u517C\u5BB9\u65E7\u7248"}];function jn(i){if(!Array.isArray(i.levels)||!i.levels.length)throw Error("\u5C0F\u5C4B\u9700\u8981\u81F3\u5C11\u4E00\u5C42");i.activeLevel=Math.max(0,Math.min(i.levels.length-1,Number(i.activeLevel)||0)),i.levels.forEach((t,e)=>{t.index=e,t.name=t.name||`${e+1}F`,t.height=t.height||3.15,t.items=t.items||[],t.edges=t.edges||{}});for(let t of["floors","items","edges","wallColor"])Object.defineProperty(i,t,{configurable:!0,enumerable:!1,get(){return this.levels[this.activeLevel][t]},set(e){this.levels[this.activeLevel][t]=e}});return i}function pn(i,t=i.activeLevel||0){let e=i.style==="treehouse"?1.1:0;for(let n=0;n<t;n++)e+=i.levels[n].height;return e}function Ru(i){return pn(i,i.levels.length-1)+(i.levels.at(-1).floors.every(t=>t.zone==="outdoor")?1:i.levels.at(-1).height)}function mp(i){return{w:i.rot%2?3:1,d:i.rot%2?1:3}}function Ri(i,t,e){let n=t.rot*Math.PI/2,s=(a,l)=>({x:t.x+Math.sin(n)*a,y:l,z:t.z+Math.cos(n)*a,level:e}),r=s(1.75,pn(i,e)),o=s(-1.75,pn(i,e+1));return o.level=e+1,{bottom:r,top:o}}function ns(i,t){let e=new Set;if(t<1)return e;for(let n of i.levels[t-1].items.filter(s=>s.type==="stairs")){let s=mp(n);for(let r=Math.floor(n.x-s.w/2+.02);r<Math.ceil(n.x+s.w/2-.02);r++)for(let o=Math.floor(n.z-s.d/2+.02);o<Math.ceil(n.z+s.d/2-.02);o++)e.add(r+","+o)}return e}function gc(i,t,e,n,s="oak"){let r={index:i,name:t,autoWindows:!0,height:3.15,wallColor:"#e8dfc9",items:[],floors:[],edges:{}};for(let o=0;o<e;o++)for(let a=0;a<n;a++)r.floors.push({x:o,z:a,material:s,zone:"room"});return r}function Tr(i="forest"){if(i==="blank"||i==="bedroom"){let d=mc(i);return jn({...d,version:2,style:"forest",roof:{type:"gable",color:"#75866a",chimney:!0},viewMode:"edit",activeLevel:0,levels:[{name:"1F \xB7 \u8D77\u5C45\u5C42",height:3.15,items:d.items,floors:d.floors.map(h=>({...h,zone:"room"})),edges:d.edges,wallColor:d.wallColor}],slotName:"\u6211\u7684\u5C0F\u5C4B"})}let t=ue[i]?i:"forest",e=mc("forest"),n={version:2,name:wr.find(d=>d.id===t).name,template:t,style:t,roof:{type:ue[t].roofType,color:ue[t].roof,chimney:t!=="coastal"},viewMode:"exterior",activeLevel:0,levels:[],stars:0,claimed:[],pets:0,photos:0,tipSeen:!1,sound:{muted:!1,ambience:.25,effects:.5},nextId:1,time:"afternoon",weather:"sunny",season:t==="nordic"?"winter":"spring"},s=gc(0,"1F \xB7 \u8D77\u5C45\u4E0E\u53A8\u623F",8,7),r=gc(1,"2F \xB7 \u5367\u5BA4\u4E0E\u4E66\u623F",8,7);n.levels.push(s,r);let o=(d,h,p,_,m=0,g={})=>{let y={id:"f"+n.nextId++,type:h,x:p,z:_,rot:m,color:It[h].color,active:["lamp","floorlamp","candle","fireplace","gardenlamp"].includes(h),...g};return n.levels[d].items.push(y),y.id},a=new Set(["bed","nightstand","lamp"]),l=new Map;for(let d of e.items){if(a.has(d.type))continue;let h="f"+n.nextId++;l.set(d.id,h),s.items.push({...d,id:h})}for(let d of s.items)d.supportId&&(d.supportId=l.get(d.supportId));let c=s.items.find(d=>d.type==="catfood");c&&(c.x=2.45,c.z=5.1),s.edges={...e.edges,"1,7,x":"door"},o(0,"stairs",1.5,2.5),o(0,"fireplace",2.7,.3);let u=s.items.find(d=>d.type==="kitchen");u&&(u.active=!1),o(1,"bed",4.5,1.6);let f=o(1,"nightstand",6,.65);o(1,"lamp",6,.65,0,{supportId:f}),o(1,"wardrobe",2.7,.45),o(1,"desk",.5,5.5,1),o(1,"chair",1.4,5.5,3),o(1,"armchair",3.3,4,1),o(1,"roundrug",3.6,4.35),o(1,"bookshelf",7.72,1.5,3),o(1,"floorlamp",4.2,4.4),o(1,"rubber",2.5,2.8),o(1,"sofa",4.5,5.7),o(1,"painting",2.7,.115,0,{wallKey:"2,0,x"}),r.edges={"3,0,x":"window","4,0,x":"window","5,0,x":"window","0,4,z":"window","0,5,z":"window","8,4,z":"door"};for(let d=8;d<10;d++)for(let h=3;h<7;h++)r.floors.push({x:d,z:h,material:"deck",zone:"outdoor"});o(1,"bench",9,5.5,1),o(1,"planter",9,3.35),o(1,"gardenlamp",9.6,6.6);for(let d=0;d<8;d++)for(let h=7;h<9;h++)s.floors.push({x:d,z:h,material:"deck",zone:"outdoor"});if(o(0,"picnic",4.5,8),o(0,"planter",6.9,8.35),o(0,"gardenlamp",.6,8.4),o(0,"mailbox",.25,8),t==="forest"||t==="cottage"){let d=gc(2,"3F \xB7 \u9633\u5149\u9601\u697C",8,4);d.floors=d.floors.filter(p=>p.x>=3),d.height=2.65,n.levels.push(d),o(1,"stairs",6.5,4.5),d.edges={"3,1,z":"window","4,0,x":"window","5,0,x":"window"};let h=o(2,"desk",4.1,.55);o(2,"books",4.1,.55,0,{supportId:h}),o(2,"chair",4.1,1.5,2),o(2,"easel",7.4,1.6),o(2,"armchair",4.25,2.8),o(2,"plant",5.2,3.3),o(2,"floorlamp",3.3,2.3)}if(t==="japanese"){s.floors=s.floors.filter(m=>!(m.x>=3&&m.x<=5&&m.z>=3&&m.z<=5)),s.items=s.items.filter(m=>!["armchair","sofa","rug","coffee","mug","books"].includes(m.type)||m.supportId&&s.items.some(g=>g.id===m.supportId&&g.type==="desk"));let d=new Set(s.items.map(m=>m.id));s.items=s.items.filter(m=>!m.supportId||d.has(m.supportId)),o(0,"lowtable",6.6,4.5,1),o(0,"zabuton",7.4,4.5),o(0,"shoji",3,2.35);let h=s.items.find(m=>m.type==="fern");h&&(h.x=2.75,h.z=6.5),o(0,"tatami",6.8,4.5,1),o(0,"pond",4.5,4.5,0,{garden:!0}),r.floors=r.floors.filter(m=>m.x<3||m.z<3||m.x>=7),r.items=r.items.filter(m=>!(m.x>=3&&m.x<7&&m.z>=3));let p=r.items.find(m=>m.type==="rubber");p&&(p.x=2.4,p.z=6.4);let _=r.items.find(m=>m.type==="bed");_&&(_.z=1.45)}t==="coastal"&&(o(0,"parasol",6.5,8,0),o(1,"parasol",9,4.1),o(0,"barbecue",1.8,8.2)),t==="nordic"&&(o(1,"fireplace",5.5,3.2),o(0,"basket",3,6.35)),t==="cottage"&&(o(0,"hydrangea",.5,7.3),o(1,"flowers",8.4,6.65)),t==="treehouse"&&(o(0,"swing",9.2,4.6,0,{garden:!0}),o(0,"trellis",7.6,2.75,1),r.name="2F \xB7 \u6797\u68A2\u4F11\u606F\u5BA4");for(let d of n.levels){for(let h of d.items)h.wallKey&&(d.edges[h.wallKey]="wall");d.wallColor=ue[t].wall;for(let h of d.floors)h.zone!=="outdoor"&&(h.material=ue[t].floor);for(let h of d.items)["sofa","bed","armchair","rug"].includes(h.type)&&(h.color=ue[t].accent)}return jn(n)}function Iu(i){let t=JSON.parse(JSON.stringify(i));return jn({...t,version:2,style:"forest",roof:{type:"gable",color:"#75866a",chimney:!0},viewMode:"edit",activeLevel:0,levels:[{index:0,name:"1F \xB7 \u65E7\u7248\u8BBE\u8BA1",height:3.15,items:t.items,floors:t.floors.map(e=>({...e,zone:"room"})),edges:t.edges,wallColor:t.wallColor}]})}var Oo=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),is=i=>document.getElementById(i),Ss=i=>JSON.parse(JSON.stringify(i)),gp=[["gable","\u53CC\u5761\u74E6\u9876"],["hip","\u65E5\u5F0F\u56DB\u5761"],["steep","\u5317\u6B27\u9661\u5761"],["flat","\u5E73\u9876\u9732\u53F0"],["glass","\u73BB\u7483\u91C7\u5149\u9876"]],Fo=class{constructor(t){this.api=t;let e=document.createElement("section");e.id="house-pane",e.className="hidden",is("build-pane").after(e);let n=document.createElement("button");n.dataset.panel="house",n.textContent="\u6574\u680B\u8BBE\u8BA1",document.querySelector(".panel-tabs").appendChild(n);let s=document.createElement("div");s.id="floor-rail",document.body.appendChild(s),s.addEventListener("click",r=>{let o=r.target.closest("[data-level]");o&&this.switchLevel(+o.dataset.level);let a=r.target.closest("[data-view]");a&&this.view(a.dataset.view),r.target.closest("[data-add-level]")&&this.addLevel()}),e.addEventListener("click",r=>{let o=r.target.closest("[data-style]"),a=r.target.closest("[data-roof]"),l=r.target.closest("[data-house-action]");o&&this.applyStyle(o.dataset.style),a&&this.roof(a.dataset.roof),l&&{add:()=>this.addLevel(),clone:()=>this.addLevel(!0),terrace:()=>this.terrace(),remove:()=>this.removeLevel(),presets:()=>this.presets(),roof:()=>{let c=this.api.snapshot(),u=this.api.state();u.roof.enabled=u.roof.enabled===!1,this.api.commit(c)},stairs:()=>{this.view("edit"),this.api.beginPlacement("stairs")}}[l.dataset.houseAction]?.()}),e.addEventListener("change",r=>{if(r.target.id==="level-height"){let o=this.api.snapshot();this.api.state().levels[this.api.state().activeLevel].height=+r.target.value,this.api.commit(o)}if(r.target.id==="level-name"){let o=this.api.snapshot();this.api.state().levels[this.api.state().activeLevel].name=r.target.value.slice(0,20)||"\u65B0\u7684\u7A7A\u95F4",this.api.commit(o)}})}refresh(){let t=this.api.state(),e=t.levels[t.activeLevel];is("floor-rail").innerHTML=`<div class="floor-kicker">HOUSE / ${t.levels.length} \u5C42</div><div class="view-switch"><button data-view="exterior" class="${t.viewMode==="exterior"?"active":""}" title="\u6574\u680B\u5916\u89C2">\u2302</button><button data-view="exploded" class="${t.viewMode==="exploded"?"active":""}" title="\u5206\u5C42\u5C55\u5F00">\u25A4</button><button data-view="edit" class="${t.viewMode==="edit"?"active":""}" title="\u5F53\u524D\u5C42\u7F16\u8F91">\u270E</button></div><div class="floor-levels">${[...t.levels].reverse().map(n=>`<button data-level="${n.index}" class="${t.activeLevel===n.index&&t.viewMode==="edit"?"active":""}"><b>${n.index+1}F</b><span>${Oo(n.name.replace(/^\dF\s*[·・]?\s*/,""))}</span><small>${n.floors.filter(s=>!s.void).length}\u33A1</small></button>`).join("")}</div><button data-add-level class="floor-plus" ${t.levels.length>=es?"disabled":""}>\uFF0B <span>\u518D\u76D6\u4E00\u5C42</span></button><div class="floor-connect">${this.api.scene().stairConnections?.length||0} \u5EA7\u697C\u68AF\u5DF2\u8FDE\u63A5</div>`,is("house-pane").innerHTML=`<div class="house-current"><span>${ue[t.style].icon}</span><div><b>${ue[t.style].name}</b><small>${t.levels.length} \u5C42 \xB7 ${t.levels.reduce((n,s)=>n+s.floors.filter(r=>!r.void).length,0)} \u33A1</small></div><button data-house-action="presets">\u6362\u4E00\u680B \u2197</button></div><div class="section-label">\u5B8C\u6574\u5EFA\u7B51\u98CE\u683C</div><div class="style-grid">${Object.entries(ue).map(([n,s])=>`<button data-style="${n}" class="${t.style===n?"active":""}" style="--style-wall:${s.wall};--style-roof:${s.roof}"><span class="mini-house"></span><b>${s.name}</b></button>`).join("")}</div><div class="section-label">\u697C\u5C42\u4E0E\u8FDE\u63A5</div><div class="level-edit"><input id="level-name" maxlength="20" value="${Oo(e.name)}" aria-label="\u697C\u5C42\u540D\u79F0"><select id="level-height" aria-label="\u697C\u5C42\u9AD8\u5EA6">${[2.65,3.15,3.6].map(n=>`<option value="${n}" ${Math.abs(e.height-n)<.01?"selected":""}>\u5C42\u9AD8 ${n} m</option>`).join("")}</select></div><div class="house-actions"><button data-house-action="add" ${t.levels.length>=es?"disabled":""}>\uFF0B \u7A7A\u767D\u65B0\u5C42</button><button data-house-action="clone" ${t.levels.length>=es?"disabled":""}>\u25B1 \u590D\u5236\u672C\u5C42</button><button data-house-action="stairs">\u2197 \u653E\u7F6E\u697C\u68AF</button><button data-house-action="terrace" ${t.levels.length>=es?"disabled":""}>\u2600 \u5F00\u8F9F\u5C4B\u9876\u82B1\u56ED</button><button data-house-action="remove" ${t.levels.length<=1?"disabled":""}>\xD7 \u6536\u8D77\u9876\u5C42</button></div><div class="section-label">\u5C4B\u9876\u4E0E\u6574\u4F53\u5916\u89C2</div><div class="roof-options">${gp.map(([n,s])=>`<button data-roof="${n}" class="${t.roof.type===n?"active":""}">${s}</button>`).join("")}</div><button data-house-action="roof" class="roof-toggle">${t.roof.enabled===!1?"\u25EB \u663E\u793A\u5B8C\u6574\u5C4B\u9876":"\u25EB \u6682\u65F6\u6380\u5F00\u5C4B\u9876"}</button><p class="build-note">\u70B9\u5DE6\u4FA7\u697C\u5C42\u8FDB\u5165\u7F16\u8F91\uFF0C\u4E0A\u5C42\u81EA\u52A8\u9690\u85CF\u3002\u6574\u680B\u89C6\u56FE\u770B\u5EFA\u7B51\u5916\u89C2\uFF0C\u5206\u5C42\u89C6\u56FE\u770B\u6BCF\u5C42\u5E03\u7F6E\u3002\u697C\u68AF\u4F1A\u81EA\u52A8\u5728\u4E0A\u4E00\u5C42\u7559\u51FA\u6D1E\u53E3\uFF0C\u5976\u7CD6\u901A\u8FC7\u8FDE\u901A\u7684\u697C\u68AF\u4E0A\u4E0B\u697C\u3002</p>`}switchLevel(t){let e=this.api.state();t<0||t>=e.levels.length||(this.api.cancel(),this.api.select(null),e.activeLevel=t,e.viewMode="edit",this.api.scene().load(e,!0),this.api.refresh(),this.api.save(),this.api.audio("select"))}view(t){let e=this.api.state();e.viewMode!==t&&(this.api.cancel(),this.api.select(null),e.viewMode=t,this.api.scene().load(e,!0),this.api.refresh(),this.api.save())}addLevel(t=!1){if(window.DollCottage.readonly)return;let e=this.api.state();if(e.levels.length>=es){this.api.toast("\u5F53\u524D\u652F\u6301\u56DB\u5C42\u5C0F\u5C4B\uFF0C\u53EF\u4EE5\u6269\u5EFA\u6BCF\u5C42\u9762\u79EF\u3002");return}let n=this.api.snapshot(),s=e.levels[e.activeLevel],r=e.levels.length,o={index:r,name:`${r+1}F \xB7 \u65B0\u7684\u7A7A\u95F4`,height:3.15,wallColor:s.wallColor,autoWindows:!0,edges:Ss(s.edges),floors:t?Ss(s.floors):Ss(s.floors.filter(a=>!a.void&&(a.zone!=="outdoor"||s.floors.every(l=>l.zone==="outdoor")))).map(a=>({...a,void:!1,zone:"room"})),items:[]};if(t){let a=new Map;for(let l of s.items.filter(c=>c.type!=="stairs"&&!c.garden)){let c="f"+e.nextId++;a.set(l.id,c),o.items.push({...Ss(l),id:c})}for(let l of o.items)l.supportId&&(l.supportId=a.get(l.supportId))}e.levels.push(o),e.activeLevel=r,e.viewMode="edit",this.api.select(null),this.api.commit(n),this.api.scene().resetView(),this.api.audio("place"),this.api.toast(t?"\u8FD9\u4E00\u5C42\u7684\u559C\u6B22\uFF0C\u5DF2\u7ECF\u5E26\u5230\u65B0\u697C\u5C42\u3002":"\u65B0\u697C\u5C42\u5EFA\u597D\u4E86\uFF0C\u8BB0\u5F97\u5728\u4E0B\u4E00\u5C42\u653E\u4E00\u5EA7\u697C\u68AF\u8FDE\u63A5\u3002")}terrace(){if(window.DollCottage.readonly)return;let t=this.api.state();if(t.levels.length>=es){this.api.toast("\u5DF2\u7ECF\u6709\u56DB\u5C42\u4E86\uFF0C\u53EF\u4EE5\u628A\u9876\u5C42\u5730\u677F\u94FA\u6210\u9732\u53F0\u3002");return}let e=this.api.snapshot(),n=t.levels.at(-1),s=t.levels.length,r={index:s,name:`${s+1}F \xB7 \u5C4B\u9876\u82B1\u56ED`,height:2.65,wallColor:n.wallColor,autoWindows:!1,edges:{},items:[],floors:Ss(n.floors.filter(l=>!l.void)).map(l=>({...l,zone:"outdoor",material:"deck",void:!1}))};t.levels.push(r),t.activeLevel=s-1;let o=!1;t:for(let l of[0,1,2,3])for(let c of n.floors){let u={id:"f"+t.nextId,type:"stairs",x:c.x+.5,z:c.z+.5,rot:l,color:It.stairs.color,active:!1};if(this.api.validate(u).ok){n.items.push(u),t.nextId++,o=!0;break t}}t.activeLevel=s,t.viewMode="edit";let a=l=>{for(let c of r.floors){let u={id:"f"+t.nextId,type:l,x:c.x+.5,z:c.z+.5,rot:0,color:It[l].color,active:l==="gardenlamp"};if(this.api.validate(u).ok){r.items.push(u),t.nextId++;return}}};for(let l of["bench","planter","gardenlamp","parasol","hydrangea"])a(l);this.api.select(null),this.api.commit(e),this.api.scene().resetView(),this.api.audio("place"),this.api.toast(o?"\u5C4B\u9876\u82B1\u56ED\u4E0E\u697C\u68AF\u90FD\u5EFA\u597D\u4E86\uFF0C\u53BB\u697C\u4E0A\u5439\u5439\u98CE\u5427\u3002":"\u5C4B\u9876\u82B1\u56ED\u5EFA\u597D\u4E86\uFF0C\u53EF\u4EE5\u5728\u4E0B\u4E00\u5C42\u653E\u4E00\u5EA7\u697C\u68AF\u8FDE\u63A5\u3002")}removeLevel(){if(window.DollCottage.readonly)return;let t=this.api.state();t.levels.length<=1||(this.api.modal(`<div class="modal-kicker">A LITTLE MORE SPACE / A LITTLE LESS</div><h2>\u6536\u8D77\u6700\u9AD8\u7684\u4E00\u5C42\uFF1F</h2><p class="modal-subtitle">${Oo(t.levels.at(-1).name)} \u7684\u5BB6\u5177\u4E0E\u5730\u677F\u4F1A\u4E00\u8D77\u6536\u8D77\u3002\u901A\u5F80\u5B83\u7684\u697C\u68AF\u4E5F\u4F1A\u6536\u56DE\uFF1B\u53EF\u4EE5\u7528\u64A4\u9500\u6062\u590D\u3002</p><div class="modal-actions"><button class="secondary-action" id="remove-floor-cancel">\u7559\u4E0B\u5B83</button><button class="main-action" id="remove-floor-confirm">\u6536\u8D77\u9876\u5C42</button></div>`),is("remove-floor-cancel").onclick=()=>this.api.closeModal(),is("remove-floor-confirm").onclick=()=>{let e=this.api.snapshot();t.levels.pop(),t.levels.at(-1).items=t.levels.at(-1).items.filter(n=>n.type!=="stairs"),t.activeLevel=Math.min(t.activeLevel,t.levels.length-1),t.viewMode="edit",this.api.select(null),this.api.commit(e),this.api.scene().resetView(),this.api.closeModal()})}applyStyle(t){if(window.DollCottage.readonly)return;let e=this.api.state(),n=ue[t];if(!n)return;let s=this.api.snapshot();e.style=t,e.roof={...e.roof,type:n.roofType,color:n.roof};for(let r of e.levels){r.wallColor=n.wall;for(let o of r.floors)o.zone!=="outdoor"&&(o.material=n.floor);for(let o of r.items)!o.customColor&&["sofa","bed","armchair","rug","futon","zabuton"].includes(o.type)&&(o.color=n.accent)}this.api.commit(s),this.api.audio("place"),this.api.toast("\u6362\u4E0A\u4E86 "+n.name+" \u7684\u6574\u5957\u5EFA\u7B51\u98CE\u683C\u3002")}roof(t){let e=this.api.snapshot(),n=this.api.state();n.roof.type=t,n.roof.enabled=!0,this.api.commit(e),n.viewMode==="edit"&&this.view("exterior"),this.api.audio("place")}presets(){if(window.DollCottage.readonly)return;let t="forest";this.api.modal(`<div class="modal-kicker">MORE THAN A ROOM / A WHOLE HOME</div><h2>\u8FD9\u4E00\u6B21\uFF0C\u76D6\u4E00\u6574\u680B\u559C\u6B22\u7684\u5BB6\u3002</h2><p class="modal-subtitle">\u5B8C\u6574\u623F\u578B\u53EF\u4EE5\u7EE7\u7EED\u6539\u9020\u3002\u6240\u6709\u5BB6\u5177\u4E0E\u5EFA\u9020\u529F\u80FD\u81EA\u7531\u4F7F\u7528\uFF0C\u6700\u591A\u56DB\u5C42\u3002</p><div class="template-grid new-presets">${wr.map(e=>`<button data-template="${e.id}" class="template-btn ${e.id===t?"active":""}" style="--style-roof:${ue[e.style].roof};--style-wall:${ue[e.style].wall}"><span class="mini-house"></span><b>${e.name}</b><small>${e.detail}</small></button>`).join("")}</div><p class="warning-note">\u65B0\u623F\u578B\u4F1A\u66FF\u6362\u5F53\u524D\u5E03\u5C40\u3002\u5148\u628A\u559C\u6B22\u7684\u8BBE\u8BA1\u5B58\u5165\u300C\u8BBE\u8BA1\u5B58\u6863\u300D\u7684\u6536\u85CF\u69FD\uFF0C\u6216\u5BFC\u51FA JSON\uFF0C\u5C31\u53EF\u4EE5\u968F\u65F6\u56DE\u6765\u3002\u7075\u611F\u661F\u4E0E\u624B\u8D26\u7EE7\u7EED\u4FDD\u7559\u3002</p><div class="modal-actions"><button id="new-cancel" class="secondary-action">\u7559\u5728\u8FD9\u91CC</button><button id="new-confirm" class="main-action">\u6253\u5F00\u8FD9\u680B\u5C0F\u5C4B \u2192</button></div>`),document.querySelectorAll("[data-template]").forEach(e=>e.onclick=()=>{t=e.dataset.template,document.querySelectorAll("[data-template]").forEach(n=>n.classList.toggle("active",n===e))}),is("new-cancel").onclick=()=>this.api.closeModal(),is("new-confirm").onclick=()=>{let e=this.api.state(),n={stars:e.stars,claimed:e.claimed,pets:e.pets,photos:e.photos,sound:e.sound,tipSeen:!0};this.api.replace(jn({...Tr(t),...n})),this.api.closeModal(),this.api.toast("\u65B0\u7684\u4E00\u680B\u5BB6\uFF0C\u6B63\u5728\u7B49\u4F60\u5199\u4E0B\u751F\u6D3B\u3002")}}slotsHTML(){let t=[];try{t=JSON.parse(window.DollCottage.storage.getItem("mosslight.slots.v2")||"[]")}catch{}return`<div class="section-label">\u6536\u85CF\u4F60\u8BBE\u8BA1\u8FC7\u7684\u5C0F\u5C4B \xB7 6 \u4E2A\u8D26\u53F7\u6536\u85CF\u4F4D\u7F6E</div><div class="save-slots">${Array.from({length:6},(e,n)=>{let s=t[n];return`<div><span class="slot-number">0${n+1}</span><div><b>${s?Oo(s.name):"\u7B49\u5F85\u6536\u85CF\u7684\u4E00\u95F4\u5BB6"}</b><small>${s?s.levels.length+" \u5C42 \xB7 "+s.levels.reduce((r,o)=>r+o.items.length,0)+" \u4EF6\u5BB6\u5177":"\u628A\u5F53\u524D\u8BBE\u8BA1\u4FDD\u5B58\u5230\u8FD9\u91CC"}</small></div><button data-slot-save="${n}">\u4FDD\u5B58</button><button data-slot-load="${n}" ${s?"":"disabled"}>\u6253\u5F00</button></div>`}).join("")}</div>`}wireSlots(){window.DollCottage.readonly||(document.querySelectorAll("[data-slot-save]").forEach(t=>t.onclick=()=>{try{let e=JSON.parse(window.DollCottage.storage.getItem("mosslight.slots.v2")||"[]");e[+t.dataset.slotSave]=Ss(this.api.state()),window.DollCottage.storage.setItem("mosslight.slots.v2",JSON.stringify(e)),this.api.saveModal(),this.api.toast("\u8FD9\u4E00\u95F4\u5BB6\uFF0C\u5DF2\u7ECF\u597D\u597D\u6536\u85CF\u3002")}catch{this.api.toast("\u8D26\u53F7\u6536\u85CF\u6682\u65F6\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u6216\u5BFC\u51FA\u5907\u4EFD\u3002",!0)}}),document.querySelectorAll("[data-slot-load]").forEach(t=>t.onclick=()=>{try{let e=JSON.parse(window.DollCottage.storage.getItem("mosslight.slots.v2")||"[]"),n=e[+t.dataset.slotLoad],s=this.api.parse(n),r=this.api.state();s.stars=r.stars,s.claimed=r.claimed,this.api.replace(s),this.api.closeModal(),this.api.toast("\u6B22\u8FCE\u56DE\u5230\u719F\u6089\u7684\u5C0F\u5C4B\u3002")}catch(e){this.api.toast("\u8FD9\u4EFD\u6536\u85CF\u6682\u65F6\u6253\u4E0D\u5F00\uFF1A"+e.message,!0)}}))}};var Hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},md=0,Qc=1,gd=2;var fo=1,tl=2,cr=3,Wi=0,on=1,Ae=2,hs=0,hr=1,th=2,eh=3,nh=4,_d=5;var us=100,xd=101,vd=102,yd=103,Md=104,bd=200,Sd=201,wd=202,Td=203,ih=204,sh=205,Ed=206,Ad=207,Cd=208,Rd=209,Id=210,Pd=211,Ld=212,Dd=213,Nd=214,ga=0,_a=1,xa=2,Hs=3,va=4,ya=5,Ma=6,ba=7,rh=0,Ud=1,Od=2,ii=0,oh=1,ah=2,lh=3,ur=4,ch=5,hh=6,uh=7;var dh=300,ds=301,dr=302,el=303,nl=304,Ws=1e3,ei=1001,Sa=1002,We=1003,Fd=1004;var po=1005;var nn=1006,il=1007;var Mi=1008;var hn=1009,fh=1010,ph=1011,fr=1012,sl=1013,Xn=1014,Yn=1015,qn=1016,rl=1017,ol=1018,fs=1020,mh=35902,gh=35899,_h=1021,xh=1022,$n=1023,gi=1026,bi=1027,vh=1028,al=1029,Xi=1030,ll=1031;var cl=1033,mo=33776,go=33777,_o=33778,xo=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37488,xl=37489,vo=37490,vl=37491,yl=37808,Ml=37809,bl=37810,Sl=37811,wl=37812,Tl=37813,El=37814,Al=37815,Cl=37816,Rl=37817,Il=37818,Pl=37819,Ll=37820,Dl=37821,Nl=36492,Ul=36494,Ol=36495,Fl=36283,Bl=36284,yo=36285,zl=36286;var Br=2300,wa=2301,pa=2302,Hc=2303,Wc=2400,Xc=2401,Yc=2402;var Bd=3200;var kl=0,zd=1,Si="",Ue="srgb",zr="srgb-linear",kr="linear",oe="srgb";var ma=7680;var kd=519,Gd=512,Vd=513,Hd=514,yh=515,Wd=516,Xd=517,Mh=518,bh=519,Sh=35044;var wh="300 es",Cn=2e3,Xs=2001;function _p(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=Gr("canvas");return i.style.display="block",i}var Pu={},Ys=null;function Vr(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function qd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=qd(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=qd(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Nr(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,Dt(...i))}function $d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zd={[ga]:ga,[xa]:Ma,[va]:va,[Hs]:ya,[_a]:_a,[Ma]:xa,[ba]:ba,[ya]:Hs},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,Gs=Math.PI/180,qs=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Th(i,t){return(i%t+t)%t}function vp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function Mp(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function bp(i,t=1){return t-Math.abs(Th(i,t*2)-t)}function Sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ep(i,t){return i+Math.random()*(t-i)}function Ap(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(i){return i*Gs}function Ip(i){return i*qs}function Pp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),h=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*h,a*u,a*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(i,t){if(t.constructor===Float32Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ch(i,t){if(t.constructor===Float32Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vl={DEG2RAD:Gs,RAD2DEG:qs,generateUUID:Yi,clamp:Zt,euclideanModulo:Th,mapLinear:vp,inverseLerp:yp,lerp:Ur,damp:Mp,pingpong:bp,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:Cp,degToRad:Rp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Eh,setQuaternionFromProperEuler:Dp,normalize:Ch,denormalize:Ah},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*_;m<0&&(d=-d,h=-h,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+_*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-a*h,t[e+2]=c*p+u*h+a*d-l*f,t[e+3]=u*p-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),h=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new C,Du=new _n,zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],w=s[4],S=s[7],A=s[2],T=s[5],x=s[8];return r[0]=o*_+a*y+l*A,r[3]=o*m+a*w+l*T,r[6]=o*g+a*S+l*x,r[1]=c*_+u*y+f*A,r[4]=c*m+u*w+f*T,r[7]=c*g+u*S+f*x,r[2]=d*_+h*y+p*A,r[5]=d*m+h*w+p*T,r[8]=d*g+h*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new zt,Nu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var ee=Np();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Gr("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vc(s[o].image)):r.push(vc(s[o]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Op=0,yc=new C,sn=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=nn,o=Mi,a=$n,l=hn,c=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Yi(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=dh;sn.DEFAULT_ANISOTROPY=1;var Se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(h+1)/2,A=(g+1)/2,T=(u+d)/4,x=(f+_)/4,b=(p+m)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,f,d,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,h,p,_,m)}set(t,e,n,s,r,o,a,l,c,u,f,d,h,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,_=c*f;e[0]=d+_*a,e[4]=p*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=h*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+_,e[5]=o*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Bp)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ii.crossVectors(n,mn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ii.crossVectors(n,mn)),Ii.normalize(),Bo.crossVectors(mn,Ii),s[0]=Ii.x,s[4]=Bo.x,s[8]=mn.x,s[1]=Ii.y,s[5]=Bo.y,s[9]=mn.y,s[2]=Ii.z,s[6]=Bo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],w=n[7],S=n[11],A=n[15],T=s[0],x=s[4],b=s[8],N=s[12],P=s[1],F=s[5],k=s[9],X=s[13],I=s[2],W=s[6],$=s[10],H=s[14],rt=s[3],q=s[7],nt=s[11],it=s[15];return r[0]=o*T+a*P+l*I+c*rt,r[4]=o*x+a*F+l*W+c*q,r[8]=o*b+a*k+l*$+c*nt,r[12]=o*N+a*X+l*H+c*it,r[1]=u*T+f*P+d*I+h*rt,r[5]=u*x+f*F+d*W+h*q,r[9]=u*b+f*k+d*$+h*nt,r[13]=u*N+f*X+d*H+h*it,r[2]=p*T+_*P+m*I+g*rt,r[6]=p*x+_*F+m*W+g*q,r[10]=p*b+_*k+m*$+g*nt,r[14]=p*N+_*X+m*H+g*it,r[3]=y*T+w*P+S*I+A*rt,r[7]=y*x+w*F+S*W+A*q,r[11]=y*b+w*k+S*$+A*nt,r[15]=y*N+w*X+S*H+A*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*h-c*d,w=a*h-c*f,S=a*d-l*f,A=o*h-c*u,T=o*d-l*u,x=o*f-a*u;return e*(_*y-m*w+g*S)-n*(p*y-m*A+g*T)+s*(p*w-_*A+g*x)-r*(p*S-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*a-n*o,w=e*l-s*o,S=e*c-r*o,A=n*l-s*a,T=n*c-r*a,x=s*c-r*l,b=u*_-f*p,N=u*m-d*p,P=u*g-h*p,F=f*m-d*_,k=f*g-h*_,X=d*g-h*m,I=y*X-w*k+S*F+A*P-T*N+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return t[0]=(a*X-l*k+c*F)*W,t[1]=(s*k-n*X-r*F)*W,t[2]=(_*x-m*T+g*A)*W,t[3]=(d*T-f*x-h*A)*W,t[4]=(l*P-o*X-c*N)*W,t[5]=(e*X-s*P+r*N)*W,t[6]=(m*S-p*x-g*w)*W,t[7]=(u*x-d*S+h*w)*W,t[8]=(o*k-a*P+c*b)*W,t[9]=(n*P-e*k-r*b)*W,t[10]=(p*T-_*S+g*y)*W,t[11]=(f*S-u*T-h*y)*W,t[12]=(a*N-o*F-l*b)*W,t[13]=(e*F-n*N+s*b)*W,t[14]=(_*w-p*A-m*y)*W,t[15]=(u*A-f*w+d*y)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,p=r*f,_=o*u,m=o*f,g=a*f,y=l*c,w=l*u,S=l*f,A=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(h+S)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(h-S)*T,s[5]=(1-(d+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+w)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),On.copy(this);let c=1/o,u=1/a,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Cn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Cn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xs)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Cn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Xs)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new C,On=new he,Fp=new C(0,0,0),Bp=new C(1,1,1),Ii=new C,Bo=new C,mn=new C,Ou=new he,Fu=new _n,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Bu=new C,Es=new _n,hi=new he,zo=new C,Er=new C,kp=new C,Gp=new _n,zu=new C(1,0,0),ku=new C(0,1,0),Gu=new C(0,0,1),Vu={type:"added"},Vp={type:"removed"},As={type:"childadded",child:null},Mc={type:"childremoved",child:null},Oe=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new _i,n=new _n,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Er,zo,this.up):hi.lookAt(zo,Er,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(hi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),As.child=t,this.dispatchEvent(As),As.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new C(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Th(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ee.workingToColorSpace(Je.copy(this),t),Math.round(Zt(Je.r*255,0,255))*65536+Math.round(Zt(Je.g*255,0,255))*256+Math.round(Zt(Je.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ue){ee.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(ko);let n=Ur(Pi.h,ko.h,e),s=Ur(Pi.s,ko.s,e),r=Ur(Pi.l,ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Bt;Bt.NAMES=Jd;var Wr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ks=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new C,ui=new C,Sc=new C,di=new C,Cs=new C,Rs=new C,Hu=new C,wc=new C,Tc=new C,Ec=new C,Ac=new Se,Cc=new Se,Rc=new Se,ti=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ui.subVectors(n,e),Sc.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ui),l=Fn.dot(Sc),c=ui.dot(ui),u=ui.dot(Sc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ac.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ac.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ui.subVectors(t,e),Fn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Rs.subVectors(r,n),wc.subVectors(t,n);let l=Cs.dot(wc),c=Rs.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let u=Cs.dot(Tc),f=Rs.dot(Tc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Cs,o);Ec.subVectors(t,r);let h=Cs.dot(Ec),p=Rs.dot(Ec);if(p>=0&&h<=p)return e.copy(r);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Rs,a);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return Hu.subVectors(r,s),a=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(Hu,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),Vo.subVectors(this.max,Ar),Is.subVectors(t.a,Ar),Ps.subVectors(t.b,Ar),Ls.subVectors(t.c,Ar),Li.subVectors(Ps,Is),Di.subVectors(Ls,Ps),ss.subVectors(Is,Ls);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ss.z,ss.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ss.z,0,-ss.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ss.y,ss.x,0];return!Ic(e,Is,Ps,Ls,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Is,Ps,Ls,Vo))?!1:(Ho.crossVectors(Li,Di),e=[Ho.x,Ho.y,Ho.z],Ic(e,Is,Ps,Ls,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new C,new C,new C,new C,new C,new C,new C,new C],Bn=new C,Go=new Ui,Is=new C,Ps=new C,Ls=new C,Li=new C,Di=new C,ss=new C,Ar=new C,Vo=new C,Ho=new C,rs=new C;function Ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ie=new C,Wo=new _t,Wp=0,je=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ah(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ch(t,this.array)}};var Xr=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xp=new Ui,Cr=new C,Pc=new C,Oi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Pc)),this.expandByPoint(Cr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yp=0,An=new he,Lc=new Oe,Ds=new C,gn=new Ui,Rr=new Ui,He=new C,me=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_p(t)?Yr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(gn.min,Rr.min),gn.expandByPoint(He),He.addVectors(gn.max,Rr.max),gn.expandByPoint(He)):(gn.expandByPoint(Rr.min),gn.expandByPoint(Rr.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)He.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),He.add(Ds)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new C,l[N]=new C;let u=new C,f=new C,d=new C,h=new _t,p=new _t,_=new _t,m=new C,g=new C;function y(N,P,F){c[N]=c[P]=c[F]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,F),h.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,F),f.sub(u),d.sub(u),p.sub(h),_.sub(h);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(k),a[N].add(m),a[P].add(m),a[F].add(m),l[N].add(g),l[P].add(g),l[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,P=w.length;N<P;++N){let F=w[N],k=F.start,X=F.count;for(let I=k,W=k+X;I<W;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new C,A=new C,T=new C,x=new C;function b(N){T.fromBufferAttribute(s,N),x.copy(T);let P=a[N];S.copy(P),S.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(x,P);let k=A.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,k)}for(let N=0,P=n.count;N<P;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,f=new C;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new je(d,u,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var en=new C,js=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ah(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ch(t,this.data.array)}},Dc=new C,qp=new C,$p=new zt,Ke=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,kn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=hr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ke().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qs=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Ir=new C,Us=new C,Os=new C,Fs=new _t,Pr=new _t,Kd=new he,Xo=new C,Lr=new C,Yo=new C,Xu=new _t,Nc=new _t,Yu=new _t,$r=class extends Oe{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qr(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new js(n,3,0,!1)),Ns.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;qo(Xo.set(-.5,-.5,0),Os,o,Us,s,r),qo(Lr.set(.5,-.5,0),Os,o,Us,s,r),qo(Yo.set(.5,.5,0),Os,o,Us,s,r),Xu.set(0,0),Nc.set(1,0),Yu.set(1,1);let a=t.ray.intersectTriangle(Xo,Lr,Yo,!1,Ir);if(a===null&&(qo(Lr.set(-.5,.5,0),Os,o,Us,s,r),Nc.set(0,1),a=t.ray.intersectTriangle(Xo,Yo,Lr,!1,Ir),a===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:ti.getInterpolation(Ir,Xo,Lr,Yo,Xu,Nc,Yu,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function qo(i,t,e,n,s,r){Fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Fs.x-s*Fs.y,Pr.y=s*Fs.x+r*Fs.y):Pr.copy(Fs),i.copy(t),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(Kd)}var pi=new C,Uc=new C,$o=new C,Zo=new C,xi=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=Zo.dot(this.direction),l=-Zo.dot($o),c=Zo.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*l-a,d=o*a-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uc).addScaledVector($o,d),h}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,h=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,w=n.z-o.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(u),x,b,N,P,F,k,X,I,W,$,H,rt;if(S>=A&&S>=T?(N=l,k=f,W=p,rt=g,l>=0?(x=c,b=u,P=d,F=h,X=_,I=m,$=y,H=w):(x=u,b=c,P=h,F=d,X=m,I=_,$=w,H=y)):A>=T?(N=c,k=d,W=_,rt=y,c>=0?(x=u,b=l,P=h,F=f,X=m,I=p,$=w,H=g):(x=l,b=u,P=f,F=h,X=p,I=m,$=g,H=w)):(N=u,k=h,W=m,rt=w,u>=0?(x=l,b=c,P=f,F=d,X=p,I=_,$=g,H=y):(x=c,b=l,P=d,F=f,X=_,I=p,$=y,H=g)),N===0)return null;let q=x/N,nt=b/N,it=1/N,Ct=P-q*k,Gt=F-nt*k,j=X-q*W,yt=I-nt*W,Tt=$-q*rt,Nt=H-nt*rt,Mt=Tt*yt-Nt*j,Wt=Ct*Nt-Gt*Tt,Ce=j*Gt-yt*Ct;if(s){if(Mt<0||Wt<0||Ce<0)return null}else if((Mt<0||Wt<0||Ce<0)&&(Mt>0||Wt>0||Ce>0))return null;let Ot=Mt+Wt+Ce;if(Ot===0)return null;let le=it*(Mt*k+Wt*W+Ce*rt);return(Ot>0?le<0:le>0)?null:this.at(le/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new he,os=new xi,Jo=new Oi,$u=new C,Ko=new C,jo=new C,Qo=new C,Oc=new C,ta=new C,Zu=new C,ea=new C,Rn=class extends Oe{constructor(t=new me,e=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Oc.fromBufferAttribute(f,t),o?ta.addScaledVector(Oc,u):ta.addScaledVector(Oc.sub(e),u))}e.add(ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Jo.containsPoint(os.origin)===!1&&(os.intersectSphere(Jo,$u)===null||os.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(qu.copy(r).invert(),os.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),w=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,A=w;S<A;S+=3){let T=a.getX(S),x=a.getX(S+1),b=a.getX(S+2);s=na(this,g,t,n,c,u,f,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);s=na(this,o,t,n,c,u,f,y,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),w=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=y,A=w;S<A;S+=3){let T=S,x=S+1,b=S+2;s=na(this,g,t,n,c,u,f,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let y=m,w=m+1,S=m+2;s=na(this,o,t,n,c,u,f,y,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jp(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ko),i.getVertexPosition(l,jo),i.getVertexPosition(c,Qo);let u=Jp(i,t,e,n,Ko,jo,Qo,Zu);if(u){let f=new C;ti.getBarycoord(Zu,Ko,jo,Qo,f),s&&(u.uv=ti.getInterpolatedAttribute(s,a,l,c,f,new _t)),r&&(u.uv1=ti.getInterpolatedAttribute(r,a,l,c,f,new _t)),o&&(u.normal=ti.getInterpolatedAttribute(o,a,l,c,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};ti.getNormal(Ko,jo,Qo,d.normal),u.face=d,u.barycoord=f}return u}var Ca=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,u=We,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=new Oi,Kp=new _t(.5,.5),ia=new C,Fi=class{constructor(t=new Ke,e=new Ke,n=new Ke,s=new Ke,r=new Ke,o=new Ke){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,h-u,g-p,A-y).normalize(),s[1].setComponents(c+o,h+u,g+p,A+y).normalize(),s[2].setComponents(c+a,h+f,g+_,A+w).normalize(),s[3].setComponents(c-a,h-f,g-_,A-w).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,h-d,g-m,A-S).normalize();else if(s[4].setComponents(c-l,h-d,g-m,A-S).normalize(),e===Cn)s[5].setComponents(c+l,h+d,g+m,A+S).normalize();else if(e===Xs)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=Kp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new he,Ra=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bi=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ia=new C,Pa=new C,Ku=new he,Dr=new xi,sa=new Oi,Fc=new C,ju=new C,La=class extends Oe{constructor(t=new me,e=new Bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ia.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ia.distanceTo(Pa);t.setAttribute("lineDistance",new Jt(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Ku.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=h,m=p-1;_<m;_+=c){let g=u.getX(_),y=u.getX(_+1),w=ra(this,t,Dr,l,g,y,_);w&&e.push(w)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(h),g=ra(this,t,Dr,l,_,m,p-1);g&&e.push(g)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=h,m=p-1;_<m;_+=c){let g=ra(this,t,Dr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=ra(this,t,Dr,l,p-1,h,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ra(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ia.fromBufferAttribute(a,s),Pa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ia,Pa,Fc,ju)>n)return;Fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fc);if(!(c<t.near||c>t.far))return{distance:c,point:ju.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qu=new C,td=new C,cs=class extends La{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qu.fromBufferAttribute(e,s),td.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qu.distanceTo(td);t.setAttribute("lineDistance",new Jt(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tr=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ed=new he,qc=new xi,oa=new Oi,aa=new C,Zr=class extends Oe{constructor(t=new me,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;ed.copy(s).invert(),qc.copy(t.ray).applyMatrix4(ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=d,_=h;p<_;p++){let m=c.getX(p);aa.fromBufferAttribute(f,m),nd(aa,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let p=d,_=h;p<_;p++)aa.fromBufferAttribute(f,p),nd(aa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nd(i,t,e,n,s,r,o){let a=qc.distanceSqToPoint(i);if(a<e){let l=new C;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jr=class extends sn{constructor(t=[],e=ds,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zi=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends sn{constructor(t,e,n=Xn,s,r,o,a=We,l=We,c,u=gi,f=1){if(u!==gi&&u!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends vi{constructor(t,e=Xn,n=ds,s,r,o=We,a=We,l,c=gi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function p(_,m,g,y,w,S,A,T,x,b,N){let P=S/x,F=A/b,k=S/2,X=A/2,I=T/2,W=x+1,$=b+1,H=0,rt=0,q=new C;for(let nt=0;nt<$;nt++){let it=nt*F-X;for(let Ct=0;Ct<W;Ct++){let Gt=Ct*P-k;q[_]=Gt*y,q[m]=it*w,q[g]=I,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=T>0?1:-1,u.push(q.x,q.y,q.z),f.push(Ct/x),f.push(1-nt/b),H+=1}}for(let nt=0;nt<b;nt++)for(let it=0;it<x;it++){let Ct=d+it+W*nt,Gt=d+it+W*(nt+1),j=d+(it+1)+W*(nt+1),yt=d+(it+1)+W*nt;l.push(Ct,Gt,yt),l.push(Gt,j,yt),rt+=6}a.addGroup(h,rt,N),h+=rt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qr=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new C,u=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},er=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(h,2));function y(){let S=new C,A=new C,T=0,x=(e-t)/n;for(let b=0;b<=r;b++){let N=[],P=b/r,F=P*(e-t)+t;for(let k=0;k<=s;k++){let X=k/s,I=X*l+a,W=Math.sin(I),$=Math.cos(I);A.x=F*W,A.y=-P*n+m,A.z=F*$,f.push(A.x,A.y,A.z),S.set(W,x,$).normalize(),d.push(S.x,S.y,S.z),h.push(X,1-P),N.push(p++)}_.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let P=_[N][b],F=_[N+1][b],k=_[N+1][b+1],X=_[N][b+1];(t>0||N!==0)&&(u.push(P,F,X),T+=3),(e>0||N!==r-1)&&(u.push(F,k,X),T+=3)}c.addGroup(g,T,0),g+=T}function w(S){let A=p,T=new _t,x=new C,b=0,N=S===!0?t:e,P=S===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*P,0),d.push(0,P,0),h.push(.5,.5),p++;let F=p;for(let k=0;k<=s;k++){let I=k/s*l+a,W=Math.cos(I),$=Math.sin(I);x.x=N*$,x.y=m*P,x.z=N*W,f.push(x.x,x.y,x.z),d.push(0,P,0),T.x=W*.5+.5,T.y=$*.5*P+.5,h.push(T.x,T.y),p++}for(let k=0;k<s;k++){let X=A+k,I=F+k;S===!0?u.push(I,I+1,X):u.push(I+1,I,X),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yi=class i extends er{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var la=new C,ca=new C,Bc=new C,ha=new ti,to=class extends me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d=new Map,h=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:g}=ha;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ha.getNormal(Bc),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let w=(y+1)%3,S=f[y],A=f[w],T=ha[u[y]],x=ha[u[w]],b=`${S}_${A}`,N=`${A}_${S}`,P=d.get(N);P?(Bc.dot(P.normal)<=r&&(h.push(T.x,T.y,T.z),h.push(x.x,x.y,x.z)),d.set(N,null)):d.has(b)||d.set(b,{index0:c[y],index1:c[w],normal:Bc.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:m}=p;la.fromBufferAttribute(a,_),ca.fromBufferAttribute(a,m),h.push(la.x,la.y,la.z),h.push(ca.x,ca.y,ca.z)}this.setAttribute("position",new Jt(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new he;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Zt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Zt(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var id=new C,sd=new C,zc=new Rh,kc=new Rh,Gc=new Rh,nr=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=id),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),zc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,_,m),kc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,_,m),Gc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),kc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Gc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(zc.calc(l),kc.calc(l),Gc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function jp(i,t){let e=1-i;return e*e*t}function Qp(i,t){return 2*(1-i)*i*t}function tm(i,t){return i*i*t}function Or(i,t,e,n){return jp(i,t)+Qp(i,e)+tm(i,n)}function em(i,t){let e=1-i;return e*e*e*t}function nm(i,t){let e=1-i;return 3*e*e*i*t}function im(i,t){return 3*(1-i)*i*i*t}function sm(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return em(i,t)+nm(i,e)+im(i,n)+sm(i,s)}var Na=class extends Pn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Pn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y),Fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Pn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Pn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Pn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Pn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,l.x,c.x,u.x,f.x),rd(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},rm=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:nr,CubicBezierCurve:Na,CubicBezierCurve3:Ua,EllipseCurve:eo,LineCurve:Oa,LineCurve3:Fa,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:no,SplineCurve:za});var Gn=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,h=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*d-o;for(let w=0;w<c;w++){let S=w*f-r;p.push(S,-y,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,S=y+c*(g+1),A=y+1+c*(g+1),T=y+1+c*g;h.push(w,S,T),h.push(S,A,T)}this.setIndex(h),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ir=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=t,d=(e-t)/s,h=new C,p=new _t;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;h.x=f*Math.cos(g),h.y=f*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,w=y,S=y+n+1,A=y+n+2,T=y+1;a.push(w,S,T),a.push(S,A,T)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var io=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new C,d=new C,h=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],w=g/n,S=o+w*a,A=t*Math.cos(S),T=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let N=b/e,P=s+N*r;f.x=-T*Math.cos(P),f.y=A,f.z=T*Math.sin(P),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(N+x,1-w),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=u[g][y+1],S=u[g][y],A=u[g+1][y],T=u[g+1][y+1];(g!==0||o>0)&&h.push(w,S,T),(g!==n-1||l<Math.PI)&&h.push(S,A,T)}this.setIndex(h),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new C,h=new C,p=new C;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(g,y,S),l.push(y,w,S)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var so=class i extends me{constructor(t=new no(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new _t,u=new C,f=[],d=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(h,2));function _(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),y(),g()}function m(w){u=t.getPointAt(w/e,u);let S=o.normals[w],A=o.binormals[w];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,b=Math.sin(x),N=-Math.cos(x);l.x=N*S.x+b*A.x,l.y=N*S.y+b*A.y,l.z=N*S.z+b*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){let A=(s+1)*(w-1)+(S-1),T=(s+1)*w+(S-1),x=(s+1)*w+S,b=(s+1)*(w-1)+S;p.push(A,T,b),p.push(T,x,b)}}function y(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(od(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var jd={clone:ps,merge:Qe},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ka=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ga=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-n;break;case Yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,l=2*n-e;break;case Yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-h)*m+(1.5+h)*_+.5*p,S=h*m-h*_;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+y*o[c+A]+w*o[l+A]+S*o[f+A];return r}},Wa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},Xa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,h=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=h*d+p*2,y=f[g],w=f[g+1],S=t*d+p*2,A=u[S],T=u[S+1],x=hm(n,e,y,A,s);r[p]=Qd(x,_,w,T,m)}return r}};function Qd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=cm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ua(t.settings)&&(n.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ua(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ua(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[h+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=wa;var Gi=class extends vn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Br;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var $a=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="number";var Za=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)_n.slerpFlat(r,0,o,c-a,o,c,l);return r}},ro=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends vn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Br;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new Ka,ja=class{constructor(t){this.manager=t!==void 0?t:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rr=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vc=new he,cd=new C,hd=new C,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},da=new C,fa=new _n,Qn=new C,ao=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,fa,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(da,fa,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new C,ud=new _t,dd=new _t,cn=class extends ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,ud,dd),e.subVectors(dd,ud)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $c=class extends oo{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hi=class extends ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends oo{constructor(){super(new Hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=-90,ks=1,ar=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new cn(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new cn(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new cn(zs,ks,t,e);a.layers=this.layers,this.add(a);let l=new cn(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new cn(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qa=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",um=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",dm="[^"+Ph.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",Lh),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),_m=new RegExp("^"+fm+pm+mm+gm+"$"),xm=["material","materials","bones","map"],Jc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(um,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Jc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var fd=new he,co=class{constructor(t,e,n=0,s=1/0){this.ray=new xi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(pd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(pd),n}};function pd(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kc(r[o],t,e,!0)}}var lr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ho=class extends cs{constructor(t=10,e=10,n=4473924,s=8947848){n=new Bt(n),s=new Bt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,h=0,p=-a;d<=e;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let _=d===r?n:s;_.toArray(c,h),h+=3,_.toArray(c,h),h+=3,_.toArray(c,h),h+=3,_.toArray(c,h),h+=3}let u=new me;u.setAttribute("position",new Jt(l,3)),u.setAttribute("color",new Jt(c,3));let f=new Bi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var uo=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Dh(i,t,e,n){let s=vm(n);switch(e){case _h:return i*t;case vh:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case vo:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Ul:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case hn:case fh:return{byteLength:1,components:1};case fr:case ph:case qn:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Xn:case sl:case Yn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tm(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){let p=f[d],_=f[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){let _=f[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Am=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,S0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:Em,alphahash_pars_fragment:Am,alphamap_fragment:Cm,alphamap_pars_fragment:Rm,alphatest_fragment:Im,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Om,beginnormal_vertex:Fm,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:Ym,color_pars_vertex:qm,color_vertex:$m,common:Zm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Km,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:_0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:E0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:F0,morphinstance_vertex:B0,morphcolor_vertex:z0,morphnormal_vertex:k0,morphtarget_pars_vertex:G0,morphtarget_vertex:V0,normal_fragment_begin:H0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:Y0,normal_vertex:q0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:j0,opaque_fragment:Q0,packing:tg,premultiplied_alpha_fragment:eg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:_g,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Tg,background_frag:Eg,backgroundCube_vert:Ag,backgroundCube_frag:Cg,cube_vert:Rg,cube_frag:Ig,depth_vert:Pg,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Og,linedashed_vert:Fg,linedashed_frag:Bg,meshbasic_vert:zg,meshbasic_frag:kg,meshlambert_vert:Gg,meshlambert_frag:Vg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:qg,meshphong_frag:$g,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:jg,points_vert:Qg,points_frag:t_,shadow_vert:e_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},vt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ri={basic:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Qe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Qe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Qe([vt.points,vt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Qe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Qe([vt.common,vt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Qe([vt.sprite,vt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:Qe([vt.common,vt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:Qe([vt.lights,vt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ri.physical={uniforms:Qe([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Hl={r:0,b:0,g:0},r_=new he,wf=new zt;wf.set(-1,0,0,0,1,0,0,0,1);function o_(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,u=null,f=0,d=null;function h(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let S=y.backgroundBlurriness>0;w=t.get(w,S)}return w}function p(y){let w=!1,S=h(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,w){let S=h(w);S&&S.isCubeTexture?(c===void 0&&(c=new Rn(new In(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ps(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wf),c.material.toneMapped=ee.getTransfer(S.colorSpace)!==oe,(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Rn(new Gn(2,2),new ni({name:"BackgroundMaterial",uniforms:ps(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ee.getTransfer(S.colorSpace)!==oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Hl,Ih(i)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function a_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,k,X,I,W){let $=!1,H=f(F,I,X,k);r!==H&&(r=H,c(r.object)),$=h(F,I,X,W),$&&p(F,I,X,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(F,k,X,I),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function f(F,k,X,I){let W=I.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let H=F.isInstancedMesh===!0?F.id:0,rt=$[H];rt===void 0&&(rt={},$[H]=rt);let q=rt[X.id];q===void 0&&(q={},rt[X.id]=q);let nt=q[W];return nt===void 0&&(nt=d(l()),q[W]=nt),nt}function d(F){let k=[],X=[],I=[];for(let W=0;W<e;W++)k[W]=0,X[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:I,object:F,attributes:{},index:null}}function h(F,k,X,I){let W=r.attributes,$=k.attributes,H=0,rt=X.getAttributes();for(let q in rt)if(rt[q].location>=0){let it=W[q],Ct=$[q];if(Ct===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Ct=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Ct=F.instanceColor)),it===void 0||it.attribute!==Ct||Ct&&it.data!==Ct.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(F,k,X,I){let W={},$=k.attributes,H=0,rt=X.getAttributes();for(let q in rt)if(rt[q].location>=0){let it=$[q];it===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(it=F.instanceColor));let Ct={};Ct.attribute=it,it&&it.data&&(Ct.data=it.data),W[q]=Ct,H++}r.attributes=W,r.attributesNum=H,r.index=I}function _(){let F=r.newAttributes;for(let k=0,X=F.length;k<X;k++)F[k]=0}function m(F){g(F,0)}function g(F,k){let X=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;X[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),W[F]!==k&&(i.vertexAttribDivisor(F,k),W[F]=k)}function y(){let F=r.newAttributes,k=r.enabledAttributes;for(let X=0,I=k.length;X<I;X++)k[X]!==F[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function w(F,k,X,I,W,$,H){H===!0?i.vertexAttribIPointer(F,k,X,W,$):i.vertexAttribPointer(F,k,X,I,W,$)}function S(F,k,X,I){_();let W=I.attributes,$=X.getAttributes(),H=k.defaultAttributeValues;for(let rt in $){let q=$[rt];if(q.location>=0){let nt=W[rt];if(nt===void 0&&(rt==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),rt==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor)),nt!==void 0){let it=nt.normalized,Ct=nt.itemSize,Gt=t.get(nt);if(Gt===void 0)continue;let j=Gt.buffer,yt=Gt.type,Tt=Gt.bytesPerElement,Nt=yt===i.INT||yt===i.UNSIGNED_INT||nt.gpuType===sl;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,Wt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ce=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Ot=0;Ot<q.locationSize;Ot++)g(q.location+Ot,Mt.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ot=0;Ot<q.locationSize;Ot++)w(q.location+Ot,Ct/q.locationSize,yt,it,Wt*Tt,(Ce+Ct/q.locationSize*Ot)*Tt,Nt)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)g(q.location+Mt,nt.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)m(q.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Mt=0;Mt<q.locationSize;Mt++)w(q.location+Mt,Ct/q.locationSize,yt,it,Ct*Tt,Ct/q.locationSize*Mt*Tt,Nt)}}else if(H!==void 0){let it=H[rt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(q.location,it);break;case 3:i.vertexAttrib3fv(q.location,it);break;case 4:i.vertexAttrib4fv(q.location,it);break;default:i.vertexAttrib1fv(q.location,it)}}}}y()}function A(){N();for(let F in n){let k=n[F];for(let X in k){let I=k[X];for(let W in I){let $=I[W];for(let H in $)u($[H].object),delete $[H];delete I[W]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let X in k){let I=k[X];for(let W in I){let $=I[W];for(let H in $)u($[H].object),delete $[H];delete I[W]}}delete n[F.id]}function x(F){for(let k in n){let X=n[k];for(let I in X){let W=X[I];if(W[F.id]===void 0)continue;let $=W[F.id];for(let H in $)u($[H].object),delete $[H];delete W[F.id]}}}function b(F){for(let k in n){let X=n[k],I=F.isInstancedMesh===!0?F.id:0,W=X[I];if(W!==void 0){for(let $ in W){let H=W[$];for(let rt in H)u(H[rt].object),delete H[rt];delete W[$]}delete X[I],Object.keys(X).length===0&&delete n[k]}}}function N(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function l_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==$n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hn&&x!==Yn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:T}}function h_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ke,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,w=y*4,S=g.clippingState||null;l.value=S,S=u(p,d,w,h);for(let A=0;A!==w;++A)S[A]=e[A];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=h+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=h;w!==_;++w,S+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var So=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new In(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:hs});r.uniforms.tEquirect.value=e;let o=new Rn(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=nn),new ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ef=256,u_=3,d_=20,Tf=256,Ef=16,f_=3,p_=new C,m_=new Bt,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Rn(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=p_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(m_));let m=new ar(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,Eh(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===dr?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nf(t,!1,!1),n=Math.log2(t)-u_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=__());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-f_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nf(i,t,e){return new So(i,{minFilter:Mi,generateMipmaps:t,type:qn,colorSpace:zr,depthBuffer:e})}function To(i,t,e){return new ni({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:on,blending:hs,depthTest:!1,depthWrite:!1})}function g_(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x_(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sf(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rf(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===el||h===nl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new So(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===el||h===nl,_=h===ds||h===dr;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Xl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Xl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,h){return h===el?d.mapping=ds:h===nl&&(d.mapping=dr),d}function l(d){let h=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Nr("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?Yr:Xr,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,N=0;b<y;b+=3){let P=x[b+0],F=x[b+1],k=x[b+2];A[N++]=P,A[N++]=F,A[N++]=F,A[N++]=k,A[N++]=k,A[N++]=P}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let N=x+0,P=x+1,F=x+2;A[b++]=N,A[b++]=P,A[b++]=P,A[b++]=F,A[b++]=F,A[b++]=N}}S.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,S)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function b_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*o,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let _=0;for(let m=0;m<h;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;h===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=a.attributes.position.count*w,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*A*4*f),x=new Hr(T,S,A,f);x.type=Yn,x.needsUpdate=!0;let b=w*4;for(let P=0;P<f;P++){let F=m[P],k=g[P],X=y[P],I=S*A*4*P;for(let W=0;W<F.count;W++){let $=W*b;h===!0&&(s.fromBufferAttribute(F,W),T[I+$+0]=s.x,T[I+$+1]=s.y,T[I+$+2]=s.z,T[I+$+3]=0),p===!0&&(s.fromBufferAttribute(k,W),T[I+$+4]=s.x,T[I+$+5]=s.y,T[I+$+6]=s.z,T[I+$+7]=0),_===!0&&(s.fromBufferAttribute(X,W),T[I+$+8]=s.x,T[I+$+9]=s.y,T[I+$+10]=s.z,T[I+$+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new _t(S,A)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function T_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var E_={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ur]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function A_(i,t,e,n,s,r){let o=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new me;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Rn(u,f),h=new Hi(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,w=[],S=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){w=A,S=w.length>0&&w[0].isRenderPass===!0;let T=o.width,x=o.height;w.length>0&&a===null&&(a=new xn(T,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(T,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(N=>N.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new vi(T,x),r===!0&&(c.format=bi,c.type=fs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let N=0;N<w.length;N++){let P=w[N];P.setSize&&P.setSize(T,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===ii&&w.length===0)return!1;if(y=T,T!==null){let x=T.width,b=T.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return S===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=ii,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=g,m=!0;let x=o,b=a;for(let N=0;N<w.length;N++){let P=w[N];P.enabled!==!1&&(P.render(A,b,x,T),P.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,f.defines={},ee.getTransfer(p)===oe&&(f.defines.SRGB_TRANSFER="");let N=E_[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(d,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Af=new sn,Cf=new vi(1,1),Rf=new Kr(1),If=new Hr,Pf=new Aa,Lf=new Jr,of=[],af=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),Be(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),Be(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),Be(e,n)}}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function ql(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(Cf):r=Af,e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pf,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(Rf):r=Lf,e.setTextureCube(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||If,s)}function q_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return O_;case 35668:case 35672:return F_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return Y_}}function $_(i,t){i.uniform1fv(this.addr,t)}function Z_(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function K_(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function j_(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q_(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tx(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ex(i,t){i.uniform1iv(this.addr,t)}function nx(i,t){i.uniform2iv(this.addr,t)}function ix(i,t){i.uniform3iv(this.addr,t)}function sx(i,t){i.uniform4iv(this.addr,t)}function rx(i,t){i.uniform1uiv(this.addr,t)}function ox(i,t){i.uniform2uiv(this.addr,t)}function ax(i,t){i.uniform3uiv(this.addr,t)}function lx(i,t){i.uniform4uiv(this.addr,t)}function cx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ql(Cf):o=Af;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function hx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function ux(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ql(Rf):o=Lf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function dx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||If,r[o])}function fx(i){switch(i){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return K_;case 35674:return j_;case 35675:return Q_;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q_(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function uf(i,t){i.seq.push(t),i.map[t.id]=t}function px(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uf(e,c===void 0?new Oh(a,i,t):new Fh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Bh(a),uf(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);px(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mx=37297,gx=0;function _x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ff=new zt;function xx(i){ee._getMatrix(ff,ee.workingColorSpace,i);let t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(t),a)}else return r}function vx(i,t){let e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[oh]:"Linear",[ah]:"Reinhard",[lh]:"Cineon",[ur]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function Mx(i,t){let e=yx[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new C;function bx(){ee.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function wx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bo(i){return i!==""}function mf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(Ex,Ax)}function Ax(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(Cx,Rx)}function Rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ix={[fo]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Px(i){return Ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[dr]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[rh]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Px(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dx(e),f=Ux(e),d=Sx(e),h=wx(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(bo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(bo).join(`
`),m.length>0&&(m+=`
`)):(_=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),m=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ii?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,vx("linearToOutputTexel",e.outputColorSpace),bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=zh(o),o=mf(o,e),o=gf(o,e),a=zh(a),a=mf(a,e),a=gf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,w=g+m+a,S=df(s,s.VERTEX_SHADER,y),A=df(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(A)||"",I=F.trim(),W=k.trim(),$=X.trim(),H=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,A);else{let q=pf(s,S,"vertex"),nt=pf(s,A,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+q+`
`+nt)}else I!==""?Dt("WebGLProgram: Program Info Log:",I):(W===""||$==="")&&(rt=!1);rt&&(P.diagnostics={runnable:H,programLog:I,vertexShader:{log:W,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(S),s.deleteShader(A),x=new pr(s,p),b=Tx(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,mx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}var Fx=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Bx(i){return i===Xi||i===vo||i===yo}function zx(i,t,e,n,s,r){let o=new Zs,a=new kh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,N,P,F,k){let X=P.fog,I=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||W,$),rt=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let nt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=nt!==void 0?nt.length:0,Ct=0;I.morphAttributes.position!==void 0&&(Ct=1),I.morphAttributes.normal!==void 0&&(Ct=2),I.morphAttributes.color!==void 0&&(Ct=3);let Gt,j,yt,Tt;if(rt){let xt=ri[rt];Gt=xt.vertexShader,j=xt.fragmentShader}else{Gt=x.vertexShader,j=x.fragmentShader;let xt=a.getVertexShaderStage(x),ce=a.getFragmentShaderStage(x);a.update(x,xt,ce),yt=xt.id,Tt=ce.id}let Nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,Ce=F.isBatchedMesh===!0,Ot=!!x.map,le=!!x.matcap,fe=!!H,jt=fe&&H.isPMREMTexture===!0,Xe=!!x.aoMap,De=!!x.lightMap,ln=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,Kn=!!x.displacementMap,ke=!!x.emissiveMap,Sn=!!x.metalnessMap,wn=!!x.roughnessMap,Tn=x.anisotropy>0,U=x.clearcoat>0,En=x.diffuseRoughness>0,Me=x.dispersion>0,be=x.retroreflectivity>0,gt=x.iridescence>0,Ne=x.sheen>0,Ut=x.transmission>0,kt=Tn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,st=En&&!!x.diffuseRoughnessMap,et=gt&&!!x.iridescenceMap,ct=gt&&!!x.iridescenceThicknessMap,pt=Ne&&!!x.sheenColorMap,Z=Ne&&!!x.sheenRoughnessMap,K=!!x.specularMap,ut=!!x.specularColorMap,R=!!x.specularIntensityMap,Q=Ut&&!!x.transmissionMap,Y=Ut&&!!x.thicknessMap,dt=!!x.gradientMap,lt=!!x.alphaMap,ht=x.alphaTest>0,Pt=!!x.alphaHash,qt=!!x.extensions,ot=ii;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Lt=jt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Yt={shaderID:rt,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:j,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Ce,batchingColor:Ce&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:le,envMap:fe,envMapMode:fe&&H.mapping,envMapPMREM:jt,envMapMaxLod:jt?Lt.length-1:null,envMapSize:jt?Lt[0].width:null,aoMap:Xe,lightMap:De,bumpMap:ln,normalMap:we,displacementMap:Kn,emissiveMap:ke,normalMapObjectSpace:we&&x.normalMapType===zd,normalMapTangentSpace:we&&x.normalMapType===kl,packedNormalMap:we&&x.normalMapType===kl&&Bx(x.normalMap.format),metalnessMap:Sn,roughnessMap:wn,anisotropy:Tn,anisotropyMap:kt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:En,diffuseRoughnessMap:st,dispersion:Me,retroreflection:be,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:Ne,sheenColorMap:pt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ut,specularIntensityMap:R,transmission:Ut,transmissionMap:Q,thicknessMap:Y,gradientMap:dt,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:Pt,combine:x.combine,mapUv:Ot&&h(x.map.channel),aoMapUv:Xe&&h(x.aoMap.channel),lightMapUv:De&&h(x.lightMap.channel),bumpMapUv:ln&&h(x.bumpMap.channel),normalMapUv:we&&h(x.normalMap.channel),displacementMapUv:Kn&&h(x.displacementMap.channel),emissiveMapUv:ke&&h(x.emissiveMap.channel),metalnessMapUv:Sn&&h(x.metalnessMap.channel),roughnessMapUv:wn&&h(x.roughnessMap.channel),anisotropyMapUv:kt&&h(x.anisotropyMap.channel),clearcoatMapUv:E&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(x.sheenRoughnessMap.channel),specularMapUv:K&&h(x.specularMap.channel),specularColorMapUv:ut&&h(x.specularColorMap.channel),specularIntensityMapUv:R&&h(x.specularIntensityMap.channel),transmissionMapUv:Q&&h(x.transmissionMap.channel),thicknessMapUv:Y&&h(x.thicknessMap.channel),alphaMapUv:lt&&h(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(we||Tn),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Ot||lt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=d[x.type],N;if(b){let P=ri[b];N=jd.clone(P.uniforms)}else N=x.uniforms;return N}function w(x,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new Ox(i,b,x,s),c.push(N),u.set(b,N)),N}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:T}}function kx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,_,m,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:h,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=p,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,h,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,h,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,h,p,_,m,g){let y=a(d,h,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,h){e.length>1&&e.sort(d||Gx),n.length>1&&n.sort(h||vf),s.length>1&&s.sort(h||vf)}function f(){for(let d=t,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Bt};break;case"SpotLight":e={position:new C,direction:new C,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xx=0;function Yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qx(i){let t=new Hx,e=Wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new he,o=new he;function a(c){let u=0,f=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,y=0,w=0,S=0,A=0,T=0,x=0,b=0,N=0,P=0;c.sort(Yx);for(let k=0,X=c.length;k<X;k++){let I=c[k],W=I.color,$=I.intensity,H=I.distance,rt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xi?rt=I.shadow.map.texture:rt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=W.r*$,f+=W.g*$,d+=W.b*$;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],$);P++}else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,it=e.get(I);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=rt;let Ct=nt.getViewportCount();for(let Gt=0;Gt<Ct;Gt++)n.sunShadowMatrix[_+Gt]=nt.getMatrix(Gt),n.sunShadowCascade[_+Gt]=nt._cascadeData[Gt];_+=Ct,p++}n.sun[h]=q,h++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,it=e.get(I);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=q,m++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(W).multiplyScalar($),q.distance=H,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[y]=q;let nt=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,nt.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[y]=nt.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,n.spotShadow[y]=it,n.spotShadowMap[y]=rt,x++}y++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(W).multiplyScalar($),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=q,w++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let nt=I.shadow,it=e.get(I);it.shadowIntensity=nt.intensity,it.shadowBias=nt.bias,it.shadowNormalBias=nt.normalBias,it.shadowRadius=nt.radius,it.shadowMapSize=nt.mapSize,it.shadowCameraNear=nt.camera.near,it.shadowCameraFar=nt.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=q,g++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar($),q.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[S]=q,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let F=n.hash;(F.sunLength!==h||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==w||F.hemiLength!==S||F.numSunShadows!==p||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==P)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,F.sunLength=h,F.directionalLength=m,F.pointLength=g,F.spotLength=y,F.rectAreaLength=w,F.hemiLength=S,F.numSunShadows=p,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=P,n.version=Xx++)}function l(c,u){let f=0,d=0,h=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(S.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let A=n.point[h];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Mf(i){let t=new qx(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $x(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mf(i),t.set(s,[a])):r>=o.length?(a=new Mf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kx=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],jx=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],bf=new he,Mo=new C,Uh=new C;function Qx(i,t,e){let n=new Fi,s=new _t,r=new _t,o=new Se,a=new Ga,l=new Va,c={},u=e.maxTextureSize,f={[Wi]:on,[on]:Wi,[Ae]:Ae},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rn(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let g=this.type;this.render=function(T,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===tl&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(hs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=g!==this.type;X&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=T.length;I<W;I++){let $=T[I],H=$.shadow;if(H===void 0){Dt("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let rt=H.getFrameExtents();s.multiply(rt),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===cr){if($.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new xn(s.x,s.y,{format:Xi,type:qn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new vi(s.x,s.y,Yn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=gi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We}else $.isPointLight?(H.map=new So(s.x),H.map.depthTexture=new Kr(s.x,Xn)):(H.map=new xn(s.x,s.y),H.map.depthTexture=new vi(s.x,s.y,Xn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=gi,this.type===fo?(H.map.depthTexture.compareFunction=q?Mh:yh,H.map.depthTexture.minFilter=nn,H.map.depthTexture.magFilter=nn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,b);let it=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ct=0;Ct<nt;Ct++){let Gt=H.getCamera(Ct);if($.isPointLight){let j=H.camera,yt=H.matrix,Tt=$.distance||j.far;Tt!==j.far&&(j.far=Tt,j.updateProjectionMatrix()),Mo.setFromMatrixPosition($.matrixWorld),j.position.copy(Mo),Uh.copy(j.position),Uh.add(Kx[Ct]),j.up.copy(jx[Ct]),j.lookAt(Uh),j.updateMatrixWorld(),yt.makeTranslation(-Mo.x,-Mo.y,-Mo.z),bf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bf,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(H.map),i.clear());let j=H.getViewport(Ct);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o)}n=H.getFrustum(Ct),S(x,b,Gt,$,it,this.type)}H.isPointLightShadow!==!0&&this.type===cr&&y(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,F)};function y(T,x){let b=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new xn(s.x,s.y,{format:Xi,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,b,h,_,null)}function w(T,x,b,N){let P=null,F=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)P=F;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=P.uuid,X=x.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let W=I[X];W===void 0&&(W=P.clone(),I[X]=W,x.addEventListener("dispose",A)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,N===cr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=b}return P}function S(T,x,b,N,P,F){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===cr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let I=t.update(T),W=T.material;if(Array.isArray(W)){let $=I.groups;for(let H=0,rt=$.length;H<rt;H++){let q=$[H],nt=W[q.materialIndex];if(nt&&nt.visible){let it=w(T,nt,N,F);T.onBeforeShadow(i,T,x,b,I,it,q),i.renderBufferDirect(b,null,I,it,T,q),T.onAfterShadow(i,T,x,b,I,it,q)}}}else if(W.visible){let $=w(T,W,N,F);T.onBeforeShadow(i,T,x,b,I,$,null),i.renderBufferDirect(b,null,I,$,T,null),T.onAfterShadow(i,T,x,b,I,$,null)}}let X=T.children;for(let I=0,W=X.length;I<W;I++)S(X[I],x,b,N,P,F)}function A(T){T.target.removeEventListener("dispose",A);for(let b in c){let N=c[b],P=T.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function tv(i,t){function e(){let R=!1,Q=new Se,Y=null,dt=new Se(0,0,0,0);return{setMask:function(lt){Y!==lt&&!R&&(i.colorMask(lt,lt,lt,lt),Y=lt)},setLocked:function(lt){R=lt},setClear:function(lt,ht,Pt,qt,ot){ot===!0&&(lt*=qt,ht*=qt,Pt*=qt),Q.set(lt,ht,Pt,qt),dt.equals(Q)===!1&&(i.clearColor(lt,ht,Pt,qt),dt.copy(Q))},reset:function(){R=!1,Y=null,dt.set(-1,0,0,0)}}}function n(){let R=!1,Q=!1,Y=null,dt=null,lt=null;return{setReversed:function(ht){if(Q!==ht){let Pt=t.get("EXT_clip_control");ht?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Q=ht;let qt=lt;lt=null,this.setClear(qt)}},getReversed:function(){return Q},setTest:function(ht){ht?Mt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!R&&(i.depthMask(ht),Y=ht)},setFunc:function(ht){if(Q&&(ht=Zd[ht]),dt!==ht){switch(ht){case ga:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ht}},setLocked:function(ht){R=ht},setClear:function(ht){lt!==ht&&(lt=ht,Q&&(ht=1-ht),i.clearDepth(ht))},reset:function(){R=!1,Y=null,dt=null,lt=null,Q=!1}}}function s(){let R=!1,Q=null,Y=null,dt=null,lt=null,ht=null,Pt=null,qt=null,ot=null;return{setTest:function(Lt){R||(Lt?Mt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Lt){Q!==Lt&&!R&&(i.stencilMask(Lt),Q=Lt)},setFunc:function(Lt,Yt,xt){(Y!==Lt||dt!==Yt||lt!==xt)&&(i.stencilFunc(Lt,Yt,xt),Y=Lt,dt=Yt,lt=xt)},setOp:function(Lt,Yt,xt){(ht!==Lt||Pt!==Yt||qt!==xt)&&(i.stencilOp(Lt,Yt,xt),ht=Lt,Pt=Yt,qt=xt)},setLocked:function(Lt){R=Lt},setClear:function(Lt){ot!==Lt&&(i.clearStencil(Lt),ot=Lt)},reset:function(){R=!1,Q=null,Y=null,dt=null,lt=null,ht=null,Pt=null,qt=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,S=null,A=null,T=null,x=null,b=new Bt(0,0,0),N=0,P=!1,F=null,k=null,X=null,I=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,rt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=rt>=1):q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=rt>=2);let nt=null,it={},Ct=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),j=new Se().fromArray(Ct),yt=new Se().fromArray(Gt);function Tt(R,Q,Y,dt){let lt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(R,ht),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<Y;Pt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(Q+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return ht}let Nt={};Nt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Hs),ln(!1),we(Qc),Mt(i.CULL_FACE),Xe(hs);function Mt(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Wt(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Ce(R,Q){return d[R]!==Q?(i.bindFramebuffer(R,Q),d[R]=Q,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ot(R,Q){let Y=p,dt=!1;if(R){Y=h.get(Q),Y===void 0&&(Y=[],h.set(Q,Y));let lt=R.textures;if(Y.length!==lt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Pt=lt.length;ht<Pt;ht++)Y[ht]=i.COLOR_ATTACHMENT0+ht;Y.length=lt.length,dt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Y)}function le(R){return _!==R?(i.useProgram(R),_=R,!0):!1}let fe={[us]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};fe[yd]=i.MIN,fe[Md]=i.MAX;let jt={[bd]:i.ZERO,[Sd]:i.ONE,[wd]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Ed]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(R,Q,Y,dt,lt,ht,Pt,qt,ot,Lt){if(R===hs){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),R!==_d){if(R!==g||Lt!==P){if((y!==us||A!==us)&&(i.blendEquation(i.FUNC_ADD),y=us,A=us),Lt)switch(R){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",R);break}else switch(R){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",R);break}w=null,S=null,T=null,x=null,b.set(0,0,0),N=0,g=R,P=Lt}return}lt=lt||Q,ht=ht||Y,Pt=Pt||dt,(Q!==y||lt!==A)&&(i.blendEquationSeparate(fe[Q],fe[lt]),y=Q,A=lt),(Y!==w||dt!==S||ht!==T||Pt!==x)&&(i.blendFuncSeparate(jt[Y],jt[dt],jt[ht],jt[Pt]),w=Y,S=dt,T=ht,x=Pt),(qt.equals(b)===!1||ot!==N)&&(i.blendColor(qt.r,qt.g,qt.b,ot),b.copy(qt),N=ot),g=R,P=!1}function De(R,Q){R.side===Ae?Wt(i.CULL_FACE):Mt(i.CULL_FACE);let Y=R.side===on;Q&&(Y=!Y),ln(Y),R.blending===hr&&R.transparent===!1?Xe(hs):Xe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let dt=R.stencilWrite;a.setTest(dt),dt&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ke(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ln(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function we(R){R!==md?(Mt(i.CULL_FACE),R!==k&&(R===Qc?i.cullFace(i.BACK):R===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),k=R}function Kn(R){R!==X&&(H&&i.lineWidth(R),X=R)}function ke(R,Q,Y){R?(Mt(i.POLYGON_OFFSET_FILL),(I!==Q||W!==Y)&&(I=Q,W=Y,o.getReversed()&&(Q=-Q,Y=-Y),i.polygonOffset(Q,Y))):Wt(i.POLYGON_OFFSET_FILL)}function Sn(R){R?Mt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function wn(R){R===void 0&&(R=i.TEXTURE0+$-1),nt!==R&&(i.activeTexture(R),nt=R)}function Tn(R,Q,Y){Y===void 0&&(nt===null?Y=i.TEXTURE0+$-1:Y=nt);let dt=it[Y];dt===void 0&&(dt={type:void 0,texture:void 0},it[Y]=dt),(dt.type!==R||dt.texture!==Q)&&(nt!==Y&&(i.activeTexture(Y),nt=Y),i.bindTexture(R,Q||Nt[R]),dt.type=R,dt.texture=Q)}function U(){let R=it[nt];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function En(){try{i.compressedTexImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function be(){try{i.texSubImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function gt(){try{i.texSubImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function kt(){try{i.texStorage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function E(){try{i.texStorage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function v(){try{i.texImage2D(...arguments)}catch(R){Ft("WebGLState:",R)}}function z(){try{i.texImage3D(...arguments)}catch(R){Ft("WebGLState:",R)}}function st(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function et(R,Q){f[R]!==Q&&(i.pixelStorei(R,Q),f[R]=Q)}function ct(R){j.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function pt(R){yt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),yt.copy(R))}function Z(R,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let dt=Y.get(R);dt===void 0&&(dt=i.getUniformBlockIndex(Q,R.name),i.uniformBlockBinding(Q,dt,dt),Y.set(R,dt))}function K(R,Q,Y){let lt=c.get(Q).get(R);l[lt]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,lt,Y),l[lt]=Y)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},nt=null,it={},d={},l={},h=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,S=null,A=null,T=null,x=null,b=new Bt(0,0,0),N=0,P=!1,F=null,k=null,X=null,I=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Wt,bindFramebuffer:Ce,drawBuffers:Ot,useProgram:le,setBlending:Xe,setMaterial:De,setFlipSided:ln,setCullFace:we,setLineWidth:Kn,setPolygonOffset:ke,setScissorTest:Sn,activeTexture:wn,bindTexture:Tn,unbindTexture:U,compressedTexImage2D:En,compressedTexImage3D:Me,texImage2D:v,texImage3D:z,pixelStorei:et,getParameter:st,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:kt,texStorage3D:E,texSubImage2D:be,texSubImage3D:gt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ut,scissor:ct,viewport:pt,reset:ut}}function ev(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):Gr("canvas")}function y(E,v,z){let st=1,et=kt(E);if((et.width>z||et.height>z)&&(st=z/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ct=Math.floor(st*et.width),pt=Math.floor(st*et.height);d===void 0&&(d=g(ct,pt));let Z=v?g(ct,pt):d;return Z.width=ct,Z.height=pt,Z.getContext("2d").drawImage(E,0,0,ct,pt),Dt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+pt+")."),Z}else return"data"in E&&Dt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function w(E){return E.generateMipmaps}function S(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,z,st,et,ct=!1){if(E!==null){if(i[E]!==void 0)return i[E];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.R16_EXT),z===i.SHORT&&pt&&(Z=pt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),v===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RG16_EXT),z===i.SHORT&&pt&&(Z=pt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGB16_EXT),z===i.SHORT&&pt&&(Z=pt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let K=ct?kr:ee.getTransfer(et);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=K===oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGBA16_EXT),z===i.SHORT&&pt&&(Z=pt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(E,v){let z;return E?v===null||v===Xn||v===fs?z=i.DEPTH24_STENCIL8:v===Yn?z=i.DEPTH32F_STENCIL8:v===fr&&(z=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xn||v===fs?z=i.DEPTH_COMPONENT24:v===Yn?z=i.DEPTH_COMPONENT32F:v===fr&&(z=i.DEPTH_COMPONENT16),z}function b(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==We&&E.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function N(E){let v=new WeakRef(E);n.get(E).__ref=v,p.add(v),_.register(E,v,v)}function P(E){let v=n.get(E).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function F(E){X(E.target)}function k(E){I(E.target)}function X(E){E.removeEventListener("dispose",F),P(E),$(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function I(E){E.removeEventListener("dispose",k),P(E),rt(E)}function W(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):X(v))}p.clear(),f.clear()}function $(E){let v=n.get(E);if(v.__webglInit===void 0)return;let z=E.source,st=h.get(z);if(st){let et=st[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(E),Object.keys(st).length===0&&h.delete(z)}n.remove(E)}function H(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let z=E.source,st=h.get(z);delete st[v.__cacheKey],o.memory.textures--}function rt(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&X(z),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let ct=0;ct<v.__webglFramebuffer[et].length;ct++)i.deleteFramebuffer(v.__webglFramebuffer[et][ct]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let st=E.textures;for(let et=0,ct=st.length;et<ct;et++){let pt=n.get(st[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(E)}let q=0;function nt(){q=0}function it(){return q}function Ct(E){q=E}function Gt(){let E=q;return E>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function j(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function yt(E,v){let z=n.get(E);if(E.isVideoTexture&&Ne(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let st=E.image;if(st===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(z,E,v);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function Tt(E,v){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){De(z,E,v);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function Nt(E,v){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){De(z,E,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function Mt(E,v){let z=n.get(E);if(E.version>0&&z.__version!==E.version){ln(z,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let Wt={[Ws]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Ce={[We]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Ot={[Gd]:i.NEVER,[bh]:i.ALWAYS,[Vd]:i.LESS,[yh]:i.LEQUAL,[Hd]:i.EQUAL,[Mh]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function le(E,v){if(v.type===Yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===il||v.magFilter===po||v.magFilter===Mi||v.minFilter===nn||v.minFilter===il||v.minFilter===po||v.minFilter===Mi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Wt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Wt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Wt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ce[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ce[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===We||v.minFilter!==po&&v.minFilter!==Mi||v.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function fe(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F),N(v));let st=v.source,et=h.get(st);et===void 0&&(et={},h.set(st,et));let ct=j(v);if(ct!==E.__cacheKey){et[ct]===void 0&&(et[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[ct].usedTimes++;let pt=et[E.__cacheKey];pt!==void 0&&(et[E.__cacheKey].usedTimes--,pt.usedTimes===0&&H(v)),E.__cacheKey=ct,E.__webglTexture=et[ct].texture}return z}function jt(E,v,z){return Math.floor(Math.floor(E/z)/v)}function Xe(E,v,z,st){let ct=E.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,st,v.data);else{ct.sort((R,Q)=>R.start-Q.start);let pt=0;for(let R=1;R<ct.length;R++){let Q=ct[pt],Y=ct[R],dt=Q.start+Q.count,lt=jt(Y.start,v.width,4),ht=jt(Q.start,v.width,4);Y.start<=dt+1&&lt===ht&&jt(Y.start+Y.count-1,v.width,4)===lt?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++pt,ct[pt]=Y)}ct.length=pt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let R=0,Q=ct.length;R<Q;R++){let Y=ct[R],dt=Math.floor(Y.start/4),lt=Math.ceil(Y.count/4),ht=dt%v.width,Pt=Math.floor(dt/v.width),qt=lt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,ht,Pt,qt,ot,z,st,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function De(E,v,z){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);let et=fe(E,v),ct=v.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+z);let pt=n.get(ct);if(ct.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ot=ee.getPrimaries(ee.workingColorSpace),Lt=v.colorSpace===Si?null:ee.getPrimaries(v.colorSpace),Yt=v.colorSpace===Si||ot===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let K=y(v.image,!1,s.maxTextureSize);K=Ut(v,K);let ut=r.convert(v.format,v.colorSpace),R=r.convert(v.type),Q=T(v.internalFormat,ut,R,v.normalized,v.colorSpace,v.isVideoTexture);le(st,v);let Y,dt=v.mipmaps,lt=v.isVideoTexture!==!0,ht=pt.__version===void 0||et===!0,Pt=ct.dataReady,qt=b(v,K);if(v.isDepthTexture)Q=x(v.format===bi,v.type),ht&&(lt?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ut,R,null));else if(v.isDataTexture)if(dt.length>0){lt&&ht&&e.texStorage2D(i.TEXTURE_2D,qt,Q,dt[0].width,dt[0].height);for(let ot=0,Lt=dt.length;ot<Lt;ot++)Y=dt[ot],lt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,ut,R,Y.data):e.texImage2D(i.TEXTURE_2D,ot,Q,Y.width,Y.height,0,ut,R,Y.data);v.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(i.TEXTURE_2D,qt,Q,K.width,K.height),Pt&&Xe(v,K,ut,R)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ut,R,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Q,dt[0].width,dt[0].height,K.depth);for(let ot=0,Lt=dt.length;ot<Lt;ot++)if(Y=dt[ot],v.format!==$n)if(ut!==null)if(lt){if(Pt)if(v.layerUpdates.size>0){let Yt=Dh(Y.width,Y.height,v.format,v.type);for(let xt of v.layerUpdates){let ce=Y.data.subarray(xt*Yt/Y.data.BYTES_PER_ELEMENT,(xt+1)*Yt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,xt,Y.width,Y.height,1,ut,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,K.depth,ut,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Q,Y.width,Y.height,K.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,K.depth,ut,R,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Q,Y.width,Y.height,K.depth,0,ut,R,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(i.TEXTURE_2D,qt,Q,dt[0].width,dt[0].height);for(let ot=0,Lt=dt.length;ot<Lt;ot++)Y=dt[ot],v.format!==$n?ut!==null?lt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,ut,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Q,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,ut,R,Y.data):e.texImage2D(i.TEXTURE_2D,ot,Q,Y.width,Y.height,0,ut,R,Y.data)}else if(v.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Q,K.width,K.height,K.depth),Pt)if(v.layerUpdates.size>0){let ot=Dh(K.width,K.height,v.format,v.type);for(let Lt of v.layerUpdates){let Yt=K.data.subarray(Lt*ot/K.data.BYTES_PER_ELEMENT,(Lt+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,K.width,K.height,1,ut,R,Yt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,R,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ut,R,K.data);else if(v.isData3DTexture)lt?(ht&&e.texStorage3D(i.TEXTURE_3D,qt,Q,K.width,K.height,K.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,R,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ut,R,K.data);else if(v.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(i.TEXTURE_2D,qt,Q,K.width,K.height);else{let ot=K.width,Lt=K.height;for(let Yt=0;Yt<qt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Q,ot,Lt,0,ut,R,null),ot>>=1,Lt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),K.parentNode!==ot){ot.appendChild(K),f.add(v),ot.onpaint=Lt=>{let Yt=Lt.changedElements;for(let xt of f)Yt.includes(xt.image)&&(xt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Yt=i.RGBA,xt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,xt,ce,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(lt&&ht){let ot=kt(dt[0]);e.texStorage2D(i.TEXTURE_2D,qt,Q,ot.width,ot.height)}for(let ot=0,Lt=dt.length;ot<Lt;ot++)Y=dt[ot],lt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ut,R,Y):e.texImage2D(i.TEXTURE_2D,ot,Q,ut,R,Y);v.generateMipmaps=!1}else if(lt){if(ht){let ot=kt(K);e.texStorage2D(i.TEXTURE_2D,qt,Q,ot.width,ot.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,R,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,ut,R,K);w(v)&&v.mipmapsAutoUpdate===!0&&S(st),pt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ln(E,v,z){if(v.image.length!==6)return;let st=fe(E,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let ct=n.get(et);if(et.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+z);let pt=ee.getPrimaries(ee.workingColorSpace),Z=v.colorSpace===Si?null:ee.getPrimaries(v.colorSpace),K=v.colorSpace===Si||pt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let xt=0;xt<6;xt++)!ut&&!R?Q[xt]=y(v.image[xt],!0,s.maxCubemapSize):Q[xt]=R?v.image[xt].image:v.image[xt],Q[xt]=Ut(v,Q[xt]);let Y=Q[0],dt=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),ht=T(v.internalFormat,dt,lt,v.normalized,v.colorSpace),Pt=v.isVideoTexture!==!0,qt=ct.__version===void 0||st===!0,ot=et.dataReady,Lt=b(v,Y);le(i.TEXTURE_CUBE_MAP,v);let Yt;if(v.isDepthTexture){if(ht=x(v.format===bi,v.type),qt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,Y.width,Y.height,0,dt,lt,null)}else if(ut){Pt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ht,Y.width,Y.height);for(let xt=0;xt<6;xt++){Yt=Q[xt].mipmaps;for(let ce=0;ce<Yt.length;ce++){let Ge=Yt[ce];v.format!==$n?dt!==null?Pt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,0,0,Ge.width,Ge.height,dt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,ht,Ge.width,Ge.height,0,Ge.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,0,0,Ge.width,Ge.height,dt,lt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce,ht,Ge.width,Ge.height,0,dt,lt,Ge.data)}}}else{if(Yt=v.mipmaps,Pt&&qt){Yt.length>0&&Lt++;let xt=kt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ht,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(R){Pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Q[xt].width,Q[xt].height,dt,lt,Q[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,Q[xt].width,Q[xt].height,0,dt,lt,Q[xt].data);for(let ce=0;ce<Yt.length;ce++){let Ai=Yt[ce].image[xt].image;Pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,0,0,Ai.width,Ai.height,dt,lt,Ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,ht,Ai.width,Ai.height,0,dt,lt,Ai.data)}}else{Pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,dt,lt,Q[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,dt,lt,Q[xt]);for(let ce=0;ce<Yt.length;ce++){let Ge=Yt[ce];Pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,0,0,dt,lt,Ge.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ce+1,ht,dt,lt,Ge.image[xt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=et.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function we(E,v,z,st,et,ct){let pt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),K=T(z.internalFormat,pt,Z,z.normalized,z.colorSpace),ut=n.get(v),R=n.get(z);if(R.__renderTarget=v,!ut.__hasExternalTextures){let Q=Math.max(1,v.width>>ct),Y=Math.max(1,v.height>>ct);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,K,Q,Y,v.depth,0,pt,Z,null):e.texImage2D(et,ct,K,Q,Y,0,pt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,R.__webglTexture,0,be(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,R.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kn(E,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let st=v.depthTexture,et=st&&st.isDepthTexture?st.type:null,ct=x(v.stencilBuffer,et),pt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),ct,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,E)}else{let st=v.textures;for(let et=0;et<st.length;et++){let ct=st[et],pt=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),K=T(ct.internalFormat,pt,Z,ct.normalized,ct.colorSpace);gt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(v),K,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(E,v,z){let st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(v.depthTexture);et.__renderTarget=v;let ct=st?v.depthTexture.image[0]:v.depthTexture.image;(!et.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),st?Mt(v.depthTexture,0):yt(v.depthTexture,0);let pt=et.__webglTexture,Z=be(v),K=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ut=v.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===gi)gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,pt,0);else if(v.depthTexture.format===bi)gt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(E){let v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let st=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=st}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)ke(v.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?ke(v.__webglFramebuffer[0],E,0):ke(v.__webglFramebuffer,E,0);else if(z){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),Kn(v.__webglDepthbuffer[st],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Kn(v.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(E,v,z){let st=n.get(E);v!==void 0&&we(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Sn(E)}function Tn(E){let v=E.texture,z=n.get(E),st=n.get(v);E.addEventListener("dispose",k),N(E);let et=E.textures,ct=E.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,o.memory.textures++),ct){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[Z][K]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Z=0,K=et.length;Z<K;Z++){let ut=n.get(et[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&gt(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<et.length;Z++){let K=et[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ut=r.convert(K.format,K.colorSpace),R=r.convert(K.type),Q=T(K.internalFormat,ut,R,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Y=be(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Kn(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),le(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)we(z.__webglFramebuffer[Z][K],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else we(z.__webglFramebuffer[Z],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Z=0,K=et.length;Z<K;Z++){let ut=et[Z],R=n.get(ut),Q=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,R.__webglTexture),le(Q,ut),we(z.__webglFramebuffer,E,ut,i.COLOR_ATTACHMENT0+Z,Q,0),w(ut)&&S(Q)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),le(Z,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)we(z.__webglFramebuffer[K],E,v,i.COLOR_ATTACHMENT0,Z,K);else we(z.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Z,0);w(v)?S(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Sn(E)}function U(E){let v=E.textures;for(let z=0,st=v.length;z<st;z++){let et=v[z];if(w(et)&&et.mipmapsAutoUpdate===!0){let ct=A(E),pt=n.get(et).__webglTexture;e.bindTexture(ct,pt),S(ct),e.unbindTexture()}}}let En=[];function Me(E){if(E.samples>0){if(gt(E)===!1){let v=E.textures,z=E.width,st=E.height,et=i.COLOR_BUFFER_BIT,ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(E),Z=v.length>1;if(Z)for(let ut=0;ut<v.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<v.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let R=n.get(v[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,z,st,0,0,z,st,et,i.NEAREST),l===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&En.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ut=0;ut<v.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let R=n.get(v[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function be(E){return Math.min(s.maxSamples,E.samples)}function gt(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ne(E){let v=o.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Ut(E,v){let z=E.colorSpace,st=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==zr&&z!==Si&&(ee.getTransfer(z)===oe?(st!==$n||et!==hn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),v}function kt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=nt,this.getTextureUnits=it,this.setTextureUnits=Ct,this.setTexture2D=yt,this.setTexture2DArray=Tt,this.setTexture3D=Nt,this.setTextureCube=Mt,this.rebindTextures=wn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=we,this.useMultisampledRTT=gt,this.dispose=W}function nv(i,t){function e(n,s=Si){let r,o=ee.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===$n)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===mo||n===go||n===_o||n===xo)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===_l||n===xl||n===vo||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Bl||n===yo||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ni({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rn(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new Vh,g={},y=e.getContextAttributes(),w=null,S=null,A=[],T=[],x=new _t,b=null,N=null,P=new cn;P.viewport=new Se;let F=new cn;F.viewport=new Se;let k=[P,F],X=new Qa,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let yt=A[j];return yt===void 0&&(yt=new Js,A[j]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(j){let yt=A[j];return yt===void 0&&(yt=new Js,A[j]=yt),yt.getGripSpace()},this.getHand=function(j){let yt=A[j];return yt===void 0&&(yt=new Js,A[j]=yt),yt.getHandSpace()};function $(j){let yt=T.indexOf(j.inputSource);if(yt===-1)return;let Tt=A[yt];Tt!==void 0&&(Tt.update(j.inputSource,j.frame,c||o),Tt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",rt);for(let j=0;j<A.length;j++){let yt=T[j];yt!==null&&(T[j]=null,A[j].disconnect(yt))}I=null,W=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(w),h=null,d=null,f=null,s=null,S=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=y.stencil?bi:gi,Nt=y.stencil?fs:Xn);let Wt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new xn(d.textureWidth,d.textureHeight,{format:$n,type:hn,depthTexture:new vi(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new xn(h.framebufferWidth,h.framebufferHeight,{format:$n,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(j){for(let yt=0;yt<j.removed.length;yt++){let Tt=j.removed[yt],Nt=T.indexOf(Tt);Nt>=0&&(T[Nt]=null,A[Nt].disconnect(Tt))}for(let yt=0;yt<j.added.length;yt++){let Tt=j.added[yt],Nt=T.indexOf(Tt);if(Nt===-1){for(let Wt=0;Wt<A.length;Wt++)if(Wt>=T.length){T.push(Tt),Nt=Wt;break}else if(T[Wt]===null){T[Wt]=Tt,Nt=Wt;break}if(Nt===-1)break}let Mt=A[Nt];Mt&&Mt.connect(Tt)}}function q(j,yt){yt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(yt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let yt=j.near,Tt=j.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),X.near=F.near=P.near=yt,X.far=F.far=P.far=Tt,(I!==X.near||W!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),I=X.near,W=X.far),X.layers.mask=j.layers.mask|6,P.layers.mask=X.layers.mask&-5,F.layers.mask=X.layers.mask&-3;let Nt=j.parent,Mt=X.cameras;q(X,Nt);for(let Wt=0;Wt<Mt.length;Wt++)q(Mt[Wt],Nt);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),nt(j,X,Nt)};function nt(j,yt,Tt){Tt===null?j.matrix.copy(yt.matrixWorld):(j.matrix.copy(Tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(yt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(yt.projectionMatrix),j.projectionMatrixInverse.copy(yt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(j){return g[j]};let it=null;function Ct(j,yt){if(u=yt.getViewerPose(c||o),p=yt,u!==null){let Tt=u.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let Nt=!1;Tt.length!==X.cameras.length&&(X.cameras.length=0,Nt=!0);for(let Ot=0;Ot<Tt.length;Ot++){let le=Tt[Ot],fe=null;if(h!==null)fe=h.getViewport(le);else{let Xe=f.getViewSubImage(d,le);fe=Xe.viewport,Ot===0&&(t.setRenderTargetTextures(S,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(S))}let jt=k[Ot];jt===void 0&&(jt=new cn,jt.layers.enable(Ot),jt.viewport=new Se,k[Ot]=jt),jt.matrix.fromArray(le.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(le.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(fe.x,fe.y,fe.width,fe.height),Ot===0&&(X.matrix.copy(jt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Nt===!0&&X.cameras.push(jt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ot=f.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<Tt.length;Ot++){let le=Tt[Ot].camera;if(le){let fe=g[le];fe||(fe=new jr,g[le]=fe);let jt=f.getCameraImage(le);fe.sourceTexture=jt}}}}for(let Tt=0;Tt<A.length;Tt++){let Nt=T[Tt],Mt=A[Tt];Nt!==null&&Mt!==void 0&&Mt.update(Nt,yt,c||o)}it&&it(j,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Gt=new Sf;Gt.setAnimationLoop(Ct),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}},rv=new he,Df=new zt;Df.set(-1,0,0,0,1,0,0,0,1);function ov(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ih(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,S=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Df),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,t,e,n){let s={},r={};function o(y,w){let S=w.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,w){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let N=0,P=b.length;N<P;N++)u(b[N],T,N,A);else u(b,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,S,A){if(d(y,w,S,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let P=x[N],F=_(P,!0);f(P,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,A){let T=y.value,x=w+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let b=A[x],N=!1;for(let P=0;P<T.length;P++)h(T[P],b,P)===!0&&(N=!0);return N}return h(T,A,x)}function h(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let w=y.uniforms,S=0,A=16;for(let x=0,b=w.length;x<b;x++){let N=Array.isArray(w[x])?w[x]:[w[x]];for(let P=0,F=N.length;P<F;P++){let k=N[P],X=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(w[x])||Array.isArray(k.value),W=S;for(let H=0,rt=X.length;H<rt;H++){let q=X[H],nt=_(q,I),it=S%A,Ct=it%nt.boundary,Gt=it+Ct;S+=Ct,Gt!==0&&A-Gt<nt.storage&&(S+=A-Gt),H===0&&(W=S),S+=nt.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let T=S%A;return T>0&&(S+=A-T),y.__size=S,y.__cache={},this}function _(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function cv(){return si===null&&(si=new Ca(lv,16,16,Xi,qn),si.name="DFG_LUT",si.minFilter=nn,si.magFilter=nn,si.wrapS=ei,si.wrapT=ei,si.generateMipmaps=!1,si.needsUpdate=!0),si}var wo=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=h,m=new Set([cl,ll,al]),g=new Set([hn,Xn,fr,fs,rl,ol]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,k=null,X=null,I=null,W=null;this._outputColorSpace=Ue;let $=0,H=0,rt=null,q=-1,nt=null,it=new Se,Ct=new Se,Gt=null,j=new Bt(0),yt=0,Tt=e.width,Nt=e.height,Mt=1,Wt=null,Ce=null,Ot=new Se(0,0,Tt,Nt),le=new Se(0,0,Tt,Nt),fe=!1,jt=new Fi,Xe=new Ra,De=!1,ln=!1,we=new he,Kn=new C,ke=new Se,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function Tn(){return rt===null?Mt:1}let U=n;function En(M,L){return e.getContext(M,L)}let Me,be,gt,Ne,Ut,kt,E,v,z,st,et,ct,pt,Z,K,ut,R,Q,Y,dt,lt,ht,Pt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let L="webgl2";if(U=En(L,M),U===null)throw En(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(M){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+M.message),M}function qt(){Me=new y_(U),Me.init(),lt=new nv(U,Me),be=new c_(U,Me,t,lt),gt=new tv(U,Me),be.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),X=U.createFramebuffer(),I=U.createFramebuffer(),W=U.createFramebuffer(),Ne=new S_(U),Ut=new kx,kt=new ev(U,Me,gt,Ut,be,lt,Ne),E=new v_(P),v=new Tm(U),ht=new a_(U,v),z=new M_(U,v,Ne,ht),st=new T_(U,z,v,ht,Ne),Q=new w_(U,be,kt),K=new h_(Ut),et=new zx(P,E,Me,be,ht,K),ct=new ov(P,Ut),pt=new Vx,Z=new $x(Me),R=new o_(P,E,gt,st,p,l),ut=new Qx(P,st,be),Pt=new av(U,Ne,be,gt),Y=new l_(U,Me,Ne),dt=new b_(U,Me,Ne),Ne.programs=et.programs,P.capabilities=be,P.extensions=Me,P.properties=Ut,P.renderLists=pt,P.shadowMap=ut,P.state=gt,P.info=Ne}_!==hn&&(N=new A_(_,e.width,e.height,a,s,r));let ot=new Hh(P,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Me.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Me.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(M){M!==void 0&&(Mt=M,this.setSize(Tt,Nt,!1))},this.getSize=function(M){return M.set(Tt,Nt)},this.setSize=function(M,L,V=!0){if(ot.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=M,Nt=L,e.width=Math.floor(M*Mt),e.height=Math.floor(L*Mt),V===!0&&(e.style.width=M+"px",e.style.height=L+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Tt*Mt,Nt*Mt).floor()},this.setDrawingBufferSize=function(M,L,V){Tt=M,Nt=L,Mt=V,e.width=Math.floor(M*V),e.height=Math.floor(L*V),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(_===hn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(it)},this.getViewport=function(M){return M.copy(Ot)},this.setViewport=function(M,L,V,B){M.isVector4?Ot.set(M.x,M.y,M.z,M.w):Ot.set(M,L,V,B),gt.viewport(it.copy(Ot).multiplyScalar(Tn()).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,L,V,B){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,L,V,B),gt.scissor(Ct.copy(le).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(M){gt.setScissorTest(fe=M)},this.setOpaqueSort=function(M){Wt=M},this.setTransparentSort=function(M){Ce=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let B=0;if(M){let G=!1;if(rt!==null){let mt=rt.texture.format;G=m.has(mt)}if(G){let mt=rt.texture.type,wt=g.has(mt),ft=R.getClearColor(),bt=R.getClearAlpha(),Rt=ft.r,Vt=ft.g,Qt=ft.b;wt?(y[0]=Rt,y[1]=Vt,y[2]=Qt,y[3]=bt,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=Rt,w[1]=Vt,w[2]=Qt,w[3]=bt,U.clearBufferiv(U.COLOR,0,w))}else B|=U.COLOR_BUFFER_BIT}L&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),R.dispose(),pt.dispose(),Z.dispose(),kt.dispose(),Ut.dispose(),E.dispose(),st.dispose(),z.dispose(),ht.dispose(),Pt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",mu),ot.removeEventListener("sessionend",gu),Ki.stop()};function Lt(M){M.preventDefault(),Vr("WebGLRenderer: Context Lost."),F=!0}function Yt(){Vr("WebGLRenderer: Context Restored."),F=!1;let M=Ne.autoReset,L=ut.enabled,V=ut.autoUpdate,B=ut.needsUpdate,G=ut.type;qt(),Ne.autoReset=M,ut.enabled=L,ut.autoUpdate=V,ut.needsUpdate=B,ut.type=G}function xt(M){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let L=M.target;L.removeEventListener("dispose",ce),Ge(L)}function Ge(M){Ai(M),Ut.remove(M)}function Ai(M){let L=Ut.get(M).programs;L!==void 0&&(L.forEach(function(V){et.releaseProgram(V)}),M.isShaderMaterial&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,B,G,mt){L===null&&(L=Sn);let wt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=dp(M,L,V,B,G);gt.setMaterial(B,wt);let bt=V.index,Rt=1;if(B.wireframe===!0){if(bt=z.getWireframeAttribute(V),bt===void 0)return;Rt=2}let Vt=V.drawRange,Qt=V.attributes.position,Et=Vt.start*Rt,te=(Vt.start+Vt.count)*Rt;mt!==null&&(Et=Math.max(Et,mt.start*Rt),te=Math.min(te,(mt.start+mt.count)*Rt)),bt!==null?(Et=Math.max(Et,0),te=Math.min(te,bt.count)):Qt!=null&&(Et=Math.max(Et,0),te=Math.min(te,Qt.count));let Re=te-Et;if(Re<0||Re===1/0)return;ht.setup(G,B,ft,V,bt);let _e,pe=Y;if(bt!==null&&(_e=v.get(bt),pe=dt,pe.setIndex(_e)),G.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*Tn()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(G.isLine){let qe=B.linewidth;qe===void 0&&(qe=1),gt.setLineWidth(qe*Tn()),G.isLineSegments?pe.setMode(U.LINES):G.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else G.isPoints?pe.setMode(U.POINTS):G.isSprite&&pe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qe=G._multiDrawStarts,At=G._multiDrawCounts,tn=G._multiDrawCount,se=bt?v.get(bt).bytesPerElement:1,ji=Ut.get(B).currentProgram.getUniforms();for(let $e=0;$e<tn;$e++)ji.setValue(U,"_gl_DrawID",$e),pe.render(qe[$e]/se,At[$e])}else if(G.isInstancedMesh)pe.renderInstances(Et,Re,G.count);else if(V.isInstancedBufferGeometry){let qe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,At=Math.min(V.instanceCount,qe);pe.renderInstances(Et,Re,At)}else pe.render(Et,Re)};function pu(M,L,V,B){k!==null&&M.isNodeMaterial&&k.setObject(B,M),De===!0&&K.setState(M,V,!1),M.transparent===!0&&M.side===Ae&&M.forceSinglePass===!1?(M.side=on,M.needsUpdate=!0,Mr(M,L,B),M.side=Wi,M.needsUpdate=!0,Mr(M,L,B),M.side=Ae):Mr(M,L,B)}this.compile=function(M,L,V=null){V===null&&(V=M),k!==null&&k.renderStart(M,L,V),T=Z.get(V),T.init(L),b.push(T),V.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),M!==V&&M.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),ln=this.localClippingEnabled,De=K.init(this.clippingPlanes,ln),De===!0&&K.setGlobalState(this.clippingPlanes,L),k!==null&&ut.render(T.state.shadowsArray,V,L);let B=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let ft=mt[wt];pu(ft,V,L,G),B.add(ft)}else pu(mt,V,L,G),B.add(mt)}),T=b.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(M,L,V=null){let B=this.compile(M,L,V);return new Promise(G=>{function mt(){if(B.forEach(function(wt){let bt=Ut.get(wt).currentProgram;(bt===void 0||bt.isReady())&&B.delete(wt)}),B.size===0){G(M);return}setTimeout(mt,10)}Me.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let dc=null;function hp(M){dc&&dc(M)}function mu(){Ki.stop()}function gu(){Ki.start()}let Ki=new Sf;Ki.setAnimationLoop(hp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(M){dc=M,ot.setAnimationLoop(M),M===null?Ki.stop():Ki.start()},ot.addEventListener("sessionstart",mu),ot.addEventListener("sessionend",gu),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(M,L);let V=ot.enabled===!0&&ot.isPresenting===!0,B=N!==null&&(rt===null||V)&&N.begin(P,rt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(L),L=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,L,rt),T=Z.get(M,b.length),T.init(L),T.state.textureUnits=kt.getTextureUnits(),b.push(T),we.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Xe.setFromArrayCamera(L):jt.setFromProjectionMatrix(we,Cn,L.reversedDepth),ln=this.localClippingEnabled,De=K.init(this.clippingPlanes,ln),A=pt.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let wt=P.xr.getDepthSensingMesh();wt!==null&&fc(wt,L,-1/0,P.sortObjects)}fc(M,L,0,P.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(Wt,Ce),wn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,wn&&R.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),De===!0&&K.beginShadows();let G=T.state.shadowsArray;if(ut.render(G,M,L),De===!0&&K.endShadows(),(B&&N.hasRenderPass())===!1){let wt=A.opaque,ft=A.transmissive;if(T.setupLights(),L.isArrayCamera){let bt=L.cameras;if(ft.length>0)for(let Rt=0,Vt=bt.length;Rt<Vt;Rt++){let Qt=bt[Rt];xu(wt,ft,M,Qt)}wn&&R.render(M);for(let Rt=0,Vt=bt.length;Rt<Vt;Rt++){let Qt=bt[Rt];_u(A,M,Qt,Qt.viewport)}}else ft.length>0&&xu(wt,ft,M,L),wn&&R.render(M),_u(A,M,L)}rt!==null&&H===0&&(kt.updateMultisampleRenderTarget(rt),kt.updateRenderTargetMipmap(rt)),B&&N.end(P),M.isScene===!0&&M.onAfterRender(P,M,L),ht.resetDefaultState(),q=-1,nt=null,b.pop(),b.length>0?(T=b[b.length-1],kt.setTextureUnits(T.state.textureUnits),De===!0&&K.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function fc(M,L,V,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let wt=L.isArrayCamera?Xe:jt;if(!M.frustumCulled||M.intersectsFrustum(wt)){B&&ke.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let ft=st.update(M),bt=M.material;bt.visible&&A.push(M,ft,bt,V,ke.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let wt=L.isArrayCamera?Xe:jt;if(!M.frustumCulled||M.intersectsFrustum(wt)){let ft=st.update(M),bt=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ke.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),ke.copy(ft.boundingSphere.center)),ke.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(bt)){let Rt=ft.groups;for(let Vt=0,Qt=Rt.length;Vt<Qt;Vt++){let Et=Rt[Vt],te=bt[Et.materialIndex];te&&te.visible&&A.push(M,ft,te,V,ke.z,Et,L)}}else bt.visible&&A.push(M,ft,bt,V,ke.z,null,L)}}}let mt=M.children;for(let wt=0,ft=mt.length;wt<ft;wt++)fc(mt[wt],L,V,B)}function _u(M,L,V,B){let{opaque:G,transmissive:mt,transparent:wt}=M;T.setupLightsView(V),De===!0&&K.setGlobalState(P.clippingPlanes,V),B&&gt.viewport(it.copy(B)),G.length>0&&No(G,L,V),mt.length>0&&No(mt,L,V),wt.length>0&&No(wt,L,V),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function xu(M,L,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Et=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new xn(1,1,{generateMipmaps:!0,type:Et?qn:hn,minFilter:Mi,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let mt=T.state.transmissionRenderTarget[B.id],wt=B.viewport||it;mt.setSize(wt.z*P.transmissionResolutionScale,wt.w*P.transmissionResolutionScale);let ft=P.getRenderTarget(),bt=P.getActiveCubeFace(),Rt=P.getActiveMipmapLevel();P.setRenderTarget(mt),P.getClearColor(j),yt=P.getClearAlpha(),yt<1&&P.setClearColor(16777215,.5),P.clear(),wn&&R.render(V);let Vt=P.toneMapping;P.toneMapping=ii;let Qt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),De===!0&&K.setGlobalState(P.clippingPlanes,B),No(M,V,B),kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let te=0,Re=L.length;te<Re;te++){let _e=L[te],{object:pe,geometry:qe,material:At,group:tn}=_e;if(At.side===Ae&&pe.layers.test(B.layers)){let se=At.side;At.side=on,At.needsUpdate=!0,vu(pe,V,B,qe,At,tn),At.side=se,At.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt))}P.setRenderTarget(ft,bt,Rt),P.setClearColor(j,yt),Qt!==void 0&&(B.viewport=Qt),P.toneMapping=Vt}function No(M,L,V){let B=L.isScene===!0?L.overrideMaterial:null;for(let G=0,mt=M.length;G<mt;G++){let wt=M[G],{object:ft,geometry:bt,group:Rt}=wt,Vt=wt.material;Vt.allowOverride===!0&&B!==null&&(Vt=B),ft.layers.test(V.layers)&&vu(ft,L,V,bt,Vt,Rt)}}function vu(M,L,V,B,G,mt){k!==null&&G.isNodeMaterial&&k.setObject(M,G),M.onBeforeRender(P,L,V,B,G,mt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(P,L,V,B,M,mt),G.transparent===!0&&G.side===Ae&&G.forceSinglePass===!1?(G.side=on,G.needsUpdate=!0,P.renderBufferDirect(V,L,B,G,M,mt),G.side=Wi,G.needsUpdate=!0,P.renderBufferDirect(V,L,B,G,M,mt),G.side=Ae):P.renderBufferDirect(V,L,B,G,M,mt),M.onAfterRender(P,L,V,B,G,mt)}function yu(M){let L=0;for(let V of M)V.texture!==null&&L++;return L}function Mr(M,L,V){L.isScene!==!0&&(L=Sn);let B=Ut.get(M),G=T.state.lights,mt=T.state.shadowsArray,wt=G.state.version,ft=et.getParameters(M,G.state,mt,L,V,T.state.lightProbeGridArray),bt=et.getProgramCacheKey(ft),Rt=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=E.get(M.envMap||B.environment,Vt),B.envMapRotation=B.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",ce),Rt=new Map,B.programs=Rt,B.programVariants=new Map);let Qt=Rt.get(bt);if(Qt!==void 0){if(B.currentProgram===Qt&&B.lightsStateVersion===wt)return bu(M,ft),Qt}else ft.uniforms=et.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,V,ft),M.onBeforeCompile(ft,P),Qt=et.acquireProgram(ft,bt),Rt.set(bt,Qt),B.uniforms=ft.uniforms;let Et=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Et.clippingPlanes=K.uniform),bu(M,ft),B.needsLights=pp(M),B.lightsStateVersion=wt,B.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.lightProbe.value=G.state.probe,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=yu(T.state.lightProbeGridArray),B.currentProgram=Qt,B.uniformsList=null,Qt}function up(M,L,V,B,G){let mt=Ut.get(M),wt=mt.currentProgram.id+","+B+","+G,ft=mt.programVariants.get(wt);return ft===void 0?(ft=Mr(M,L,V),mt.programVariants.set(wt,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=B,mt.toneMapping=G),ft}function Mu(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function bu(M,L){let V=Ut.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function dp(M,L,V,B,G){L.isScene!==!0&&(L=Sn),kt.resetTextureUnits();let mt=L.fog,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,ft=rt===null?P.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ee.workingColorSpace,bt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Rt=E.get(B.envMap||wt,bt),Vt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qt=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!V.morphAttributes.position,te=!!V.morphAttributes.normal,Re=!!V.morphAttributes.color,_e=ii;B.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(_e=P.toneMapping);let pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qe=pe!==void 0?pe.length:0,At=Ut.get(B),tn=T.state.lights;if(De===!0&&(ln===!0||M!==nt)){let Te=M===nt&&B.id===q;K.setState(B,M,Te)}let se=!1,ji=!1;B.version===At.__version?At.needsLights&&At.lightsStateVersion!==tn.state.version||G.isBatchedMesh&&At.batching===!1||!G.isBatchedMesh&&At.batching===!0||G.isBatchedMesh&&At.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&At.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&At.instancing===!1||!G.isInstancedMesh&&At.instancing===!0||G.isSkinnedMesh&&At.skinning===!1||!G.isSkinnedMesh&&At.skinning===!0||G.isInstancedMesh&&At.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&At.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&At.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&At.instancingMorph===!1&&G.morphTexture!==null||At.envMap!==Rt||B.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==Vt||At.vertexTangents!==Qt||At.morphTargets!==Et||At.morphNormals!==te||At.morphColors!==Re||At.morphTargetsCount!==qe||At.numLightProbeGrids!==yu(T.state.lightProbeGridArray)?se=!0:(At.outputColorSpace!==ft||At.toneMapping!==_e)&&(ji=!0):(se=!0,At.__version=B.version);let $e=At.currentProgram;(se===!0||ji===!0)&&($e=ji===!0?up(B,L,G,ft,_e):Mr(B,L,G),k&&B.isNodeMaterial&&k.onUpdateProgram(B,$e,At));let Uo=!1,Ci=!1,Qi=!1,ie=$e.getUniforms(),Ye=At.uniforms;if(gt.useProgram($e.program)&&(Uo=!0,Ci=!0,Qi=!0),B.id!==q&&(q=B.id,Ci=!0),Uo||nt!==M){gt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ie.setValue(U,"projectionMatrix",M.projectionMatrix),ie.setValue(U,"viewMatrix",M.matrixWorldInverse);let Ve=ie.map.cameraPosition;Ve!==void 0&&Ve.setValue(U,Kn.setFromMatrixPosition(M.matrixWorld)),be.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,Ci=!0,Qi=!0)}if(At.needsLights&&(tn.state.sunShadowMap.length>0&&ie.setValue(U,"sunShadowMap",tn.state.sunShadowMap,kt),tn.state.directionalShadowMap.length>0&&ie.setValue(U,"directionalShadowMap",tn.state.directionalShadowMap,kt),tn.state.spotShadowMap.length>0&&ie.setValue(U,"spotShadowMap",tn.state.spotShadowMap,kt),tn.state.pointShadowMap.length>0&&ie.setValue(U,"pointShadowMap",tn.state.pointShadowMap,kt)),G.isSkinnedMesh){ie.setOptional(U,G,"bindMatrix"),ie.setOptional(U,G,"bindMatrixInverse");let Te=G.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),ie.setValue(U,"boneTexture",Te.boneTexture,kt))}G.isBatchedMesh&&(ie.setOptional(U,G,"batchingTexture"),ie.setValue(U,"batchingTexture",G._matricesTexture,kt),ie.setOptional(U,G,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",G._indirectTexture,kt),ie.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",G._colorsTexture,kt));let Un=V.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Q.update(G,V,$e),(Ci||At.receiveShadow!==G.receiveShadow)&&(At.receiveShadow=G.receiveShadow,ie.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Ye.envMapIntensity.value=L.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=cv()),Ci){if(ie.setValue(U,"toneMappingExposure",P.toneMappingExposure),At.needsLights&&fp(Ye,Qi),mt&&B.fog===!0&&ct.refreshFogUniforms(Ye,mt),ct.refreshMaterialUniforms(Ye,B,Mt,Nt,T.state.transmissionRenderTarget[M.id]),At.needsLights&&At.numLightProbeGrids>0){let Te=S,Ve=0;for(let ci of T.state.lightProbeGridArray)ci.texture!==null&&(Te.textures[Ve]=ci.texture,Te.min[Ve]=ci.boundingBox.min,Te.max[Ve]=ci.boundingBox.max,Te.resolution[Ve]=ci.resolution,Ve++);for(let ci in Te)Te[ci].length=Ve;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution}pr.upload(U,Mu(At),Ye,kt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(pr.upload(U,Mu(At),Ye,kt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(U,"center",G.center),ie.setValue(U,"modelViewMatrix",G.modelViewMatrix),ie.setValue(U,"normalMatrix",G.normalMatrix),ie.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let Te=B.uniformsGroups;for(let Ve=0,ci=Te.length;Ve<ci;Ve++){let wu=Te[Ve];Pt.update(wu,$e),Pt.bind(wu,$e)}}return $e}function fp(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function pp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(M,L,V){let B=Ut.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ut.get(M.texture).__webglTexture=L,Ut.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let V=Ut.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){rt=M,$=L,H=V;let B=null,G=!1,mt=!1;if(M){let ft=Ut.get(M);if(ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),it.copy(M.viewport),Ct.copy(M.scissor),Gt=M.scissorTest,gt.viewport(it),gt.scissor(Ct),gt.setScissorTest(Gt),q=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(M);else if(ft.__hasExternalTextures)kt.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Vt=M.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&Ut.has(Vt)&&(M.width!==Vt.image.width||M.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Rt=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[L])?B=Rt[L][V]:B=Rt[L],G=!0):M.samples>0&&kt.useMultisampledRTT(M)===!1?B=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?B=Rt[V]:B=Rt,it.copy(M.viewport),Ct.copy(M.scissor),Gt=M.scissorTest}else it.copy(Ot).multiplyScalar(Mt).floor(),Ct.copy(le).multiplyScalar(Mt).floor(),Gt=fe;if(V!==0&&(B=X),gt.bindFramebuffer(U.FRAMEBUFFER,B)&&gt.drawBuffers(M,B),gt.viewport(it),gt.scissor(Ct),gt.setScissorTest(Gt),G){let ft=Ut.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,V)}else if(mt){let ft=L;for(let bt=0;bt<M.textures.length;bt++){let Rt=Ut.get(M.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Rt.__webglTexture,V,ft)}}else if(M!==null&&V!==0){let ft=Ut.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,V)}q=-1};function Su(M){let L=Ut.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=be.textureFormatReadable(M.format),L.__typeReadable=be.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,B,G,mt,wt,ft=0){if(!(M&&M.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&wt!==void 0&&(bt=bt[wt],Array.isArray(bt)&&(bt=bt[0])),bt){gt.bindFramebuffer(U.FRAMEBUFFER,bt);try{let Rt=M.textures[ft],Vt=Rt.format,Qt=Rt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Et=Su(Rt);if(Et.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&V>=0&&V<=M.height-G&&U.readPixels(L,V,B,G,lt.convert(Vt),lt.convert(Qt),mt)}finally{let Rt=rt!==null?Ut.get(rt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,B,G,mt,wt,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&wt!==void 0&&(bt=bt[wt],Array.isArray(bt)&&(bt=bt[0])),bt)if(L>=0&&L<=M.width-B&&V>=0&&V<=M.height-G){gt.bindFramebuffer(U.FRAMEBUFFER,bt);let Rt=M.textures[ft],Vt=Rt.format,Qt=Rt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Et=Su(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(L,V,B,G,lt.convert(Vt),lt.convert(Qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Re=rt!==null?Ut.get(rt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Re);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $d(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(te),U.deleteSync(_e),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){let B=Math.pow(2,-V),G=Math.floor(M.image.width*B),mt=Math.floor(M.image.height*B),wt=L!==null?L.x:0,ft=L!==null?L.y:0;kt.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,wt,ft,G,mt),gt.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,B=null,G=0,mt=0){let wt,ft,bt,Rt,Vt,Qt,Et,te,Re,_e=M.isCompressedTexture?M.mipmaps[mt]:M.image;if(V!==null)wt=V.max.x-V.min.x,ft=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Vt=V.min.y,Qt=V.isBox3?V.min.z:0;else{let ie=Math.pow(2,-G);wt=Math.floor(_e.width*ie),ft=Math.floor(_e.height*ie),M.isDataArrayTexture?bt=_e.depth:M.isData3DTexture?bt=Math.floor(_e.depth*ie):bt=1,Rt=0,Vt=0,Qt=0}B!==null?(Et=B.x,te=B.y,Re=B.z):(Et=0,te=0,Re=0);let pe=lt.convert(L.format),qe=lt.convert(L.type),At;L.isData3DTexture?(kt.setTexture3D(L,0),At=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),At=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),At=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let tn=gt.getParameter(U.UNPACK_ROW_LENGTH),se=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),ji=gt.getParameter(U.UNPACK_SKIP_PIXELS),$e=gt.getParameter(U.UNPACK_SKIP_ROWS),Uo=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let Ci=M.isDataArrayTexture||M.isData3DTexture,Qi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let ie=Ut.get(M),Ye=Ut.get(L),Un=Ut.get(ie.__renderTarget),Te=Ut.get(Ye.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Un.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ve=0;Ve<bt;Ve++)Ci&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,G,Qt+Ve),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(L).__webglTexture,mt,Re+Ve)),U.blitFramebuffer(Rt,Vt,Rt+wt,Vt+ft,Et,te,Et+wt,te+ft,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Ut.has(M)){let ie=Ut.get(M),Ye=Ut.get(L);gt.bindFramebuffer(U.READ_FRAMEBUFFER,I),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Un=0;Un<bt;Un++)Ci?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.__webglTexture,G,Qt+Un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ie.__webglTexture,G),Qi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.__webglTexture,mt,Re+Un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ye.__webglTexture,mt),G!==0?U.blitFramebuffer(Rt,Vt,Rt+wt,Vt+ft,Et,te,Et+wt,te+ft,U.COLOR_BUFFER_BIT,U.NEAREST):Qi?U.copyTexSubImage3D(At,mt,Et,te,Re+Un,Rt,Vt,wt,ft):U.copyTexSubImage2D(At,mt,Et,te,Rt,Vt,wt,ft);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(At,mt,Et,te,Re,wt,ft,bt,pe,qe,_e.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(At,mt,Et,te,Re,wt,ft,bt,pe,_e.data):U.texSubImage3D(At,mt,Et,te,Re,wt,ft,bt,pe,qe,_e):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Et,te,wt,ft,pe,qe,_e.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Et,te,_e.width,_e.height,pe,_e.data):U.texSubImage2D(U.TEXTURE_2D,mt,Et,te,wt,ft,pe,qe,_e);gt.pixelStorei(U.UNPACK_ROW_LENGTH,tn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,ji),gt.pixelStorei(U.UNPACK_SKIP_ROWS,$e),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Uo),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(At),gt.unbindTexture()},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&kt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?kt.setTextureCube(M,0):M.isData3DTexture?kt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?kt.setTexture2DArray(M,0):kt.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){$=0,H=0,rt=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Nf=Math.PI*2;function Uf(i,t,e){let n=J("#b89b72"),s=J("#7f735b"),r=J("#d6c3a0"),o=J(e),a=J("#eee8d6"),l=J("#86a27b"),c=J("#75877d"),u=J("#c5ddd3",{transparent:!0,opacity:.2,side:Ae,roughness:.2}),f=(h,p,_=.7)=>St(i,.028,.036,_,h,_/2,p,n,10),d=(h,p,_,m=1)=>{let g=ms("plant","#c7b498");g.position.set(h,p,_),g.scale.setScalar(m),i.add(g)};if(t==="stairs"){for(let h=0;h<12;h++){let p=(h+1)*3.15/12,_=1.5-(h+.5)*3/12;D(i,1,.075,.29,0,p-.038,_,n,.015);for(let m of[-.47,.47])h%2===0&&St(i,.017,.017,.8,m,p+.35,_,s,8)}for(let h of[-.47,.47]){Pe(i,[[h,.85,1.43],[h,2.38,0],[h,3.98,-1.43]],.024,r);let p=D(i,.07,4.35,.1,h,1.55,0,s);p.rotation.x=-Math.atan2(3,3.15)}}else if(t==="bench"){for(let h of[-.58,.58])D(i,.09,.43,.48,h,.22,0,s),D(i,.07,.63,.07,h,.49,-.2,n);for(let h=0;h<4;h++)D(i,1.45,.055,.105,0,.46,-.17+h*.115,o);for(let h=0;h<3;h++)D(i,1.43,.085,.045,0,.6+h*.1,-.22,o)}else if(t==="picnic"){D(i,1.65,.065,.66,0,.76,0,n,.035);for(let h of[-.56,.56])for(let p of[-1,1]){let _=D(i,.08,.8,.08,h,.38,p*.26,s);_.rotation.x=p*.28}for(let h of[-.53,.53])D(i,1.65,.065,.28,0,.44,h,o,.035);for(let h of[-.56,.56])D(i,.08,.075,1.2,h,.38,0,s)}else if(t==="swing"||t==="hammock"){let h=t==="swing",p=h?2.1:.9;for(let g of[-.72,.72])if(h)for(let y of[-.4,.4]){let w=D(i,.075,p,.075,g,p/2,y,n);w.rotation.x=y>0?-.18:.18}else St(i,.045,.055,.9,g,.45,0,n);h&&D(i,1.7,.1,.12,0,2.04,0,n);let _=new Ht;_.userData.dynamic=!0,_.position.y=h?1.95:.86;let m=h?1.35:.35;for(let g of[-.5,.5])St(_,.009,.009,m,g,-m/2,0,s,6);D(_,h?1.1:1.55,.09,h?.5:.65,0,-m,0,o,.09),h&&D(_,1.1,.35,.07,0,-m+.13,-.22,o,.045),i.add(_),i.userData.swing=_}else if(t==="pergola"||t==="greenhouse"){let h=t==="greenhouse",p=h?2.1:2.2,_=h?1.8:2.2,m=h?1.85:2.35;for(let g of[-p/2+.05,p/2-.05])for(let y of[-_/2+.05,_/2-.05])D(i,.075,m,.075,g,m/2,y,n);for(let g of[-p/2,p/2])D(i,.08,.12,_+.15,g,m,0,n);for(let g of[-_/2,_/2])D(i,p+.15,.12,.08,0,m,g,n);if(h){for(let g of[-_/2,_/2]){D(i,p,m,.015,0,m/2,g,u,.001);for(let y=-1;y<=1;y++)D(i,.035,m,.035,y*p/4,m/2,g,n,.002)}for(let g of[-p/2,p/2])D(i,.015,m,_,g,m/2,0,u,.001);for(let g of[-1,1]){let y=D(i,p*.56,.025,_+.08,g*p*.25,m+.2,0,u,.002);y.rotation.z=-g*.37,Pe(i,[[g*p/2,m,-_/2],[0,m+.4,-_/2],[g*p/2,m,_/2],[0,m+.4,_/2]],.025,n)}d(-.6,.02,-.4,1.4),d(.55,.02,.4,1.4)}else{for(let g=0;g<9;g++)D(i,p+.2,.06,.045,0,m+.08,-_/2+g*_/8,r);for(let g=0;g<12;g++){let y=g*.7;Xt(i,-p/2+.1,m-.1+g%3*.05,-_/2+g*.14,.12,.04,.17,l),g%3===0&&Xt(i,-p/2+.08,m-.2,-_/2+g*.14,.08,.09,.08,J("#d8b8ba"))}}}else if(t==="planter"){D(i,1.2,.35,.4,0,.2,0,o,.045),D(i,1.12,.018,.32,0,.385,0,J("#7a6e52"),.005);for(let h=0;h<7;h++){let p=-.48+h*.16;St(i,.009,.012,.22,p,.49,0,l,6),Xt(i,p,.59,.01,.095,.075,.085,J(h%2?"#d8c6b0":"#b8c5a5"))}}else if(t==="pond"){let h=St(i,.83,.8,.09,0,.05,0,J("#b6baa7"),48);h.scale.z=.75;let p=St(i,.73,.73,.018,0,.102,0,J("#9abeb3",{roughness:.23}),48);p.scale.z=.75;for(let _=0;_<4;_++){let m=_*1.7,g=St(i,.12,.12,.008,Math.cos(m)*.4,.12,Math.sin(m)*.3,l,16);Xt(i,Math.cos(m)*.4,.15,Math.sin(m)*.3,.04,.025,.04,J("#e7c2bd"))}i.userData.water=!0}else if(t==="fountain")St(i,.42,.4,.15,0,.08,0,o,32),St(i,.33,.33,.018,0,.16,0,J("#a8c9bc"),32),St(i,.08,.14,.56,0,.4,0,o),St(i,.25,.12,.07,0,.72,0,o,32),Xt(i,.06,.84,0,.11,.08,.07,J("#b6bc9d")),i.userData.water=!0;else if(t==="parasol"){St(i,.025,.035,2.15,0,1.07,0,n),St(i,.17,.2,.05,0,.03,0,J("#b6b9a2"),20);let h=xe(i,new yi(.85,.35,12),o,0,2.05,0);for(let p=0;p<12;p++){let _=p*Nf/12;Pe(i,[[0,2.22,0],[Math.cos(_)*.43,2.07,Math.sin(_)*.43],[Math.cos(_)*.82,1.88,Math.sin(_)*.82]],.008,a)}}else if(t==="gardenlamp"||t==="walllamp"){let h=t==="walllamp";h?(D(i,.12,.22,.07,0,0,-.045,n),Pe(i,[[0,.03,0],[0,.02,.13],[0,-.03,.15]],.016,s)):(St(i,.1,.13,.04,0,.025,0,s),St(i,.018,.025,.65,0,.35,0,n));let p=h?-.05:.72,_=new rn({color:"#f4deb2",emissive:"#ffcf83",emissiveIntensity:.3,roughness:.8});D(i,.16,.18,.16,0,p,h?.13:0,_,.025),St(i,.13,.09,.09,0,p+.13,h?.13:0,s,8),i.userData.glowing=_}else if(t==="hydrangea"||t==="lemon"||t==="succulent"||t==="vase")if(t==="succulent"){D(i,.31,.095,.22,0,.05,0,o,.025);for(let h=0;h<3;h++)for(let p=0;p<5;p++){let _=p*1.256;Xt(i,-.1+h*.1+Math.cos(_)*.035,.13,Math.sin(_)*.035,.035,.025,.055,l)}i.userData.plant=!0}else if(t==="vase"){St(i,.045,.085,.22,0,.11,0,o);for(let h=0;h<3;h++){Pe(i,[[0,.2,0],[(h-1)*.025,.32,0],[(h-1)*.06,.4,0]],.004,l);for(let p=0;p<5;p++){let _=p*1.25;Xt(i,(h-1)*.06+Math.cos(_)*.025,.4,Math.sin(_)*.025,.02,.012,.02,J("#dfc7c3"))}}i.userData.plant=!0}else{St(i,.2,.15,.3,0,.15,0,o),St(i,.18,.18,.01,0,.31,0,s),St(i,.016,.026,t==="lemon"?.85:.22,0,t==="lemon"?.7:.4,0,n);for(let h=0;h<10;h++){let p=h*2.4,_=t==="lemon"?.25:.22,m=t==="lemon"?.8+h%3*.14:.45+h%3*.07;Xt(i,Math.cos(p)*_,m,Math.sin(p)*_,.16,.16,.13,t==="lemon"?l:J(h%3?"#aab9bc":"#c3b0c1")),t==="lemon"&&h%2===0&&Xt(i,Math.cos(p)*_,m-.07,Math.sin(p)*_+.05,.04,.055,.04,J("#e0cb75"))}i.userData.plant=!0}else if(t==="trellis"||t==="fence"){let h=t==="trellis",p=h?1.15:1,_=h?1.65:.8;for(let m of[-p/2+.04,p/2-.04])D(i,.06,_,.07,m,_/2,0,n);for(let m=0;m<(h?5:3);m++)D(i,p,.035,.03,0,.17+m*(_-.25)/(h?4:2),.02,r);for(let m=0;m<6;m++)D(i,.025,_-.12,.04,-p/2+.1+m*(p-.2)/5,_/2,0,n);if(h)for(let m=0;m<12;m++){let g=m*2.4;Xt(i,Math.cos(g)*p*.36,.2+m*.115,.07,.09,.055,.04,l)}}else if(t==="bicycle"){for(let h of[-.5,.5]){let p=xe(i,new Vn(.29,.026,8,32),s,h,.31,0);for(let _=0;_<8;_++){let m=_*Nf/8;Pe(i,[[h,.31,0],[h+Math.cos(m)*.28,.31+Math.sin(m)*.28,0]],.004,r)}}Pe(i,[[-.5,.31,0],[0,.31,0],[-.17,.64,0],[-.5,.31,0]],.022,o),Pe(i,[[-.17,.64,0],[.38,.68,0],[0,.31,0]],.022,o),Pe(i,[[.5,.31,0],[.36,.74,0],[.4,.85,0]],.018,c),D(i,.18,.045,.13,-.2,.72,0,s,.025),D(i,.16,.018,.23,.4,.85,0,c,.01)}else if(t==="mailbox")D(i,.06,.85,.06,0,.43,0,n),D(i,.35,.28,.3,0,.94,0,o,.05),D(i,.23,.018,.009,0,.98,.158,s,.002),D(i,.2,.005,.12,0,.91,.16,a,.003);else if(t==="barbecue"||t==="firepit"||t==="fireplace"){let h=t==="fireplace";if(h)D(i,1.2,1.08,.38,0,.54,0,o,.035),D(i,.85,.62,.045,0,.42,.21,s,.12),D(i,1.3,.075,.48,0,1.11,0,a,.025),D(i,1.25,.09,.52,0,.045,.08,o,.03);else if(St(i,t==="firepit"?.43:.35,.24,.25,0,t==="firepit"?.19:.6,0,s,24),t==="barbecue")for(let g of[-.27,.27])for(let y of[-.16,.16])f(g,y,.58);let p=h?.25:t==="firepit"?.24:.65,_=h?.24:0;for(let g=0;g<3;g++){let y=D(i,.4,.045,.06,0,p,_,n,.01);y.rotation.y=g*1.05}let m=Xt(i,0,p+.11,_,.07,.14,.06,new rn({color:"#efc385",emissive:"#f2a45b",emissiveIntensity:.8}));m.userData.dynamic=!0,i.userData.flame=m}else if(t==="easel"){for(let p of[-.2,.2]){let _=D(i,.045,1.3,.045,p,.64,0,n);_.rotation.z=-p*.22}let h=D(i,.04,1.1,.04,0,.52,-.2,n);h.rotation.x=-.25,D(i,.61,.045,.15,0,.55,.06,n),D(i,.51,.62,.035,0,.93,.025,a),D(i,.43,.5,.006,0,.93,.046,J("#b8c5a4"));for(let p=0;p<3;p++){let _=xe(i,new yi(.08,.25,3),l,-.13+p*.13,.86,.055)}}else if(t==="recordplayer"){D(i,.45,.12,.35,0,.08,0,o,.025);let h=St(i,.14,.14,.012,-.04,.15,0,J("#4b5c53"),36);h.userData.dynamic=!0,i.userData.record=h,D(h,.06,.008,.015,.07,.009,0,r,.002),St(i,.027,.027,.014,-.04,.16,0,r,20),Pe(i,[[.16,.16,-.1],[.14,.18,.08],[.06,.18,.11]],.009,c)}else if(t==="laptop"){D(i,.4,.022,.28,0,.017,0,o,.015);let h=new Ht;h.position.set(0,.025,-.13),D(h,.4,.28,.018,0,.14,0,o,.015);let p=new rn({color:"#8faeaa",emissive:"#8db4ad",emissiveIntensity:.2});D(h,.35,.22,.004,0,.15,.012,p,.008),h.rotation.x=-.13,i.add(h),i.userData.screen=p;for(let _=0;_<4;_++)D(i,.29,.001,.012,0,.03,-.05+_*.025,s,.001)}else if(t==="futon"||t==="tatami"){let h=t==="futon";if(D(i,h?1.35:1.8,h?.12:.025,h?1.95:.9,0,h?.08:.014,0,o,.06),h)D(i,1.3,.09,1.35,0,.18,.27,J("#c8c8a9"),.06),D(i,1.1,.12,.38,0,.2,-.68,a,.08);else for(let p of[-.86,.86])D(i,.05,.005,.86,p,.03,0,J("#7e8f71"),.002)}else if(t==="lowtable"||t==="island"){let h=t==="lowtable",p=h?1.1:1.4,_=h?.65:.78,m=h?.34:.9;if(D(i,p,.065,_,0,m-.03,0,h?n:a,.04),h)for(let g of[-.43,.43])for(let y of[-.23,.23])f(g,y,.28);else{D(i,p-.1,m-.1,_-.08,0,m/2-.03,0,o);for(let g of[-.34,.34])D(i,.61,.58,.02,g,.46,_/2,n,.012),D(i,.18,.016,.025,g,.68,_/2+.02,s,.005)}}else if(t==="zabuton")D(i,.5,.1,.5,0,.06,0,o,.08),D(i,.04,.005,.04,0,.115,0,r,.01);else if(t==="shoji"){D(i,1.35,1.93,.06,0,.98,0,a,.015);for(let h of[-.65,.65])D(i,.055,1.97,.1,h,.99,0,n);for(let h=0;h<6;h++)D(i,.018,1.86,.08,-.55+h*.22,.98,0,n,.003);for(let h=0;h<8;h++)D(i,1.27,.018,.08,0,.15+h*.235,0,n,.003)}else if(t==="toilet"){D(i,.42,.68,.22,0,.37,-.23,a,.045);let h=St(i,.24,.15,.22,0,.35,.08,a,28);h.scale.z=1.22;let p=xe(i,new Vn(.17,.04,8,32),o,0,.48,.08);p.rotation.x=Math.PI/2,p.scale.y=1.3,D(i,.27,.25,.3,0,.16,.03,a,.07),D(i,.09,.012,.04,.1,.72,-.23,c,.007)}else if(t==="shower"){D(i,.85,.07,.85,0,.05,0,a,.08),D(i,.014,1.85,.85,-.41,.97,0,u,.001),D(i,.85,1.85,.014,0,.97,-.41,u,.001);for(let p of[-.42,.42])D(i,.018,1.9,.018,p,.98,-.42,c);Pe(i,[[-.32,1.1,-.3],[-.32,1.7,-.3],[-.2,1.82,-.2]],.016,c);let h=St(i,.1,.1,.025,-.2,1.8,-.2,c);i.userData.water=!0}else if(t==="dresser"){D(i,1.1,.065,.45,0,.71,0,n,.035);for(let p of[-.46,.46])f(p,.13,.7);D(i,.42,.57,.39,-.29,.37,0,o),D(i,.35,.5,.02,-.29,.39,.21,n),D(i,.08,.02,.03,-.29,.57,.235,s);let h=St(i,.27,.27,.025,0,1.03,-.17,J("#cadcd4",{metalness:.3,roughness:.12}),40);h.rotation.x=Math.PI/2}else if(t==="washer"){D(i,.6,.8,.59,0,.42,0,o,.04);let h=St(i,.19,.19,.035,0,.4,.31,c,32);h.rotation.x=Math.PI/2;let p=St(i,.15,.15,.04,0,.4,.335,J("#94b2aa",{roughness:.2}),32);p.rotation.x=Math.PI/2;let _=new Ht;_.userData.dynamic=!0,_.position.set(0,.4,.36),D(_,.22,.025,.006,0,0,0,r,.006),D(_,.025,.18,.006,0,0,0,a,.006),i.add(_),i.userData.drumSpin=_,D(i,.46,.05,.018,0,.72,.306,s,.004);for(let m of[-.17,.17])Xt(i,m,.72,.33,.024,.024,.014,a)}else if(t==="teaset"){D(i,.4,.018,.3,0,.015,0,n,.055),Xt(i,-.06,.11,0,.09,.075,.07,o),St(i,.055,.065,.035,-.06,.19,0,o),Xt(i,-.06,.22,0,.015,.022,.015,s);for(let h of[.09,.17])St(i,.04,.035,.06,h,.06,.06,a,16);i.userData.steam=!0}else if(t==="bread"){D(i,.3,.018,.22,0,.013,0,r,.05),Xt(i,0,.08,0,.13,.07,.08,o);for(let h=0;h<3;h++){let p=D(i,.012,.006,.09,-.07+h*.07,.144,0,a,.005);p.rotation.y=-.4}}else if(t==="basket"){D(i,.4,.27,.35,0,.15,0,o,.06);for(let h=0;h<6;h++)D(i,.39,.007,.008,0,.05+h*.04,.178,r,.002);Pe(i,[[-.15,.28,0],[-.13,.43,0],[.13,.43,0],[.15,.28,0]],.018,n)}return!0}var Eo=new C;function Ln(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Eo.copy(t),Eo[n]=0,Eo.normalize();let c=.5*o/(o+a),u=1-Eo.angleTo(i)/l;return Math.sign(Eo[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Zl=class i extends In{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,_=new C,m=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),h[y+0]=Ln(_,c,"z","y",r,n),h[y+1]=1-Ln(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),h[y+0]=1-Ln(_,c,"z","y",r,n),h[y+1]=1-Ln(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),h[y+0]=1-Ln(_,c,"x","z",r,t),h[y+1]=Ln(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),h[y+0]=1-Ln(_,c,"x","z",r,t),h[y+1]=1-Ln(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),h[y+0]=1-Ln(_,c,"x","y",r,t),h[y+1]=1-Ln(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),h[y+0]=Ln(_,c,"x","y",r,t),h[y+1]=1-Ln(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ff(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new me;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Of(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][d]);let p=Of(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Of(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new je(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Wh=new Map,Xh=new Map;function J(i,t={}){let e=i+JSON.stringify(t);return Xh.has(e)||Xh.set(e,new rn({color:i,roughness:.88,...t})),Xh.get(e)}var oi=J("#bb9163"),Dn=J("#d0ae7f"),an=J("#8c704e"),un=J("#eee6d4"),gr=J("#667368",{roughness:.65}),wi=["#658763","#7b9c70","#93aa7b","#547a5b"].map(i=>J(i));function Yh(i,t){return Wh.has(i)||Wh.set(i,t()),Wh.get(i)}function xe(i,t,e,n=0,s=0,r=0){let o=new Rn(t,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}function D(i,t,e,n,s,r,o,a=oi,l=.025){t=Math.max(.005,t),e=Math.max(.005,e),n=Math.max(.005,n);let c=Math.min(l,t/3,e/3,n/3),u=`b${t},${e},${n},${c}`;return xe(i,Yh(u,()=>c>.001?new Zl(t,e,n,2,c):new In(t,e,n)),a,s,r,o)}function St(i,t,e,n,s,r,o,a=oi,l=18){return xe(i,Yh(`c${t},${e},${n},${l}`,()=>new er(t,e,n,l)),a,s,r,o)}function Xt(i,t,e,n,s,r,o,a){let l=xe(i,Yh("sphere",()=>new io(1,12,8)),a,t,e,n);return l.scale.set(s,r,o),l}function Pe(i,t,e,n){let s=new nr(t.map(r=>new C(...r)));return xe(i,new so(s,12,e,6,!1),n)}function gs(i,t,e,n,s=oi){for(let r of[-t/2+.08,t/2-.08])for(let o of[-e/2+.08,e/2-.08]){let a=St(i,.035,.026,n,r,n/2,o,s,10);a.rotation.z=-r*.04}}function _s(i,t,e,n){Xt(i,t,e,n,.026,.026,.025,J("#a68c5a",{roughness:.5}))}function Jl(i,t,e,n,s,r=2){D(i,t,n-.12,e,0,n/2+.06,0,oi),gs(i,t,e,.15);for(let o=0;o<r;o++){let a=(n-.18)/r,l=.15+a*(o+.5);D(i,t-.08,a-.025,.045,0,l,e/2+.014,J(s)),_s(i,0,l,e/2+.047)}D(i,t+.04,.055,e+.025,0,n+.01,0,Dn)}function hv(i,t,e,n,s=8,r=1){let o=["#a5b3a0","#d1b48a","#b69783","#ece0bb","#819a94","#c6b3be"];for(let a=0;a<s;a++){let l=(.26+a*7%5*.025)*r,c=.052*r;D(i,c,l,.17*r,t+a*.064*r,e+l/2,n,J(o[a%o.length]),.005),D(i,c*.7,.012,.004,t+a*.064*r,e+l*.7,n+.087*r,un,.001)}}function uv(i,t,e,n,s=!1){if(s){let r=St(i,t/2,t/2,.018,0,.012,0,J(n),64);r.castShadow=!1;for(let o of[t*.43,t*.45,t*.33]){let a=xe(i,new Vn(o,.006,4,64),J("#eadfc4"),0,.026,0);a.rotation.x=Math.PI/2,a.castShadow=!1}}else{D(i,t,.018,e,0,.012,0,J(n),.05);for(let r of[-t/2+.08,t/2-.08])D(i,.018,.005,e-.13,r,.023,0,J("#eee0c1"),.002);for(let r of[-e/2+.08,e/2-.08])D(i,t-.13,.005,.018,0,.023,r,J("#eee0c1"),.002);for(let r=0;r<16;r++)for(let o of[-e/2-.025,e/2+.025])D(i,.018,.008,.09,-t/2+.08+r*(t-.16)/15,.012,o,J("#c7b998"),.002)}}function dv(i,t,e,n){St(i,t*.85,t*.62,e,0,e/2,0,J(n)),St(i,t,t,.048,0,e-.02,0,J(n)),St(i,t*.84,t*.84,.01,0,e+.009,0,J("#6d6249"))}function fv(i,t,e){let n=t==="rubber",s=["plant","flowers","cactus"].includes(t),r=s?.12:t==="monstera"?.21:.17,o=s?.17:t==="rubber"?.4:.27;if(dv(i,r,o,e),i.userData.plant=!0,t==="cactus"){St(i,.075,.07,.23,0,o+.11,0,wi[1],12),Xt(i,0,o+.23,0,.074,.06,.074,wi[1]);for(let c of[-1,1])St(i,.03,.03,.13,c*.09,o+.12,0,wi[1],10),Xt(i,c*.09,o+.19,0,.03,.03,.03,wi[1]),D(i,.06,.04,.05,c*.06,o+.08,0,wi[1]);for(let c=0;c<5;c++){let u=c*1.25;D(i,.005,.16,.005,Math.cos(u)*.074,o+.1,Math.sin(u)*.074,J("#b1c098"),.001)}return}if(t==="flowers"){for(let c=0;c<5;c++){let u=c*2.4,f=Math.cos(u)*.1,d=Math.sin(u)*.1,h=o+.15+c%3*.04;Pe(i,[[0,o,0],[f*.4,h-.06,d*.5],[f,h,d]],.006,wi[1]);for(let p=0;p<5;p++){let _=p*1.256;Xt(i,f+Math.cos(_)*.034,h,d+Math.sin(_)*.034,.026,.015,.026,J(c%3?"#eee9d2":"#dab6ae"))}Xt(i,f,h+.009,d,.018,.014,.018,J("#d3b75f"))}return}let a=t==="fern"?18:n?11:t==="monstera"?10:12,l=n?1.35:t==="monstera"?1.05:s?.4:.56;n&&St(i,.018,.025,l-o,0,(l+o)/2,0,J("#7f7d50"),10);for(let c=0;c<a;c++){let u=c*2.3999,f=(t==="fern"?.3:s?.17:.38)*(c%3*.14+.7),d=n?o+.2+c*.065:o+(l-o)*(.3+c%5*.16),h=Math.cos(u)*f,p=Math.sin(u)*f;Pe(i,[[0,o,0],[h*.35,d-.1,p*.35],[h,d,p]],s?.005:.009,wi[0]),Xt(i,h,d,p,s?.075:t==="fern"?.065:.13,s?.02:.03,s?.13:t==="fern"?.25:.22,wi[c%4]).rotation.set(.15+Math.cos(u)*.35,u,Math.sin(u)*.3)}}function Zn(i){i.updateMatrixWorld(!0);let t=new Map,e=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh||n.material.transparent)return;let s=n,r=!1;for(;s&&s!==i;)s.userData.dynamic&&(r=!0),s=s.parent;if(r)return;let o=t.get(n.material.uuid);o||(o={material:n.material,geometries:[],objects:[]},t.set(n.material.uuid,o));let a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();a.applyMatrix4(e.clone().multiply(n.matrixWorld)),o.geometries.push(a),o.objects.push(n)});for(let n of t.values()){let s=Ff(n.geometries,!1);for(let r of n.geometries)r.dispose();if(s){for(let r of n.objects)r.removeFromParent();s.userData.owned=!0,xe(i,s,n.material)}}return i}function ms(i,t=It[i]?.color||"#c5ad88",e=!1){let n=new Ht,s=J(t),r=J(t,{roughness:1});if(n.userData.type=i,n.userData.dynamicParts=[],i==="sofa"||i==="armchair"){let o=i==="sofa"?2.1:.86,a=.86;gs(n,o-.12,a-.06,.17,an),D(n,o-.07,.21,a-.04,0,.24,0,r,.07),D(n,o-.16,.53,.19,0,.57,-.33,r,.075);for(let f of[-o/2+.1,o/2-.1])D(n,.18,.4,.86,f,.44,0,r,.08);let l=i==="sofa"?2:1;for(let f=0;f<l;f++)D(n,(o-.4)/l-.025,.18,.64,-(o-.4)/2+(o-.4)/l*(f+.5),.44,.05,J(t,{roughness:.98}),.07);let c=D(n,.31,.32,.12,-o*.22,.67,-.19,J("#e1d0ab"),.07);c.rotation.z=.15;let u=D(n,.28,.27,.12,o*.22,.65,-.18,J("#b5b991"),.06);u.rotation.z=-.15}else if(i==="bed"){gs(n,1.55,2.1,.2),D(n,1.65,.21,2.18,0,.28,0,Dn,.045),D(n,1.7,.78,.1,0,.5,-1.07,oi,.05);for(let o of[-.8,.8])St(n,.045,.045,.86,o,.48,-1.07,Dn);D(n,1.51,.23,2.06,0,.46,.01,un,.09),D(n,1.53,.15,1.42,0,.61,.32,r,.08),D(n,1.54,.22,.12,0,.57,1.02,r,.04);for(let o of[-.38,.38]){let a=D(n,.62,.15,.42,o,.63,-.67,J("#ece6d2"),.07);a.rotation.x=-.09}D(n,.31,.025,1.37,.48,.7,.3,J("#b6bc97"),.02);for(let o=0;o<8;o++)D(n,1.3,.005,.008,0,.696,-.2+o*.15,J("#bcc59e"),.001)}else if(i==="nightstand"){Jl(n,.6,.52,.56,t,2);let o=new Ht;o.userData.dynamic=!0,D(o,.5,.18,.045,0,.39,.28,s),_s(o,0,.39,.31),n.add(o),n.userData.dynamicParts.push({node:o,kind:"drawer"})}else if(i==="desk"){D(n,1.55,.07,.7,0,.76,0,Dn,.045),gs(n,1.43,.61,.72),D(n,.43,.44,.57,-.47,.49,-.025,oi);for(let a=0;a<3;a++)D(n,.36,.12,.04,-.47,.35+a*.135,.28,s,.014),_s(n,-.47,.35+a*.135,.31);let o=new Ht;o.userData.dynamic=!0,D(o,.71,.11,.045,.25,.675,.28,s),_s(o,.25,.675,.31),n.add(o),n.userData.dynamicParts.push({node:o,kind:"drawer"})}else if(i==="chair"){gs(n,.46,.49,.4),D(n,.51,.1,.49,0,.42,0,r,.045);for(let o of[-.2,.2])St(n,.018,.018,.42,o,.63,-.22,oi,10);D(n,.47,.24,.055,0,.73,-.22,s,.065)}else if(i==="coffee"||i==="roundtable"){let o=i==="roundtable",a=o?1.2:1.3,l=o?1.2:.7,c=o?.8:.48;if(o){St(n,.6,.6,.07,0,c-.025,0,Dn,64),St(n,.065,.12,c-.12,0,(c-.12)/2,0,oi);for(let u=0;u<3;u++){let f=u*2.094,d=D(n,.54,.07,.07,Math.cos(f)*.17,.06,Math.sin(f)*.17,oi);d.rotation.y=-f}}else D(n,a,.07,l,0,c-.025,0,s,.13),gs(n,a-.14,l-.1,c-.07),D(n,a-.18,.035,l-.18,0,.19,0,Dn,.03)}else if(i==="console"){Jl(n,1.4,.42,.73,t,1);for(let a=0;a<23;a++)D(n,.018,.46,.012,-.64+a*.056,.43,.242,J("#d8c2a0"),.003);D(n,.015,.49,.02,0,.43,.25,an);let o=new Ht;o.userData.dynamic=!0,D(o,.57,.45,.035,.34,.43,.247,s);for(let a=0;a<9;a++)D(o,.012,.4,.008,.1+a*.056,.43,.27,Dn,.002);_s(o,.08,.43,.28),n.add(o),n.userData.dynamicParts.push({node:o,kind:"drawer"})}else if(i==="bookshelf"){D(n,1.15,1.92,.06,0,.98,-.15,s);for(let o of[-.55,.55])D(n,.065,1.94,.37,o,.98,0,an);for(let o=0;o<5;o++)D(n,1.17,.05,.38,0,.08+o*.46,0,Dn);for(let o=0;o<4;o++)hv(n,-.43,.105+o*.46,0,o===2?9:11,.92),o===1&&(D(n,.23,.09,.2,.35,.72,0,J("#b59c81")),D(n,.25,.05,.2,.35,.79,0,un))}else if(i==="wardrobe"){gs(n,1.18,.56,.13),D(n,1.2,1.8,.59,0,1.02,0,s),D(n,1.26,.07,.64,0,1.94,0,Dn);for(let o of[-.3,.3]){let a=new Ht;a.userData.dynamic=!0,a.position.set(o-.27,.17,.31),D(a,.54,1.7,.045,.27,.85,0,s);for(let l=0;l<17;l++)D(a,.47,.022,.018,.27,.17+l*.078,.026,Dn,.002);_s(a,o<0?.49:.06,.86,.045),n.add(a),n.userData.dynamicParts.push({node:a,kind:"door"})}}else if(["monstera","fern","plant","flowers","rubber","cactus"].includes(i))fv(n,i,t);else if(i==="rug"||i==="roundrug")uv(n,It[i].w,It[i].d,t,i==="roundrug");else if(i==="floorlamp"||i==="lamp"){let o=i==="floorlamp",a=o?1.55:.52;St(n,o?.17:.12,o?.18:.13,.035,0,.025,0,an,30),St(n,.018,.024,a*.73,0,a*.37,0,an,10);let l=new rn({color:t,roughness:.85,emissive:"#f2b86d",emissiveIntensity:.18,side:Ae});St(n,o?.14:.095,o?.26:.17,o?.27:.18,0,a-.14,0,l,32),St(n,o?.23:.145,o?.23:.145,.012,0,a-(o?.27:.23),0,un,32),n.userData.glowing=l;let c=Xt(n,0,a-.23,0,.045,.05,.045,J("#ffe2a9",{emissive:"#ffd28b",emissiveIntensity:1}));c.castShadow=!1}else if(i==="books"){let o=[t,"#d6bb94","#b0bba2"];for(let a=0;a<3;a++){let l=new Ht;D(l,.38,.032,.26,0,.018,0,J(o[a]),.006),D(l,.35,.024,.245,-.005,.038,-.003,un,.002),D(l,.38,.008,.26,0,.054,0,J(o[a]),.003),l.position.y=a*.048,l.rotation.y=(a-1)*.12,n.add(l)}}else if(i==="mug"){St(n,.085,.07,.16,0,.095,0,s,24),St(n,.077,.077,.01,0,.18,0,J("#6d7350"),24);let o=xe(n,new Vn(.055,.015,6,16),s,.09,.11,0);o.rotation.y=Math.PI/2,St(n,.12,.12,.012,0,.012,0,un,32),n.userData.steam=!0}else if(i==="radio"){D(n,.48,.28,.23,0,.17,0,s,.035);for(let o=0;o<7;o++)D(n,.23,.007,.004,-.065,.087+o*.025,.12,J("#557267"),.001);D(n,.14,.07,.01,.13,.24,.12,J("#e3d8b6"),.004);for(let o of[.14,.07]){let a=St(n,.027,.027,.015,.145,o,.126,un,16);a.rotation.x=Math.PI/2}Pe(n,[[-.13,.32,0],[-.1,.38,0],[.09,.38,0],[.13,.32,0]],.013,an),D(n,.006,.26,.006,.18,.45,-.06,gr,.001)}else if(i==="candle"){St(n,.085,.085,.19,0,.11,0,s,24),St(n,.074,.074,.008,0,.21,0,un,24);let o=Xt(n,0,.25,0,.02,.045,.02,new rn({color:"#f9d594",emissive:"#ffaf55",emissiveIntensity:1.2}));o.userData.dynamic=!0,n.userData.flame=o}else if(i==="catbed"){let o=St(n,.34,.3,.13,0,.08,0,s,40);o.scale.z=.83;let a=xe(n,new Vn(.27,.065,8,40),s,0,.13,0);a.rotation.x=Math.PI/2,a.scale.y=.85;let l=Xt(n,0,.13,0,.25,.07,.2,J("#e6d6b7"))}else if(i==="catfood"){D(n,.4,.018,.32,0,.02,0,J("#c7b998"),.07);for(let o of[-.095,.095])if(St(n,.075,.062,.055,o,.055,0,s,24),St(n,.064,.064,.004,o,.084,0,J(o>0?"#9ab7b2":"#ac8658"),24),o<0)for(let a=0;a<7;a++)Xt(n,o+Math.sin(a*2)*.04,.09,Math.cos(a*2)*.04,.012,.009,.012,an)}else if(i==="kitchen"){Jl(n,1.65,.65,.86,t,2),D(n,1.71,.07,.69,0,.87,0,J("#ddd8bd"),.02),D(n,.54,.028,.41,-.35,.918,0,gr,.07),D(n,.43,.02,.31,-.35,.933,0,J("#a5b9ad"),.06),Pe(n,[[-.35,.93,-.16],[-.35,1.18,-.16],[-.35,1.22,.03],[-.35,1.1,.04]],.018,gr);for(let o of[-.12,.13]){St(n,.115,.115,.012,.35,.918,o,an,24);let a=xe(n,new Vn(.068,.009,5,20),gr,.35,.929,o);a.rotation.x=Math.PI/2}St(n,.09,.085,.12,.35,1,.1,J("#a0b5a1"),24),St(n,.094,.094,.012,.35,1.065,.1,un,24),_s(n,.35,1.08,.1),n.userData.steam=!0}else if(i==="fridge"){D(n,.6,1.46,.61,0,.75,0,s,.07);let o=new Ht;o.userData.dynamic=!0,o.position.set(-.27,.05,.32),D(o,.56,1.36,.06,.27,.7,0,s,.06),D(o,.035,.3,.04,.49,.83,.05,an,.012),D(o,.5,.008,.003,.27,1.04,.032,J("#bdc4b1"),.001),D(o,.11,.13,.004,.18,.73,.036,J("#c7d1a7"),.005),D(o,.12,.1,.004,.35,.88,.037,J("#ddb4a1"),.005),n.add(o),n.userData.dynamicParts.push({node:o,kind:"door"})}else if(i==="bathtub"){D(n,1.7,.48,.8,0,.3,0,s,.2),D(n,1.48,.06,.61,0,.55,0,J("#d0e1d8",{roughness:.28,transparent:!0,opacity:.85}),.18),D(n,1.58,.045,.7,0,.57,0,un,.19),D(n,1.38,.012,.5,0,.6,0,J("#b6d5cd",{roughness:.2}),.14);for(let o of[-.55,.55])for(let a of[-.25,.25])Xt(n,o,.08,a,.06,.09,.05,an);Pe(n,[[.7,.58,-.3],[.7,.85,-.3],[.6,.88,-.26],[.58,.78,-.2]],.02,gr),n.userData.bubbles=!0}else if(i==="basin"){Jl(n,.68,.5,.77,t,1),D(n,.71,.05,.54,0,.79,0,un,.04);let o=St(n,.21,.15,.07,0,.83,0,un,32);o.scale.z=.75;let a=St(n,.14,.14,.01,0,.87,0,J("#b5cec0"),32);a.scale.z=.75,Pe(n,[[0,.82,-.18],[0,1.03,-.18],[0,1.05,-.06],[0,.98,0]],.016,gr)}else if(i==="piano"){D(n,1.35,1.02,.3,0,.59,-.1,J("#746447")),D(n,1.45,.06,.57,0,.5,.05,s);for(let o of[-.59,.59])D(n,.075,.5,.48,o,.25,.02,an);for(let o=0;o<18;o++)D(n,.065,.035,.24,-.59+o*.069,.551,.17,un,.004),o%7!==2&&o%7!==6&&D(n,.034,.03,.14,-.556+o*.069,.58,.11,J("#525342"),.003);D(n,.65,.35,.03,0,.85,.07,Dn);for(let o=0;o<4;o++)D(n,.05,.009,.2,-.15+o*.1,.06,.3,J("#b39963"))}else if(i==="painting"){D(n,.68,.62,.05,0,0,0,s,.015),D(n,.58,.52,.01,0,0,.032,J("#e7e4cb"),.004);let o=new Ht;D(o,.5,.44,.006,0,0,.042,J("#cbd7bc"),.002);for(let a=0;a<5;a++){let l=xe(o,new yi(.06+a*.003,.21+a%2*.1,3),wi[a%4],-.2+a*.105,-.05,.055);l.rotation.z=(a%2-.5)*.1}Xt(o,.15,.13,.055,.045,.045,.005,J("#e2c382")),n.add(o)}else if(i==="clock"){let o=St(n,.2,.2,.06,0,0,0,s,48);o.rotation.x=Math.PI/2;let a=St(n,.17,.17,.008,0,0,.035,un,48);a.rotation.x=Math.PI/2;for(let c=0;c<12;c++){let u=c*pv/12;D(n,.009,.024,.004,Math.sin(u)*.14,Math.cos(u)*.14,.042,an,.002)}D(n,.008,.105,.005,0,.043,.047,an,.002);let l=D(n,.08,.01,.005,.03,0,.048,an,.002);n.userData.clockHand=l}return["sofa","armchair","bed","nightstand","desk","chair","coffee","roundtable","console","bookshelf","wardrobe","monstera","fern","plant","flowers","rubber","cactus","rug","roundrug","floorlamp","lamp","books","mug","radio","candle","catbed","catfood","kitchen","fridge","bathtub","basin","piano","painting","clock"].includes(i)||Uf(n,i,t),e||Zn(n),n.userData.height=It[i]?.h||1,n}var pv=Math.PI*2;function Bf(){let i=new Ht,t=J("#d5af7d"),e=J("#f1dec0"),n=J("#57634d");Xt(i,0,.17,0,.23,.16,.12,t);let s=new Ht;s.position.set(.19,.26,0),Xt(s,0,0,0,.13,.12,.12,t);for(let o of[-.078,.078]){let a=xe(s,new yi(.055,.12,3),t,0,.12,o);a.rotation.x=o>0?.15:-.15,Xt(s,.105,.015,o*.7,.012,.021,.012,n)}Xt(s,.124,-.035,0,.018,.014,.023,J("#b68c7d")),i.add(s);for(let o of[-.13,.12])for(let a of[-.07,.07])Xt(i,o,.055,a,.055,.07,.045,e);let r=Pe(i,[[-.18,.18,0],[-.36,.24,.03],[-.39,.38,.02],[-.32,.43,.01]],.035,t);return r.userData.dynamic=!0,i.userData.head=s,i.userData.tail=r,i}function zf(i=0,t="spring"){let e=new Ht,n=J("#a08b67");St(e,.13,.2,1.8,0,.8,0,n,9);let s=t==="autumn"?["#b6a66d","#c3b17c","#b59465"]:t==="winter"?["#a4b5a3","#cbd8c9","#c5d1be"]:t==="summer"?["#7b9c6c","#93ad77","#698e66"]:["#a0b27a","#b0bd8a","#8fa974"];for(let r=0;r<5;r++){let o=r*2.4+i,a=.4+r%2*.12;Xt(e,Math.cos(o)*a,1.85+r%3*.3,Math.sin(o)*a,.7,.78,.67,J(s[r%3]))}return Zn(e)}function kf(i){oi.color.set(i.wood),an.color.set(i.trim),Dn.color.set(i.wood).lerp(new Bt("#eee2c9"),.25)}function Ao(i){let t=new Map(i.floors.map(s=>[s.x+","+s.z,s])),e=new Map,n=(s,r,o,a,l,c)=>{let u=`${r},${o},${a}`,f=s.zone==="outdoor",d=i.autoWindows&&((a==="x"?r:o)%3+3)%3===1;e.set(u,{key:u,x:r,z:o,axis:a,nx:l,nz:c,boundary:!0,outdoor:f,kind:i.edges[u]||(f?"rail":d?"window":"wall")})};for(let s of i.floors)if(!s.void)for(let[r,o,a,l,c]of[[0,-1,"x",0,0],[0,1,"x",0,1],[-1,0,"z",0,0],[1,0,"z",1,0]]){let u=t.get(s.x+r+","+(s.z+o));(!u||u.void||s.zone!=="outdoor"&&u.zone==="outdoor")&&n(s,s.x+l,s.z+c,a,r,o)}for(let[s,r]of Object.entries(i.edges)){if(e.has(s))continue;let[o,a,l]=s.split(","),c=+o,u=+a;(l==="x"&&t.has(c+","+u)&&t.has(c+","+(u-1))||l==="z"&&t.has(c+","+u)&&t.has(c-1+","+u))&&e.set(s,{key:s,x:c,z:u,axis:l,kind:r,boundary:!1,nx:0,nz:0})}return[...e.values()]}function $h(i,t,e,n,s=1,r=.83,o="#ac9570"){let a=new Ht;a.position.set(t,0,e),a.rotation.y=n==="z"?Math.PI/2:0;for(let l of[-s/2+.025,s/2-.025])D(a,.04,r,.04,l,r/2,0,J(o),.008);for(let l=-s/2+.17;l<s/2-.06;l+=.18)D(a,.017,r-.13,.022,l,r/2,0,J(o),.004);D(a,s+.035,.045,.055,0,r,0,J(o),.012),D(a,s,.035,.04,0,.12,0,J(o),.008),i.add(a)}function Zh(i,t,e,n,s=!0){let r=new Ht,o=ue[e.style]||ue.forest,a=(i.height||3.15)-.22;for(let l of Ao(i)){if(l.kind==="open")continue;let c=l.x+(l.axis==="x"?.5:0),u=l.z+(l.axis==="z"?.5:0),f=l.boundary&&(n.x-c)*l.nx+(n.z-u)*l.nz>0;if(l.kind==="rail"){$h(r,c,u,l.axis,1,i.index>0?.83:.44,o.trim);continue}let d=s?l.boundary?f?.14:a:.92:a,h=new Ht;h.position.set(c,0,u),h.rotation.y=l.axis==="z"?Math.PI/2:0;let p=J(i.wallColor||o.wall),_=J(o.trim),m=J(o.wood);if(l.kind==="window"&&d>1){let w=Math.min(a-.32,2.25),S=w-.85;D(h,1,.85,.14,0,.85/2,0,p,.008),D(h,1,a-w,.14,0,(a+w)/2,0,p,.008);for(let x of[-.47,.47])D(h,.06,S+.06,.18,x,(w+.85)/2,0,_,.008);for(let x of[.85,w])D(h,1,.065,.2,0,x,0,_,.01);let A=J(e.time==="night"?"#d8be8c":"#bad7ce",{transparent:!0,opacity:.38,side:Ae,roughness:.2,emissive:e.time==="night"?"#b98e54":"#000000",emissiveIntensity:.23});D(h,.88,S-.06,.012,0,(w+.85)/2,0,A,.001);let T=e.style==="japanese"?4:2;for(let x=1;x<=T;x++)D(h,.022,S,.07,-.47+x*.94/(T+1),(.85+w)/2,.01,_,.002);if(e.style!=="coastal"&&D(h,.96,.022,.07,0,(.85+w)/2,.01,_,.002),D(h,1.05,.05,.31,0,.85-.02,.06,m,.012),["forest","cottage"].includes(e.style))for(let x of[-.39,.39])D(h,.12,S+.08,.075,x,(.85+w)/2,.13,J("#e5d6ac"),.035);if(e.style==="cottage"){D(h,.72,.15,.23,0,.85-.16,-.15,J("#b69c7b"));for(let x=0;x<4;x++)Xt(h,-.27+x*.18,.85-.04,-.23,.09,.07,.07,J(x%2?"#c7bd9b":"#d6b7b1"))}}else if(l.kind==="door"){for(let y of[-.45,.45])D(h,.1,d,.14,y,d/2,0,p),D(h,.035,Math.min(d,2.38),.2,y*.83,Math.min(d,2.38)/2,0,_);d>2.38&&(D(h,1,d-2.38,.14,0,(d+2.38)/2,0,p),D(h,.8,.05,.2,0,2.38,0,_))}else if(D(h,1.004,d,.14,0,d/2,0,p,.008),d>1&&["forest","treehouse","japanese"].includes(e.style)&&D(h,.045,d,.17,-.49,d/2,0,_,.005),d>1&&e.style==="coastal")for(let y=.25;y<d-.1;y+=.25)D(h,.99,.009,.006,0,y,-.075,J("#c5d5c9"),.001);d>1&&(D(h,1.01,.07,.19,0,d,0,m,.008),D(h,1,.09,.045,0,.11,.09,m,.005)),r.add(h)}return r.position.y=t,Zn(r),r}var qh=new Map;function mv(i,t=!1){if(t)return J("#bdd7ce",{transparent:!0,opacity:.48,roughness:.2,side:Ae});if(!qh.has(i)){let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle=i,n.fillRect(0,0,128,128);for(let r=0;r<8;r++){n.strokeStyle="#30432c35",n.beginPath(),n.moveTo(0,r*16),n.lineTo(128,r*16),n.stroke();for(let o=0;o<8;o++)n.strokeStyle="#ffffff18",n.beginPath(),n.moveTo(o*16+r%2*8,r*16),n.lineTo(o*16+r%2*8,r*16+16),n.stroke()}let s=new zi(e);s.colorSpace=Ue,s.wrapS=s.wrapT=Ws,s.repeat.set(3,3),qh.set(i,new rn({map:s,roughness:.97,side:Ae}))}return qh.get(i)}function gv(i){let t=new Set(i.map(n=>n.x+","+n.z)),e=[];for(;t.size;){let[n,s]=[...t][0].split(",").map(Number),r=1,o=1;for(;t.has(n+r+","+s);)r++;t:for(;;){for(let a=0;a<r;a++)if(!t.has(n+a+","+(s+o)))break t;o++}for(let a=n;a<n+r;a++)for(let l=s;l<s+o;l++)t.delete(a+","+l);e.push({x:n,z:s,w:r,d:o})}return e}function Gf(i,t,e,n=null){let s=new Ht,r=new Set(n?.floors.map(u=>u.x+","+u.z)||[]),o=i.floors.filter(u=>u.zone!=="outdoor"&&!r.has(u.x+","+u.z)),a=ue[e.style]||ue.forest,l=e.roof?.type||a.roofType,c=e.roof?.color||a.roof;for(let u of gv(o)){let f=u.x-.18,d=u.x+u.w+.18,h=u.z-.18,p=u.z+u.d+.18,_=t+i.height-.12,m=d-f,g=p-h;if(l==="flat"){D(s,m,.16,g,(f+d)/2,_,(h+p)/2,J(c),.045),$h(s,(f+d)/2,h,"x",m,.45,a.trim);let b=s.children.at(-1);b.position.y=_+.08;continue}let y=Math.min(2.6,Math.max(.5,m*(l==="steep"?.65:l==="hip"?.26:.34))),w=(f+d)/2,S=[],A=[],T=(b,N,P)=>{S.push(...b,...N,...P);for(let F of[b,N,P])A.push((F[0]-f)/m,(F[2]-h)/g)};if(l==="hip"){let b=h+Math.min(g*.25,m*.3),N=p-Math.min(g*.25,m*.3);T([f,_,h],[w,_+y,b],[d,_,h]),T([f,_,p],[d,_,p],[w,_+y,N]),T([f,_,h],[f,_,p],[w,_+y,N]),T([f,_,h],[w,_+y,N],[w,_+y,b]),T([d,_,h],[w,_+y,N],[d,_,p]),T([d,_,h],[w,_+y,b],[w,_+y,N])}else{T([f,_,h],[w,_+y,h],[w,_+y,p]),T([f,_,h],[w,_+y,p],[f,_,p]),T([w,_+y,h],[d,_,h],[d,_,p]),T([w,_+y,h],[d,_,p],[w,_+y,p]);for(let b of[h+.12,p-.12]){let N=new me;N.setAttribute("position",new Jt([f+.12,_,b,w,_+y-.08,b,d-.12,_,b],3)),N.computeVertexNormals(),N.userData.owned=!0,xe(s,N,J(i.wallColor||a.wall,{side:Ae}))}}let x=new me;if(x.setAttribute("position",new Jt(S,3)),x.setAttribute("uv",new Jt(A,2)),x.computeVertexNormals(),x.userData.owned=!0,xe(s,x,mv(c,l==="glass")),D(s,m,.09,.12,w,_,h,J(a.trim)),D(s,m,.09,.12,w,_,p,J(a.trim)),l!=="hip"){let b=St(s,.07,.07,g,w,_+y,(h+p)/2,J(c),10);b.rotation.x=Math.PI/2}e.roof?.chimney&&u.w>=3&&u.d>=2&&(D(s,.45,1.15,.42,d-.9,_+y*.6+.32,h+.8,J("#bca58b"),.02),D(s,.53,.08,.51,d-.9,_+y*.6+.92,h+.8,J("#9f937a"),.025))}return Zn(s),s}function Jh(i,t,e,n,s){let r=new Ht,o=ns(e,n);for(let a of i.floors){if(a.void||o.has(a.x+","+a.z))continue;D(r,.998,.23,.998,a.x+.5,-.14,a.z+.5,J("#c2b79e"),.018);let l=xe(r,new Gn(.998,.998),s(a.material),a.x+.5,-.011,a.z+.5);l.rotation.x=-Math.PI/2,l.castShadow=!1}return Zn(r),r.position.y=t,r}function Kh(i,t,e,n){let s=new Ht,r=ns(e,t);if(!t)return s;let o=new Set(i.floors.map(l=>l.x+","+l.z)),a=e.levels[t-1].items.filter(l=>l.type==="stairs").map(l=>Ri(e,l,t-1).top);for(let l of r){let[c,u]=l.split(",").map(Number);if(o.has(l))for(let[f,d,h,p,_]of[[1,0,"z",c+1,u+.5],[-1,0,"z",c,u+.5],[0,1,"x",c+.5,u+1],[0,-1,"x",c+.5,u]])r.has(c+f+","+(u+d))||!o.has(c+f+","+(u+d))||a.some(m=>Math.hypot(m.x-p,m.z-_)<.85)||$h(s,p,_,h,1,.72,(ue[e.style]||ue.forest).trim)}return s.position.y=n,Zn(s),s}var _v=i=>({w:i.rot%2?It[i.type].d:It[i.type].w,d:i.rot%2?It[i.type].w:It[i.type].d});function Co(i,t,e){let n=[...i.entries()].filter(([s,r])=>r.level===e);return n.length?n.reduce((s,r)=>Math.hypot(s[1].x-t.x,s[1].z-t.z)<Math.hypot(r[1].x-t.x,r[1].z-t.z)?s:r):null}function Vf(i){let t=i.state;if(!t?.levels)return;let e=new Map;if(i.navEdges=t.levels.map(o=>Ao(o).filter(a=>!["open","door","rail"].includes(a.kind))),t.levels.forEach((o,a)=>{let l=ns(t,a);for(let c of o.floors)if(!(c.void||l.has(c.x+","+c.z)))for(let u=0;u<2;u++)for(let f=0;f<2;f++){let d=c.x+.25+u*.5,h=c.z+.25+f*.5,p=!1;for(let _ of o.items){if(!It[_.type].solid||_.supportId||_.garden)continue;let m=_v(_);if(Math.abs(_.x-d)<m.w/2+.1&&Math.abs(_.z-h)<m.d/2+.1){p=!0;break}}p||e.set(a+":"+Math.round(d*2)+","+Math.round(h*2),{x:d,z:h,y:pn(t,a)+.045,level:a})}}),i.nav=e,i.stairLinks=new Map,i.stairConnections=[],t.levels.forEach((o,a)=>{if(!(a>=t.levels.length-1))for(let l of o.items.filter(c=>c.type==="stairs")){let{bottom:c,top:u}=Ri(t,l,a),f=Co(e,c,a),d=Co(e,u,a+1);if(!f||!d||Math.hypot(f[1].x-c.x,f[1].z-c.z)>1.1||Math.hypot(d[1].x-u.x,d[1].z-u.z)>1.1)continue;let h=l.rot*Math.PI/2,p=[];p.push({...c,y:c.y+.045});for(let _=0;_<=12;_++){let m=_/12,g=1.5-m*3;p.push({x:l.x+Math.sin(h)*g,z:l.z+Math.cos(h)*g,y:pn(t,a)+m*o.height+.07,level:m<.55?a:a+1,stairs:!0})}p.push({...u,y:u.y+.045}),i.stairLinks.set(f[0],{key:d[0],path:p}),i.stairLinks.set(d[0],{key:f[0],path:[...p].reverse()}),i.stairConnections.push({itemId:l.id,from:a,to:a+1,bottom:f[1],top:d[1]})}}),i.catPath=[],!e.size)return;let n=i.catLevel===void 0||i.catLevel>=t.levels.length,s=i.catLevel||0;s>=t.levels.length&&(s=t.levels.length-1);let r=Co(e,i.cat.position,s)||[...e.entries()][0];(n||Math.hypot(r[1].x-i.cat.position.x,r[1].z-i.cat.position.z)>1)&&(i.cat.position.set(r[1].x,r[1].y,r[1].z),i.catLevel=r[1].level)}function jh(i,t=null,e=null){if(!i.nav?.size)return!1;let n=i.nav,s=Co(n,i.cat.position,i.catLevel||0);if(!s)return!1;let r;if(t)r=Co(n,t,e??i.state.activeLevel);else{let d=[...new Set([...n.values()].map(_=>_.level))],h=Math.random()<.25?d[Math.floor(Math.random()*d.length)]:i.catLevel,p=[...n.entries()].filter(([_,m])=>m.level===h);r=p[Math.floor(Math.random()*p.length)]}if(!r)return!1;let o=[s[0]],a=new Map([[s[0],null]]),l=0;for(;l<o.length;){let d=o[l++];if(d===r[0])break;let h=n.get(d),p=d.split(":"),[_,m]=p[1].split(",").map(Number),g=[];for(let[w,S]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=h.level+":"+(_+w)+","+(m+S);if(!n.has(A))continue;let T=n.get(A),x=!1;for(let b of i.navEdges[h.level])if(b.axis==="x"&&h.z!==T.z&&(h.z-b.z)*(T.z-b.z)<0&&h.x>=b.x&&h.x<=b.x+1||b.axis==="z"&&h.x!==T.x&&(h.x-b.x)*(T.x-b.x)<0&&h.z>=b.z&&h.z<=b.z+1){x=!0;break}x||g.push({key:A})}let y=i.stairLinks.get(d);y&&g.push(y);for(let w of g)a.has(w.key)||(a.set(w.key,{from:d,path:w.path}),o.push(w.key))}if(!a.has(r[0]))return!1;let c=[],u=r[0];for(;u!==s[0];){let d=a.get(u);c.push({node:n.get(u),path:d.path}),u=d.from}let f=[];for(let d of c.reverse())d.path&&f.push(...d.path),f.push(d.node);return i.catPath=f,!0}function Hf(i,t){i.catEmotion=Math.max(0,i.catEmotion-t),i.catTimer-=t;let e=i.catPath;if(e.length){let n=e[0],s=i.cat.position,r=n.x-s.x,o=n.z-s.z,a=(n.y??s.y)-s.y,l=Math.hypot(r,o,a);if(l<.045)i.catLevel=n.level??i.catLevel,e.shift();else{let c=Math.min(l,t*(n.stairs?.68:.65));s.x+=r/l*c,s.z+=o/l*c,s.y+=a/l*c,i.cat.rotation.y=-Math.atan2(o,r)}i.catEmotion||(i.catMode=n.stairs?"\u6B63\u5728\u8F7B\u8F7B\u722C\u697C\u68AF":"\u6B63\u5728\u5DE1\u89C6 "+(i.state.levels[i.catLevel]?.name||"\u81EA\u5DF1\u7684\u5BB6"))}else i.cat.position.y=pn(i.state,i.catLevel||0)+.045,i.catTimer<=0&&(jh(i),i.catTimer=7+Math.random()*9),i.catEmotion||(i.catMode=i.state.time==="night"?"\u5728\u6696\u5149\u91CC\u6253\u76F9":"\u5728 "+(i.state.levels[i.catLevel||0]?.name||"\u5BB6\u91CC")+" \u4EAB\u53D7\u6162\u65F6\u5149"),i.cat.userData.head.rotation.y=Math.sin(i.time*.7)*.1;i.cat.userData.tail.rotation.x=Math.sin(i.time*2)*.12,i.cat.visible=i.state.viewMode!=="edit"||i.catLevel===i.state.activeLevel}var Wf={type:"change"},tu={type:"start"},Yf={type:"end"},Kl=new xi,Xf=new Ke,xv=Math.cos(70*Vl.DEG2RAD),ze=new C,dn=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,jl=class extends uo{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hn.ROTATE,MIDDLE:Hn.DOLLY,RIGHT:Hn.PAN},this.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new _n,this._lastTargetPosition=new C,this._quat=new _n().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lr,this._sphericalDelta=new lr,this._scale=1,this._panOffset=new C,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new C,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yv.bind(this),this._onPointerDown=vv.bind(this),this._onPointerUp=Mv.bind(this),this._onContextMenu=Cv.bind(this),this._onMouseWheel=wv.bind(this),this._onKeyDown=Tv.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Av.bind(this),this._onMouseDown=bv.bind(this),this._onMouseMove=Sv.bind(this),this._interceptControlDown=Rv.bind(this),this._interceptControlUp=Iv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wf),this.update(),this.state=re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ze.copy(e).sub(this.target),ze.applyQuaternion(this._quat),this._spherical.setFromVector3(ze),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ze.setFromSpherical(this._spherical),ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<xv?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(Wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ze.setFromMatrixColumn(e,0),ze.multiplyScalar(-t),this._panOffset.add(ze)}_panUp(t,e){this.screenSpacePanning===!0?ze.setFromMatrixColumn(e,1):(ze.setFromMatrixColumn(e,0),ze.crossVectors(this.object.up,ze)),ze.multiplyScalar(t),this._panOffset.add(ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ze.copy(s).sub(this.target);let r=ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Mv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yf),this.state=re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=re.DOLLY;break;case Hn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}break;case Hn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(tu)}function Sv(i){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wv(i){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(i.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yf))}function Tv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ev(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wn.ROTATE:if(this.enableRotate===!1){this.state=re.NONE;break}this._handleTouchStartRotate(i),this.state=re.TOUCH_ROTATE;break;case Wn.PAN:if(this.enablePan===!1){this.state=re.NONE;break}this._handleTouchStartPan(i),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case Wn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=re.TOUCH_DOLLY_PAN;break;case Wn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(tu)}function Av(i){switch(this._trackPointer(i),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=re.NONE}}function Cv(i){this.enabled!==!1&&i.preventDefault()}function Rv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pv=Math.PI*2,Lv=(i,t,e)=>Math.max(t,Math.min(e,i));function Jn(i){let t=It[i.type],e=i.rot%2===1;return{w:e?t.d:t.w,d:e?t.w:t.d}}function Ro(i){return Ao(i.levels?i.levels[i.activeLevel]:i)}var eu=new Map,nu=new Map,LS=new Gn(.998,.998);function iu(i){if(eu.has(i))return eu.get(i);let t=ts.find(r=>r.id===i)||ts[0],e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");if(n.fillStyle=t.a,n.fillRect(0,0,128,128),i==="grass")for(let r=0;r<200;r++){let o=r*47%128,a=r*31%128;n.strokeStyle=r%2?"#e7ebc32c":"#516f4620",n.beginPath(),n.moveTo(o,a),n.lineTo(o+2,a-3),n.stroke()}else if(i==="tatami"){n.fillStyle=t.b,n.fillRect(0,0,7,128),n.fillRect(121,0,7,128);for(let r=0;r<128;r+=3)n.strokeStyle=r%2?"#eeeac039":"#7f926a35",n.beginPath(),n.moveTo(8,r),n.lineTo(120,r),n.stroke()}else if(["tile","rose","stone"].includes(i)){for(let r=0;r<2;r++)for(let o=0;o<2;o++)n.fillStyle=(o+r)%2?t.b:t.a,n.fillRect(o*64+1,r*64+1,62,62),n.strokeStyle="#ffffff40",n.strokeRect(o*64+3,r*64+3,58,58);if(i==="stone")for(let r=0;r<90;r++)n.fillStyle=r%2?"#ffffff19":"#63705d13",n.fillRect(r*37%128,r*29%128,2,2)}else for(let r=0;r<4;r++){n.fillStyle=r%2?t.b:t.a,n.fillRect(r*32,0,32,128),n.fillStyle="#67472b22",n.fillRect(r*32,0,1,128);for(let o=0;o<6;o++){n.strokeStyle=o%2?"#fff4d218":"#5b432318",n.lineWidth=.5,n.beginPath();let a=r*32+3+o*4;n.moveTo(a,0),n.bezierCurveTo(a+3,34,a-3,83,a+1,128),n.stroke()}n.fillStyle="#67472b20",n.fillRect(r*32,r%2?43:85,32,1)}let s=new zi(e);return s.colorSpace=Ue,s.anisotropy=4,eu.set(i,s),s}function qi(i){i.traverse(t=>{t.geometry&&(t.geometry.userData.owned||t.isLineSegments)&&t.geometry.dispose()});for(let t of[...i.children])i.remove(t)}var Ql=class{constructor(t,e){this.canvas=t,this.onChange=e,this.world=new Ks,this.world.background=new Bt("#e1e8d7"),this.world.fog=new Wr("#dce6d3",32,75),this.renderer=new wo({canvas:t,antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.25:1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.shadowMap.type=tl,this.renderer.outputColorSpace=Ue,this.renderer.toneMapping=ur,this.renderer.toneMappingExposure=1.15,this.thumbRenderer=new wo({antialias:!0,preserveDrawingBuffer:!0}),this.thumbRenderer.setSize(240,180),this.thumbRenderer.outputColorSpace=Ue,this.thumbRenderer.toneMapping=ur,this.thumbRenderer.toneMappingExposure=1.15,this.camera=new Hi(-8,8,6,-6,.1,130),this.camera.position.set(16,13,18),this.controls=new jl(this.camera,t),this.controls.target.set(4,.5,3.5),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.32,this.controls.minZoom=.4,this.controls.maxZoom=2.3,this.controls.mouseButtons={LEFT:null,MIDDLE:Hn.PAN,RIGHT:Hn.ROTATE},this.controls.touches={ONE:Wn.ROTATE,TWO:Wn.DOLLY_PAN},this.controls.enablePan=!0,this.hemi=new rr("#fff6dd","#9caa82",2.15),this.world.add(this.hemi),this.sun=new or("#ffe4b4",3.1),this.sun.position.set(-4,12,-6),this.sun.target.position.set(3,0,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-11,this.sun.shadow.camera.right=11,this.sun.shadow.camera.top=11,this.sun.shadow.camera.bottom=-11,this.sun.shadow.camera.near=.5,this.sun.shadow.camera.far=45,this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=4,this.world.add(this.sun,this.sun.target),this.lights=[];for(let n=0;n<4;n++){let s=new lo("#ffd798",0,5,2);this.world.add(s),this.lights.push(s)}this.garden=new Ht,this.floors=new Ht,this.walls=new Ht,this.furniture=new Ht,this.overlays=new Ht,this.fx=new Ht,this.world.add(this.garden,this.floors,this.walls,this.furniture,this.overlays,this.fx),this.otherLevels=new Ht,this.roofs=new Ht,this.world.add(this.otherLevels,this.roofs),this.itemGroups=new Map,this.cutaway=!0,this.gridOn=!1,this.lastQuadrant="",this.time=0,this.popAnimations=[],this.effects=[],this.cat=Bf(),this.cat.position.set(2.6,.04,6.2),this.catRoot=new Ht,this.catRoot.add(this.cat),this.world.add(this.catRoot),this.catPath=[],this.catTimer=3,this.catEmotion=0,this.catMode="\u6B63\u5728\u6652\u592A\u9633",this.raycaster=new co,this.pointer=new _t,this.groundPlane=new Ke(new C(0,1,0),0),this.photo=!1,this.selection=new Ht,this.overlays.add(this.selection),this.brush=new Ht,this.overlays.add(this.brush),this.grid=new ho(24,24,"#b4c69a","#bdcaa7"),this.grid.position.set(4,.016,3.5),this.grid.material.transparent=!0,this.grid.material.opacity=.34,this.grid.visible=!1,this.world.add(this.grid),this.createWeather(),this.resize(),new ResizeObserver(()=>this.resize()).observe(t.parentElement),this.controls.addEventListener("change",()=>{if(this.state){let n=this.camera.position.x-this.controls.target.x,s=this.camera.position.z-this.controls.target.z,r=(n>0?"1":"0")+(s>0?"1":"0");r!==this.lastQuadrant&&(this.lastQuadrant=r,this.state.viewMode==="exploded"?this.buildArchitecture():this.buildWalls())}})}resize(){let t=this.canvas.parentElement.getBoundingClientRect();this.width=Math.max(1,t.width),this.height=Math.max(1,t.height),this.renderer.setSize(this.width,this.height,!1);let e=this.width/this.height,n=Math.max(this.viewSpan||11.6,12/e);this.camera.left=-n*e/2,this.camera.right=n*e/2,this.camera.top=n/2,this.camera.bottom=-n/2,this.camera.updateProjectionMatrix()}editY(){return this.state?pn(this.state):0}groundY(){return-.33}resetView(){let t=this.center(),e=this.state.viewMode||"edit",n=this.editY(),s=Ru(this.state)+(e==="exploded"?this.state.levels.length*1.65:0);this.viewSpan=e==="edit"?Math.max(11.6,this.state.floors.length>150?16:11.6):Math.max(16,s*1.1+7.5),this.controls.target.set(t.x,e==="edit"?n+.6:s*.45+.2,t.z),this.camera.position.copy(this.controls.target).add(new C(12,12.5,14)),this.camera.zoom=1,this.resize(),this.controls.update()}center(){if(!this.state?.floors.length)return{x:4,z:3.5};let t=this.state.floors;return{x:(Math.min(...t.map(e=>e.x))+Math.max(...t.map(e=>e.x))+1)/2,z:(Math.min(...t.map(e=>e.z))+Math.max(...t.map(e=>e.z))+1)/2}}load(t,e=!1){this.state=t,kf(ue[t.style]||ue.forest),this.setSelection(null),this.clearGhost(),this.buildFloor(),this.buildWalls(),this.buildFurniture(),this.buildArchitecture(),this.applyEnvironment(),this.renderer.shadowMap.needsUpdate=!0,e&&this.resetView()}getFloorMaterial(t){return nu.has(t)||nu.set(t,new rn({map:iu(t),roughness:.94})),nu.get(t)}buildFloor(){if(qi(this.floors),!this.state)return;let t=this.state;this.floorCells=new Set(t.floors.filter(e=>!e.void).map(e=>e.x+","+e.z)),this.floors.add(Jh(t.levels[t.activeLevel],this.editY(),t,t.activeLevel,e=>this.getFloorMaterial(e))),this.grid.position.y=this.editY()+.016,this.floors.visible=t.viewMode==="edit"}buildWalls(){if(!this.state)return;qi(this.walls);let t=this.state;this.edges=Ro(t),this.walls.add(Zh(t.levels[t.activeLevel],this.editY(),t,this.camera.position,this.cutaway)),this.walls.add(Kh(t.levels[t.activeLevel],t.activeLevel,t,this.editY())),this.walls.visible=t.viewMode==="edit",this.renderer.shadowMap.needsUpdate=!0}buildArchitecture(){if(qi(this.otherLevels),qi(this.roofs),!this.state)return;let t=this.state,e=t.viewMode||"edit";for(let n=0;n<t.levels.length;n++){if(e==="edit"&&n>=t.activeLevel)continue;let s=t.levels[n],r=e==="exploded"?n*1.65:0,o=pn(t,n)+r,a=new Ht;a.add(Jh(s,o,t,n,l=>this.getFloorMaterial(l))),a.add(Zh(s,o,t,this.camera.position,e==="exploded")),a.add(Kh(s,n,t,o));for(let l of s.items){let c=ms(l.type,l.color);c.position.set(l.x,this.itemY(l,n)+r,l.z),c.rotation.y=l.rot*Math.PI/2,l.type==="stairs"&&(c.scale.y=s.height/3.15),c.userData.glowing&&(c.userData.glowing.emissiveIntensity=l.active?.45:0),c.userData.flame&&(c.userData.flame.visible=!!l.active),a.add(c)}Zn(a),this.otherLevels.add(a)}if(e==="exterior"&&t.roof.enabled!==!1)for(let n=0;n<t.levels.length;n++)this.roofs.add(Gf(t.levels[n],pn(t,n),t,t.levels[n+1]));if(t.style==="treehouse"){let n=new Ht;for(let s of[.2,7.8])for(let r of[.2,6.8])St(n,.15,.22,1.5,s,.32,r,J("#8d7957"),10);Zn(n),this.otherLevels.add(n)}this.overlays.visible=e==="edit"&&!this.photo,this.grid.visible=this.gridOn&&e==="edit"&&!this.photo}buildFurniture(){if(qi(this.furniture),this.itemGroups.clear(),!!this.state){for(let t of this.state.items){let e=ms(t.type,t.color);e.userData.itemId=t.id;let n=this.itemY(t);e.position.set(t.x,n,t.z),e.rotation.y=t.rot*Math.PI/2,t.type==="stairs"&&(e.scale.y=this.state.levels[this.state.activeLevel].height/3.15),e.userData.baseScale=e.scale.clone(),e.userData.baseY=n,e.userData.item=t,this.furniture.add(e),this.itemGroups.set(t.id,e),(e.userData.steam||e.userData.bubbles)&&this.addSteam(e),e.userData.water&&this.addWater(e,t.type),this.updateInteraction(t,e)}this.furniture.visible=this.state.viewMode==="edit",this.buildNavigation(),this.updateLights()}}itemY(t,e=this.state.activeLevel){let n=pn(this.state,e);if(t.garden)return this.groundY()+.012;if(It[t.type].mount==="wall")return n+1.8;if(t.supportId){let s=this.state.levels[e].items.find(r=>r.id===t.supportId);if(s)return(s.garden?this.groundY():n)+(It[s.type].surface||It[s.type].h)+.02}return n+.012}updateItem(t){let e=this.itemGroups.get(t.id);e&&(e.position.set(t.x,this.itemY(t),t.z),e.rotation.y=t.rot*Math.PI/2,e.userData.baseY=e.position.y,e.userData.item=t)}updateInteraction(t,e=this.itemGroups.get(t.id)){if(e){e.userData.glowing&&(e.userData.glowing.emissiveIntensity=t.active?.45:0),e.userData.flame&&(e.userData.flame.visible=!!t.active),e.userData.screen&&(e.userData.screen.emissiveIntensity=t.active?.8:.03);for(let n of e.userData.dynamicParts)n.base===void 0&&(n.base={x:n.node.position.x,z:n.node.position.z,ry:n.node.rotation.y}),n.target=t.active?1:0;this.updateLights()}}updateLights(){if(!this.state)return;let t=this.state.viewMode==="edit"?this.state.items.map(n=>({...n,level:this.state.activeLevel})):this.state.levels.flatMap((n,s)=>n.items.map(r=>({...r,level:s}))),e=t.filter(n=>["lamp","floorlamp","candle","gardenlamp","walllamp","fireplace","firepit"].includes(n.type)&&n.active);for(let n=0;n<4;n++){let s=e[n],r=this.lights[n];r.intensity=s?this.state.time==="night"?7:1.5:0,s&&r.position.set(s.x,this.itemY(s,s.level)+It[s.type].h-.1+(this.state.viewMode==="exploded"?s.level*1.65:0),s.z)}}createGarden(){qi(this.garden);let t=this.state?.season||"spring",e=t==="autumn"?"#bbc099":t==="winter"?"#dce5d7":t==="summer"?"#a9be95":"#b4c6a2";D(this.garden,23,.4,20,4,-.56,3.5,J(e),.8);let n=xe(this.garden,new Gn(120,120),J("#d6e0cb"),4,-.79,3.5);n.rotation.x=-Math.PI/2,n.castShadow=!1;let s=[[-2.6,-1.3,1.2],[1,-3,1.05],[5,-3.9,1.3],[10.7,-1.5,1.4],[11.5,3,1.05],[11.6,8,1.3],[8.6,10.8,1.1],[-3,8.2,1.3],[-3.6,3,1.15]];for(let o=0;o<s.length;o++){let[a,l,c]=s[o];if(this.state.style==="coastal"&&a>9)continue;let u=zf(o,t);u.position.set(a,-.36,l),u.scale.setScalar(c),u.rotation.y=o*.7,this.garden.add(u)}let r=t==="autumn"?["#caba7e","#d7bb94","#d5d29d"]:t==="winter"?["#e3e5d9","#cad9ce","#d2d8cc"]:["#e5e4ba","#e5cebf","#c7d7b1"];for(let o=0;o<85;o++){let a=o*2.39996,l=5.7+o%9*.47,c=4+Math.cos(a)*l,u=3.5+Math.sin(a)*l*.83;if(c>-.5&&c<8.5&&u>-.5&&u<7.5)continue;let f=.13+o%4*.04;St(this.garden,.008,.012,f,c,f/2-.34,u,J("#91a178"),6);for(let d=0;d<4;d++){let h=d*Pv/4;Xt(this.garden,c+Math.cos(h)*.045,f-.34,u+Math.sin(h)*.045,.04,.023,.04,J(r[o%3]))}Xt(this.garden,c,f-.32,u,.02,.02,.02,J("#d9c482"))}for(let o=0;o<24;o++){let a=o*2.399,l=6.5+o%6*.45,c=4+Math.cos(a)*l,u=3.5+Math.sin(a)*l*.8,f=Xt(this.garden,c,-.32,u,.18+o%3*.07,.11,.14+o%4*.03,J(o%2?"#bcc5ad":"#c7cbb6"));f.rotation.y=a}for(let o=0;o<5;o++){let a=D(this.garden,.75,.06,.43,4+o%2*.2,-.29,8+o*.62,J("#c4c8ae"),.15);a.rotation.y=(o%2?1:-1)*.1}if(this.state.style==="coastal"){let o=xe(this.garden,new Qr(5.5,64),J("#a3c4bd",{roughness:.35}),12,-.32,4);o.rotation.x=-Math.PI/2;for(let a=0;a<5;a++){let l=xe(this.garden,new ir(1+a*.7,1.01+a*.7,64),J("#d6e3d4"),12,-.313,4);l.rotation.x=-Math.PI/2}}if(this.state.style==="treehouse"){St(this.garden,.5,.75,9,-1.7,4,2.1,J("#9a815e"),12);for(let o=0;o<5;o++)Xt(this.garden,-1.7+Math.sin(o*2.4)*1.3,8.5+o%2*.5,2.1+Math.cos(o*2.4)*1.2,2,1.7,1.8,J("#9bad7c"))}Zn(this.garden)}createWeather(){let t=new Float32Array(1560);this.rainGeo=new me,this.rainGeo.setAttribute("position",new je(t,3)),this.rainSeeds=Array.from({length:260},(n,s)=>({x:-7+s*1.371%22,z:-6+s*2.713%20,y:s*.317%8})),this.rain=new cs(this.rainGeo,new Bi({color:"#b8d1c9",transparent:!0,opacity:.45})),this.world.add(this.rain);let e=new Float32Array(150);for(let n=0;n<50;n++)e[n*3]=-6+n*1.87%23,e[n*3+1]=.6+n*.31%5,e[n*3+2]=-5+n*2.31%20;this.fireflies=new Zr(new me().setAttribute("position",new je(e,3)),new tr({size:.035,color:"#f8e9b1",transparent:!0,opacity:.8,sizeAttenuation:!0})),this.world.add(this.fireflies)}applyEnvironment(){if(!this.state)return;this.gardenSeason!==this.state.season+this.state.style&&(this.gardenSeason=this.state.season+this.state.style,this.createGarden());let t=this.state.time==="night",e=this.state.time==="evening",n=this.state.weather==="rain",s=this.state.weather==="cloudy";this.targetBg=new Bt(t?"#596b70":e?"#dfcdb6":n?"#b4c5be":s?"#c6d3c6":this.state.season==="autumn"?"#e4dfc8":this.state.season==="winter"?"#e1e7e0":"#dfe8d4"),this.targetSun=t?.15:e?2.1:n?1.15:s?1.8:3.1,this.sun.color.set(t?"#a4bed3":e?"#f7c194":"#fff0cf"),this.targetHemi=t?.75:n?1.7:2.2,this.rain.visible=n,this.fireflies.visible=t||e,this.updateLights()}addSteam(t){let e=document.createElement("canvas");e.width=e.height=32;let n=e.getContext("2d"),s=n.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"rgba(255,255,239,.7)"),s.addColorStop(1,"rgba(255,255,239,0)"),n.fillStyle=s,n.fillRect(0,0,32,32);let r=new zi(e);t.userData.steamSprites=[];for(let o=0;o<4;o++){let a=new $r(new Qs({map:r,transparent:!0,opacity:.25,depthWrite:!1}));a.scale.set(.09,.14,1),t.add(a),t.userData.steamSprites.push(a)}}screenRay(t,e){let n=this.canvas.getBoundingClientRect();return this.pointer.set((t-n.left)/n.width*2-1,-(e-n.top)/n.height*2+1),this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster}floorPoint(t,e,n=null){n===null&&(n=this.editY());let s=this.screenRay(t,e),r=new C;return s.ray.intersectPlane(new Ke(new C(0,1,0),-n),r)?r:null}pick(t,e){let n=this.screenRay(t,e).intersectObjects(this.furniture.children,!0);for(let s of n){let r=s.object;for(;r&&!r.userData.itemId;)r=r.parent;if(r)return{id:r.userData.itemId,point:s.point,object:r}}return null}pickCat(t,e){return this.screenRay(t,e).intersectObject(this.cat,!0).length>0}project(t,e,n){let s=new C(t,e,n).project(this.camera),r=this.canvas.getBoundingClientRect();return{x:r.left+(s.x+1)*r.width/2,y:r.top+(-s.y+1)*r.height/2}}setGrid(t){this.gridOn=t,this.grid.visible=t&&!this.photo&&this.state.viewMode==="edit"}setSelection(t,e=!0){if(qi(this.selection),!t||this.photo)return;let{w:n,d:s}=Jn(t),r=this.itemY(t)+.035,o=e?"#7eaa72":"#cd8f76",a=new to(new In(n+.075,.055,s+.075)),l=new cs(a,new Bi({color:o,transparent:!0,opacity:.9}));l.position.set(t.x,r,t.z),this.selection.add(l);for(let c of[-n/2-.025,n/2+.025])for(let u of[-s/2-.025,s/2+.025])Xt(this.selection,t.x+c,r+.012,t.z+u,.035,.015,.035,J(e?"#f4f3df":"#e7b09a"))}clearGhost(){this.ghost&&(this.overlays.remove(this.ghost),this.ghost=null),this.ghostType=null}setGhost(t,e=!0){(this.ghostType!==t.type||this.ghostColor!==t.color)&&(this.clearGhost(),this.ghost=ms(t.type,t.color),this.ghost.traverse(n=>{n.isMesh&&(n.material=n.material.clone(),n.material.transparent=!0,n.material.opacity=.52,n.material.depthWrite=!1,n.castShadow=!1)}),this.ghostType=t.type,this.ghostColor=t.color,this.overlays.add(this.ghost)),this.ghost.position.set(t.x,this.itemY(t)+.025,t.z),this.ghost.rotation.y=t.rot*Math.PI/2,this.ghost.traverse(n=>{n.isMesh&&(n.material.opacity=e?.55:.27)}),this.setSelection(t,e)}setBrush(t,e,n,s=!0,r="x"){if(qi(this.brush),n==="none")return;let o=new ls({color:s?"#8fb37a":"#d9957b",transparent:!0,opacity:.38,depthWrite:!1});if(["wall","door","window","wall-remove"].includes(n))D(this.brush,r==="x"?1:.13,.7,r==="z"?1:.13,t+(r==="x"?.5:0),this.editY()+.35,e+(r==="z"?.5:0),o,.01);else{let a=xe(this.brush,new Gn(.98,.98),o,t+.5,this.editY()+.025,e+.5);a.rotation.x=-Math.PI/2}}pop(t){let e=this.itemGroups.get(t);e&&this.popAnimations.push({g:e,t:0})}sparkle(t,e,n,s=!1){for(let r=0;r<12;r++){let o=Xt(this.fx,t,e,n,.025,.025,.025,J(s?"#d5ac9c":["#c4cf9b","#e7d3a1","#aac2a7"][r%3]));this.effects.push({m:o,vx:Math.cos(r*2.4)*.6,vy:.5+r%4*.18,vz:Math.sin(r*2.4)*.6,life:1.1,max:1.1,baseScale:o.scale.clone()})}}buildNavigation(){Vf(this)}catRoute(t=null,e=null){return jh(this,t,e)}tickCat(t){this.catRoot.position.y=this.state.viewMode==="exploded"?(this.catLevel||0)*1.65:0,this.state.viewMode!=="exploded"&&Hf(this,t)}pet(t=!1){this.catEmotion=5,this.catTimer=5;let e=this.state;if(t){let n=null,s=0;for(let r=0;r<e.levels.length;r++){let o=e.levels[r].items.find(a=>a.type==="catfood");if(o){n=o,s=r;break}}n&&this.catRoute(n,s),this.catMode="\u6B63\u5728\u5BFB\u627E\u81EA\u5DF1\u7684\u996D\u7897"}else this.catLevel!==e.activeLevel?(this.catRoute(this.center(),e.activeLevel),this.catMode="\u6B63\u5728\u6CBF\u7740\u697C\u68AF\u5411\u4F60\u8D70\u6765"):(this.catPath=[],this.catMode="\u547C\u565C\u547C\u565C\uFF0C\u597D\u559C\u6B22\u4F60");this.sparkle(this.cat.position.x,this.cat.position.y+.55,this.cat.position.z,!0)}addWater(t,e){t.userData.waterParts=[];let n=e==="pond"?.12:e==="shower"?.09:.18;for(let s=0;s<3;s++){let r=xe(t,new ir(.08,.095,32),new ls({color:"#d2e7dc",transparent:!0,opacity:.35,side:Ae}),0,n+s*.001,0);r.rotation.x=-Math.PI/2,r.userData.dynamic=!0,t.userData.waterParts.push(r)}}update(t){if(this.time+=t,this.shadowClock=(this.shadowClock||0)+t,this.shadowClock>.14&&(this.shadowClock=0,this.renderer.shadowMap.needsUpdate=!0),this.controls.update(),!!this.state){this.world.background.lerp(this.targetBg,Math.min(1,t*1.8)),this.world.fog.color.copy(this.world.background),this.sun.intensity+=(this.targetSun-this.sun.intensity)*Math.min(1,t*2),this.hemi.intensity+=(this.targetHemi-this.hemi.intensity)*Math.min(1,t*2);for(let[e,n]of this.itemGroups){let s=this.state.items.find(r=>r.id===e);if(s){n.userData.plant&&(n.rotation.z=Math.sin(this.time*.9+s.x)*.009);for(let r of n.userData.dynamicParts){let o=r.target||0;r.kind==="drawer"?r.node.position.z+=(r.base.z+o*.23-r.node.position.z)*Math.min(1,t*8):r.node.rotation.y+=(-o*.85-r.node.rotation.y)*Math.min(1,t*7)}if(n.userData.flame&&(n.userData.flame.scale.y=1+Math.sin(this.time*9)*.15,n.userData.flame.rotation.z=Math.sin(this.time*7)*.08),n.userData.steamSprites){for(let r of n.userData.steamSprites)r.visible=!n.userData.bubbles||!!s.active;for(let r=0;r<4;r++){let o=(this.time*.35+r*.25)%1,a=n.userData.steamSprites[r],l=It[s.type].h;a.position.set(Math.sin(this.time*1.2+r)*.035,l+o*.38,0),a.material.opacity=(1-o)*.22,a.scale.setScalar(.05+o*.14)}}n.userData.swing&&(n.userData.swing.rotation.z+=((s.active?Math.sin(this.time*1.8)*.1:0)-n.userData.swing.rotation.z)*Math.min(1,t*4)),n.userData.record&&s.active&&(n.userData.record.rotation.y+=t*.8),n.userData.drumSpin&&s.active&&(n.userData.drumSpin.rotation.z+=t*3),n.userData.waterParts&&n.userData.waterParts.forEach((r,o)=>{r.visible=!!s.active;let a=(this.time*.45+o/3)%1;r.scale.setScalar(.3+a*3),r.material.opacity=(1-a)*.4}),n.userData.clockHand&&(n.userData.clockHand.rotation.z=-this.time*.025)}}for(let e of this.popAnimations){e.t+=t;let n=Lv(e.t/.42,0,1);e.g.scale.copy(e.g.userData.baseScale||new C(1,1,1)).multiplyScalar(1+Math.sin(n*Math.PI)*.08*(1-n))}this.popAnimations=this.popAnimations.filter(e=>e.t<.42);for(let e of this.effects)e.life-=t,e.m.position.x+=e.vx*t,e.m.position.y+=e.vy*t,e.m.position.z+=e.vz*t,e.vy-=t*.8,e.m.scale.copy(e.baseScale).multiplyScalar(Math.max(0,e.life/e.max)),e.life<=0&&e.m.removeFromParent();if(this.effects=this.effects.filter(e=>e.life>0),this.tickCat(t),this.rain.visible){let e=this.rainGeo.attributes.position.array,n=this.camera.getWorldDirection(new C);for(let s=0;s<this.rainSeeds.length;s++){let r=this.rainSeeds[s],o=(r.y-this.time*4)%14+14,a=this.state.levels.some((l,c)=>{let u=pn(this.state,c);return l.floors.some(f=>f.zone!=="outdoor"&&(Math.floor(r.x)===f.x&&Math.floor(r.z)===f.z||Math.floor(r.x-(o-u)*n.x/n.y)===f.x&&Math.floor(r.z-(o-u)*n.z/n.y)===f.z))});e[s*6]=r.x,e[s*6+1]=a?-10:o,e[s*6+2]=r.z,e[s*6+3]=r.x-.035,e[s*6+4]=a?-10:o+.22,e[s*6+5]=r.z-.02}this.rainGeo.attributes.position.needsUpdate=!0}this.fireflies.rotation.y=Math.sin(this.time*.03)*.02,this.fireflies.material.opacity=.55+Math.sin(this.time*1.1)*.22,this.renderer.render(this.world,this.camera)}}thumbnail(t,e){let n=new Ks;n.background=new Bt("#f1f3e7");let s=new rr("#fff9e4","#b5c1a1",2.5);n.add(s);let r=new or("#fff1dc",3);r.position.set(-3,5,5),n.add(r);let o=ms(t,e);n.add(o);let a=It[t],l=a.h,c=new Hi(-1,1,1,-1,.1,30),u=Math.max(a.w,a.d,l,1)*.76;return c.left=-u*1.15,c.right=u*1.15,c.top=u*.85,c.bottom=-u*.85,c.position.set(4,3.6,5),c.lookAt(0,l*.43,0),c.updateProjectionMatrix(),this.thumbRenderer.render(n,c),this.thumbRenderer.domElement.toDataURL("image/png")}};var tc=class{constructor(){this.settings={muted:!1,ambience:.25,effects:.5},this.weather="sunny",this.time="afternoon",this.nextBird=0}async start(){try{if(!this.ctx){let t=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.connect(t.destination),this.effects=t.createGain(),this.effects.connect(this.master),this.ambient=t.createGain(),this.ambient.connect(this.master);let e=t.createBuffer(1,t.sampleRate*3,t.sampleRate),n=e.getChannelData(0),s=0;for(let o=0;o<n.length;o++)s=(s+Math.random()*.04-.02)*.98,n[o]=s*2.2;let r=t.createBufferSource();r.buffer=e,r.loop=!0,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=800,r.connect(this.filter),this.filter.connect(this.ambient),r.start(),this.update(this.settings),this.timer=setInterval(()=>this.nature(),1e3)}this.ctx.state==="suspended"&&await this.ctx.resume()}catch(t){console.info("Audio unavailable:",t.message)}}update(t,e=this.weather,n=this.time){this.settings=t,this.weather=e,this.time=n,this.ctx&&(this.master.gain.setTargetAtTime(t.muted?0:.55,this.ctx.currentTime,.1),this.effects.gain.value=t.effects,this.ambient.gain.setTargetAtTime(t.ambience*(e==="rain"?.9:.23),this.ctx.currentTime,.5),this.filter.frequency.setTargetAtTime(e==="rain"?3400:650,this.ctx.currentTime,.5))}tone(t,e=.15,n=.1,s=null,r="sine"){if(!this.ctx||this.ctx.state!=="running"||this.settings.muted)return;let o=this.ctx.createOscillator(),a=this.ctx.createGain(),l=this.ctx.currentTime;o.type=r,o.frequency.setValueAtTime(t,l),s&&o.frequency.exponentialRampToValueAtTime(s,l+e),a.gain.setValueAtTime(1e-4,l),a.gain.exponentialRampToValueAtTime(n,l+.009),a.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(a),a.connect(this.effects),o.start(),o.stop(l+e+.02)}nature(){if(!this.ctx||this.settings.muted||Math.random()>.28||this.weather==="rain")return;let t=this.settings.ambience*.08;this.time==="night"?(this.tone(3100,.07,t,3600),setTimeout(()=>this.tone(3200,.06,t,3500),130)):(this.tone(1700,.17,t,2600),setTimeout(()=>this.tone(2350,.13,t,1800),200))}play(t){t==="place"?(this.tone(390,.1,.12,220,"triangle"),setTimeout(()=>this.tone(660,.16,.06,880),60)):t==="select"?this.tone(580,.07,.05,720):t==="rotate"?this.tone(450,.12,.06,650,"triangle"):t==="error"?this.tone(210,.15,.08,160,"triangle"):t==="undo"?this.tone(520,.13,.06,340):t==="pet"?(this.tone(520,.3,.06,700),setTimeout(()=>this.tone(650,.3,.04,440),170)):t==="reward"?[523,659,784,1046].forEach((e,n)=>setTimeout(()=>this.tone(e,.45,.08),n*90)):t==="piano"?[261.63,329.63,392,523.25,440,392,329.63,293.66].forEach((e,n)=>setTimeout(()=>this.tone(e,.8,.12,null,"triangle"),n*220)):t==="camera"?(this.tone(1200,.04,.07,600),setTimeout(()=>this.tone(800,.05,.05,400),70)):this.tone(700,.08,.04,900)}};var Dv=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function qf(i=window.DollCottage.pet||{}){window.DollCottage.pet=i;let t=tt?.cat;if(!t)return;t.visible=i.enabled!==!1,t.userData.accountName=String(i.name||"\u5976\u7CD6");let e={honey:["#d5af7d","#f1dec0"],cream:["#eee3cf","#fff4e3"],gray:["#9fa9aa","#e5e6df"]},n=e[i.coat]||e.honey;t.traverse(s=>{if(s.isMesh){if(s.userData.accountFurRole===void 0){let r=s.material?.color?.getHexString();s.userData.accountFurRole=r==="d5af7d"?0:r==="f1dec0"?1:-1,s.userData.accountFurRole>=0&&(s.material=s.material.clone())}s.userData.accountFurRole>=0&&s.material.color.set(n[s.userData.accountFurRole])}})}var at=i=>document.getElementById(i),_r=i=>JSON.parse(JSON.stringify(i)),$f=(i,t,e)=>Math.max(t,Math.min(e,i));var Nn=.25,O,tt,li,Ee=null,ve="select",Mn=null,yn=null,nc="all",Lo="oak",$i=[],xr=[],de=null,vs=!1,xs=null,sc=new Set,Do=!1,ic=!1,au=0,lu=!1,Zf=null,Jf=0,ai=null,cu=!1,rc=new Map,ae=new tc;function Le(i,t=!0){at(i).classList.toggle("hidden",!t)}function ge(i,t=!1){let e=document.createElement("div");e.className="toast"+(t?" error":""),e.textContent=i,at("toasts").appendChild(e),setTimeout(()=>e.remove(),3600),t&&ae.play("error")}function uu(i){if(!i||![1,2].includes(i.version))throw Error("\u8FD9\u4E0D\u662F\u6709\u6548\u7684\u5C0F\u5C4B\u8BBE\u8BA1\u6587\u4EF6");if(i.version===1){if(!Array.isArray(i.items)||!Array.isArray(i.floors))throw Error("\u65E7\u7248\u8BBE\u8BA1\u7F3A\u5C11\u5730\u677F\u6216\u5BB6\u5177");i=Iu(i)}if(!Array.isArray(i.levels)||i.levels.length<1||i.levels.length>4)throw Error("\u5C0F\u5C4B\u9700\u8981 1 \u81F3 4 \u5C42");let t=Tr("blank"),e=(a,l,c)=>Number.isFinite(a)&&a>=l&&a<=c,n=a=>/^#[0-9a-f]{6}$/i.test(a||""),s=new Set,r=0;if(t.name=typeof i.name=="string"?i.name.slice(0,24):t.name,t.template=wr.some(a=>a.id===i.template)?i.template:"blank",t.style=ue[i.style]?i.style:"forest",t.activeLevel=Number.isInteger(i.activeLevel)?Math.max(0,Math.min(i.levels.length-1,i.activeLevel)):0,t.viewMode=["edit","exterior","exploded"].includes(i.viewMode)?i.viewMode:"edit",t.levels=i.levels.map((a,l)=>{if(!Array.isArray(a.floors)||!a.floors.length||a.floors.length>400||!Array.isArray(a.items)||a.items.length>220)throw Error("\u6BCF\u5C42\u6700\u591A 400 \u683C\u5730\u677F\u3001220 \u4EF6\u5BB6\u5177");let c=new Set,u={index:l,name:typeof a.name=="string"?a.name.slice(0,20):`${l+1}F`,height:e(a.height,2.4,4)?a.height:3.15,wallColor:n(a.wallColor)?a.wallColor:ue[t.style].wall,autoWindows:!!a.autoWindows,edges:{},floors:[],items:[]};u.floors=a.floors.map(f=>{if(!Number.isInteger(f.x)||!Number.isInteger(f.z)||!e(f.x,-8,17)||!e(f.z,-8,17)||c.has(f.x+","+f.z))throw Error("\u5730\u677F\u4F4D\u7F6E\u65E0\u6548\u6216\u91CD\u590D");return c.add(f.x+","+f.z),{x:f.x,z:f.z,material:ts.some(d=>d.id===f.material)?f.material:"oak",zone:f.zone==="outdoor"?"outdoor":"room",void:!!f.void}}),u.items=a.items.map(f=>{if(!It[f.type]||typeof f.id!="string"||!/^[a-zA-Z0-9_-]{1,50}$/.test(f.id)||s.has(f.id)||!e(f.x,-9,19)||!e(f.z,-9,19))throw Error("\u5BB6\u5177\u540D\u79F0\u3001\u7F16\u53F7\u6216\u4F4D\u7F6E\u65E0\u6548");return s.add(f.id),r++,{id:f.id,type:f.type,x:f.x,z:f.z,rot:Number.isInteger(f.rot)?(f.rot%4+4)%4:0,color:n(f.color)?f.color:It[f.type].color,active:!!f.active,customColor:!!f.customColor,garden:!!f.garden&&l===0,...typeof f.supportId=="string"?{supportId:f.supportId}:{},...typeof f.wallKey=="string"?{wallKey:f.wallKey}:{}}});for(let f of u.items)if(f.supportId){let d=u.items.find(h=>h.id===f.supportId);if(!d||!It[d.type].surface||d.supportId||!It[f.type].small)throw Error("\u53F0\u9762\u4E0E\u5C0F\u7269\u5FC5\u987B\u4F4D\u4E8E\u540C\u4E00\u5C42\uFF0C\u5E76\u6709\u6709\u6548\u652F\u6491")}if(a.edges&&typeof a.edges=="object")for(let[f,d]of Object.entries(a.edges))/^-?\d{1,2},-?\d{1,2},[xz]$/.test(f)&&["wall","door","window","open","rail"].includes(d)&&(u.edges[f]=d);return u}),r>600)throw Error("\u6574\u680B\u5C0F\u5C4B\u6700\u591A\u4FDD\u5B58 600 \u4EF6\u5BB6\u5177");let o=i.roof||{};t.roof={type:["gable","hip","steep","flat","glass"].includes(o.type)?o.type:ue[t.style].roofType,color:n(o.color)?o.color:ue[t.style].roof,chimney:o.chimney!==!1,enabled:o.enabled!==!1};for(let a of["time","weather","season"]){let l=a==="time"?["afternoon","evening","night"]:a==="weather"?["sunny","rain","cloudy"]:["spring","summer","autumn","winter"];t[a]=l.includes(i[a])?i[a]:l[0]}for(let a of["stars","pets","photos"])t[a]=e(i[a],0,1e7)?Math.floor(i[a]):0;return t.claimed=Array.isArray(i.claimed)?i.claimed.filter(a=>Sr.some(l=>l.id===a)):[],t.tipSeen=!!i.tipSeen,t.nextId=Math.max(Number.isInteger(i.nextId)?i.nextId:1,...t.levels.flatMap(a=>a.items).map(a=>parseInt(a.id.replace(/^f/,""))||0))+1,t.sound={muted:!!i.sound?.muted,ambience:e(i.sound?.ambience,0,1)?i.sound.ambience:.25,effects:e(i.sound?.effects,0,1)?i.sound.effects:.5},jn(t)}try{if(!window.DollCottage)throw Error("\u5C0F\u5C4B\u8D26\u53F7\u8FDE\u63A5\u5C1A\u672A\u51C6\u5907\u597D\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u3002");O=window.DollCottage.initial?uu(_r(window.DollCottage.initial)):Tr()}catch(i){throw Le("loading",!1),Le("fatal"),at("fatal-message").textContent="\u5C0F\u5C4B\u8BBE\u8BA1\u672A\u80FD\u8BFB\u53D6\uFF1A"+i.message,i}async function oc(){if(clearTimeout(au),window.DollCottage.readonly){ic=!1;return}let i=_r(O),t=JSON.stringify(i);try{await window.DollCottage.save(i),JSON.stringify(_r(O))===t&&(ic=!1)}catch(e){ic=!0,at("save-status").textContent="\u4E91\u7AEF\u4FDD\u5B58\u672A\u5B8C\u6210",ge(e.message||"\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u7A0D\u540E\u4FDD\u5B58\u6216\u5BFC\u51FA\u5907\u4EFD\u3002",!0)}}function fn(){window.DollCottage.readonly||(ic=!0,at("save-status").innerHTML="<i></i> \u6B63\u5728\u4FDD\u5B58\u2026",clearTimeout(au),au=setTimeout(oc,420))}function bn(){return _r({name:O.name,levels:O.levels,activeLevel:O.activeLevel,viewMode:O.viewMode,style:O.style,roof:O.roof,nextId:O.nextId})}function ac(i){$i.push(i||bn()),$i.length>60&&$i.shift(),xr=[],lc()}function Ji(i,t=!0){window.DollCottage.readonly||(ac(i),t&&tt.load(O),tt.setSelection(O.items.find(e=>e.id===Ee)),Zi(),Ms(),fn())}function lc(){at("undo-btn").disabled=!$i.length,at("redo-btn").disabled=!xr.length}function ec(i=!1){if(window.DollCottage.readonly)return;Ei();let t=i?xr:$i,e=i?$i:xr;if(!t.length)return;e.push(bn());let n=t.pop(),s=Ee;Object.assign(O,n),jn(O),Ee=O.items.some(r=>r.id===s)?s:null,tt.load(O),tt.setSelection(O.items.find(r=>r.id===Ee)),Zi(),Ms(),lc(),fn(),ae.play("undo"),ge(i?"\u5DF2\u91CD\u505A\u521A\u624D\u7684\u8BBE\u8BA1":"\u5DF2\u64A4\u9500\uFF0C\u53EF\u4EE5\u653E\u5FC3\u518D\u8BD5\u4E00\u6B21")}function du(){let i=O.levels.flatMap(r=>r.items),t=new Set(i.map(r=>r.type)),e=i.filter(r=>It[r.type].cat==="green").length,n=i.filter(r=>["lamp","floorlamp","candle","gardenlamp","walllamp"].includes(r.type)).length,s=i.filter(r=>It[r.type].layer==="rug").length;return Math.min(100,Math.round(20+Math.min(t.size,28)*1.2+Math.min(e,6)*3+Math.min(n,4)*2.5+Math.min(s,2)*3+(t.has("bed")?3:0)+(t.has("desk")?3:0)))}function ep(i){let t=O.levels.flatMap(n=>n.items),e=n=>t.some(s=>s.type===n);return i.type==="plants"?t.filter(n=>It[n.type].cat==="green").length:i.type==="sleep"?["bed","nightstand","lamp"].filter(e).length:i.type==="read"?["desk","chair","bookshelf","books"].filter(e).length:i.type==="area"?O.levels.reduce((n,s)=>n+s.floors.filter(r=>!r.void).length,0):i.type==="pets"?O.pets:i.type==="photos"?O.photos:du()}function Zi(){let i=du();at("comfort-number").textContent=i,at("comfort-label").textContent=i>=90?"\u7406\u60F3\u7684\u5BB6\uFF0C\u6B63\u5728\u53D1\u5149":i>=70?"\u6E29\u67D4\u7684\u5C0F\u5929\u5730":i>=45?"\u5BB6\u7684\u6A21\u6837\uFF0C\u6E10\u6E10\u6E05\u6670":"\u7B49\u4F60\u5199\u4E0B\u751F\u6D3B\u7684\u6837\u5B50",at("room-summary").textContent=`${O.levels.length} \u5C42 \xB7 ${O.levels.reduce((t,e)=>t+e.floors.filter(n=>!n.void).length,0)} m\xB2 \xB7 ${O.levels.reduce((t,e)=>t+e.items.length,0)} \u4EF6\u5BB6\u5177`,at("star-count").textContent=O.stars,at("project-name").value=O.name,Le("welcome-tip",!O.tipSeen),ap(),li?.refresh()}function cc(){let i=at("search-input").value.trim(),t=br.filter(e=>(nc==="all"||e.cat===nc)&&(!i||(e.name+e.tag).includes(i)));at("item-count").textContent=t.length,at("catalog-grid").innerHTML=t.map(e=>`<button class="item-card ${Mn?.type===e.id?"active":""}" data-item="${e.id}" title="${e.name} \xB7 ${e.w} \xD7 ${e.d} \u7C73"><img class="item-image" data-thumb="${e.id}" ${rc.has(e.id)?`src="${rc.get(e.id)}"`:`src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 180'%3E%3Crect width='240' height='180' fill='%23f1f3e7'/%3E%3Cpath d='M100 120q-10-40 40-55q10 45-40 55' fill='%23dce4ce'/%3E%3C/svg%3E"`} alt="${e.name}" draggable="false"><span class="item-name">${e.name}</span><span class="item-tag">${e.tag}</span><span class="item-add">+</span></button>`).join(""),t.length||(at("catalog-grid").innerHTML='<p style="font-size:11px;color:#9ba98b;grid-column:1/-1;padding:20px 0">\u8FD8\u6CA1\u627E\u5230\u8FD9\u4EF6\u5C0F\u7269\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u5B57\u5427\u3002</p>'),at("categories").innerHTML=pc.map(([e,n])=>`<button data-category="${e}" class="${nc===e?"active":""}">${n}</button>`).join("")}function vr(){at("build-tools").innerHTML=Cu.map(([i,t,e])=>`<button data-build="${i}" class="${ve===i?"active":""}"><span>${t}</span>${e}</button>`).join(""),at("floor-materials").innerHTML=ts.map(i=>`<button class="material-choice ${i.id===Lo?"active":""}" data-floor="${i.id}"><span style="background-image:url('${iu(i.id).image.toDataURL()}')"></span><small>${i.name}</small></button>`).join(""),at("wall-colors").innerHTML=Au.map(i=>`<button class="color-chip ${i===O.wallColor?"active":""}" data-wallcolor="${i}" style="background:${i}" title="\u5899\u9762 ${i}"></button>`).join("")}function np(i){document.querySelectorAll("[data-panel]").forEach(t=>t.classList.toggle("active",t.dataset.panel===i)),Le("furniture-pane",i==="furniture"),Le("build-pane",i==="build"),Le("house-pane",i==="house"),at("panel-heading").textContent=i==="house"?"\u8FD9\u4E00\u6B21\uFF0C\u76D6\u4E00\u6574\u680B\u5BB6\u3002":i==="build"?"\u5148\u753B\u4E0B\uFF0C\u5BB6\u7684\u8F6E\u5ED3\u3002":"\u8BA9\u5BB6\uFF0C\u6709\u4F60\u7684\u6837\u5B50\u3002",i==="build"&&vr(),i==="house"&&li.refresh()}function Ms(){let i=O.items.find(s=>s.id===Ee);if(Le("inspector",!!i),!i)return;let t=It[i.type],e=t.interact,n=e==="lamp"?i.active?"\u5173\u6389\u8FD9\u76CF\u706F":"\u70B9\u4EAE\u8FD9\u76CF\u706F":e==="drawer"?i.active?"\u8F7B\u8F7B\u5408\u4E0A\u62BD\u5C49":"\u6253\u5F00\u62BD\u5C49\u770B\u770B":e==="door"?i.active?"\u5408\u4E0A\u67DC\u95E8":"\u6253\u5F00\u67DC\u95E8":e==="piano"?"\u5F39\u4E00\u5C0F\u6BB5\u65CB\u5F8B":e==="radio"?i.active?"\u5173\u6389\u6536\u97F3\u673A":"\u6253\u5F00\u6536\u97F3\u673A":e==="tea"?"\u6162\u6162\u559D\u4E00\u53E3\u70ED\u8336":e==="candle"?i.active?"\u7184\u706D\u8721\u70DB":"\u70B9\u4E00\u76CF\u70DB\u5149":e==="feed"?"\u7ED9\u5976\u7CD6\u6DFB\u4E00\u4EFD\u996D":e==="bath"?i.active?"\u628A\u70ED\u6C34\u5173\u5C0F\u4E00\u70B9":"\u8BA9\u6D74\u5BA4\u5192\u4E00\u70B9\u6CE1\u6CE1":t.cat==="green"?"\u6D47\u4E00\u70B9\u6C34\uFF0C\u6162\u6162\u957F\u5927":null;e==="swing"&&(n=i.active?"\u8F7B\u8F7B\u505C\u4E0B\u6765":"\u8F7B\u8F7B\u8361\u8D77\u6765"),e==="water"&&(n=i.active?"\u628A\u6C34\u58F0\u5173\u5C0F\u4E00\u70B9":"\u6253\u5F00\u4E00\u6C6A\u6E05\u51C9"),e==="fire"&&(n=i.active?"\u7184\u706D\u8FD9\u675F\u5C0F\u706B":"\u70B9\u71C3\u6E29\u6696\u7684\u706B\u5149"),e==="washer"&&(n=i.active?"\u6682\u505C\u6D17\u8863":"\u8BA9\u6D17\u8863\u673A\u8F6C\u8D77\u6765"),e==="screen"&&(n=i.active?"\u8BA9\u7535\u8111\u4F11\u606F\u4E00\u4F1A\u513F":"\u6253\u5F00\u5C0F\u5C0F\u7684\u5C4F\u5E55"),e==="letter"&&(n="\u8BFB\u4E00\u5C01\u4ECA\u5929\u7684\u6765\u4FE1"),at("inspector").innerHTML=`<div class="inspector-head"><span>${t.name}</span><small>${t.mount==="wall"?"\u5899\u9762\u5C0F\u7269":i.supportId?"\u5DF2\u6446\u5728\u53F0\u9762\u4E0A":t.w+" \xD7 "+t.d+" m"}</small></div><div class="inspector-colors">${Eu.map(s=>`<button class="color-chip ${s===i.color?"active":""}" data-color="${s}" style="background:${s}" title="\u66F4\u6362\u989C\u8272"></button>`).join("")}</div><div class="inspector-actions"><button data-action="rotate">\u27F3 \u65CB\u8F6C</button><button data-action="duplicate">\u25B1 \u590D\u5236</button><button data-action="delete" class="danger">\xD7 \u6536\u8D77</button></div>${n?`<div class="inspector-interact"><button data-action="interact">${n}</button></div>`:""}${O.levels.length>1?`<select id="move-level" aria-label="\u79FB\u52A8\u5230\u5176\u4ED6\u697C\u5C42"><option value="">\u79FB\u52A8\u5230\u5176\u4ED6\u697C\u5C42\u2026</option>${O.levels.filter(s=>s.index!==O.activeLevel).map(s=>`<option value="${s.index}">${Dv(s.name)}</option>`).join("")}</select>`:""}`}function ys(i){Ee=i;let t=O.items.find(e=>e.id===i);tt.setSelection(t),Ms(),t&&ae.play("select")}function bs(i,t=!1){at("hint").textContent=i,at("hint").classList.toggle("invalid",t),Le("hint",!!i)}function Ei(){Mn=null,yn=null,tt?.clearGhost(),tt?.setBrush(0,0,"none"),bs(""),document.querySelectorAll(".item-card.active").forEach(i=>i.classList.remove("active")),Ee&&tt.setSelection(O.items.find(i=>i.id===Ee))}function Io(i){O.viewMode!=="edit"&&li.view("edit"),Ei(),ve=i,tt.controls.enabled=!0,tt.setGrid(i!=="select"||tt.gridOn),at("grid-btn").classList.toggle("active",tt.gridOn),at("select-tool").classList.toggle("active",i==="select"),i!=="select"&&(ys(null),bs(i==="floor-add"?"\u70B9\u51FB\u6216\u62D6\u52A8\u5730\u5757\uFF0C\u6269\u5EFA\u4F60\u7684\u5BB6":i==="floor-remove"?"\u70B9\u51FB\u7A7A\u5730\u677F\u62C6\u9664\uFF1B\u5DF2\u6709\u5BB6\u5177\u7684\u5730\u5757\u4F1A\u4FDD\u7559":i==="floor-paint"?"\u70B9\u51FB\u6216\u62D6\u52A8\u5730\u677F\uFF0C\u94FA\u4E0A\u559C\u6B22\u7684\u6750\u8D28":"\u70B9\u51FB\u7F51\u683C\u8FB9\u7F18\uFF0C\u8BBE\u8BA1\u9694\u5899\u3001\u95E8\u6D1E\u4E0E\u7A97")),vr()}function hc(i,t=null){window.DollCottage.readonly||(O.viewMode!=="edit"&&li.view("edit"),Ei(),ve="select",Mn={type:i,rot:t?.rot||0,color:t?.color||It[i].color,active:t?.active??["lamp","floorlamp","candle"].includes(i)},Ee=null,tt.setSelection(null),Ms(),cc(),bs(It[i].mount==="wall"?"\u79FB\u5230\u5899\u8FB9\u6446\u653E \xB7 R \u65CB\u8F6C \xB7 ESC \u53D6\u6D88":It[i].small?"\u70B9\u51FB\u5730\u677F\u6216\u684C\u9762\u6446\u653E \xB7 R \u65CB\u8F6C \xB7 ESC \u53D6\u6D88":"\u70B9\u51FB\u5730\u677F\u6446\u653E \xB7 R \u65CB\u8F6C \xB7 ESC \u53D6\u6D88"),document.body.classList.remove("catalog-open"),at("select-tool").classList.add("active"))}function ip(i,t,e,n=null){let s=It[e.type],r=tt.floorPoint(i,t,tt.editY()+(s.mount==="wall"?1.8:0));if(!r)return null;let o={...e,x:Math.round(r.x/Nn)*Nn,z:Math.round(r.z/Nn)*Nn};if(delete o.supportId,delete o.wallKey,delete o.garden,s.mount==="wall"){let a=Ro(O).filter(u=>!["open","door","window","rail"].includes(u.kind)),l=null,c=1.1;for(let u of a){let f=u.x+(u.axis==="x"?.5:0),d=u.z+(u.axis==="z"?.5:0),h=Math.hypot(f-r.x,d-r.z);h<c&&(c=h,l=u)}return l&&(o.wallKey=l.key,l.axis==="x"?(o.x=l.x+.5,o.z=l.z+(l.nz>0?-.115:.115),o.rot=l.nz>0?2:0):(o.z=l.z+.5,o.x=l.x+(l.nx>0?-.115:.115),o.rot=l.nx>0?3:1)),o}if(s.small){let a=tt.screenRay(i,t).intersectObjects(tt.furniture.children,!0);for(let l of a){let c=l.object;for(;c&&!c.userData.itemId;)c=c.parent;if(!c||c.userData.itemId===n)continue;let u=O.items.find(f=>f.id===c.userData.itemId);u?.supportId&&(u=O.items.find(f=>f.id===u.supportId)),u&&It[u.type].surface&&(r=tt.floorPoint(i,t,tt.itemY(u)+It[u.type].surface+.008),o.x=Math.round(r.x/.1)*.1,o.z=Math.round(r.z/.1)*.1,o.supportId=u.id);break}}if(!o.supportId&&O.activeLevel===0&&e.type!=="stairs"&&!O.floors.some(a=>!a.void&&Math.floor(o.x)===a.x&&Math.floor(o.z)===a.z)){let a=tt.floorPoint(i,t,tt.groundY());a&&(o.x=Math.round(a.x/Nn)*Nn,o.z=Math.round(a.z/Nn)*Nn,o.garden=!0)}return o}function Ti(i,t=null){let e=It[i.type];if(!e||!Number.isFinite(i.x)||!Number.isFinite(i.z))return{ok:!1,reason:"\u628A\u5BB6\u5177\u79FB\u8FDB\u5C0F\u5C4B\u91CC\u8BD5\u8BD5"};let n=Jn(i),s=i.x-n.w/2,r=i.x+n.w/2,o=i.z-n.d/2,a=i.z+n.d/2;if(i.garden){if(O.activeLevel!==0||Math.abs(i.x-4)>14||Math.abs(i.z-3.5)>13)return{ok:!1,reason:"\u5EAD\u9662\u5C0F\u7269\u8BF7\u653E\u5728\u4E00\u697C\u5468\u56F4\u7684\u82B1\u56ED\u91CC"};for(let l of O.floors)if(i.x+n.w/2>l.x+.02&&i.x-n.w/2<l.x+.98&&i.z+n.d/2>l.z+.02&&i.z-n.d/2<l.z+.98)return{ok:!1,reason:"\u8FD9\u91CC\u78B0\u5230\u5C0F\u5C4B\u4E86\uFF0C\u518D\u5F80\u82B1\u56ED\u91CC\u632A\u4E00\u70B9"};for(let l of O.items.filter(c=>c.garden&&c.id!==t)){if(["canopy","rug"].includes(e.layer)||["canopy","rug"].includes(It[l.type].layer))continue;let c=Jn(l);if(Math.abs(l.x-i.x)<(c.w+n.w)/2-.025&&Math.abs(l.z-i.z)<(c.d+n.d)/2-.025)return{ok:!1,reason:"\u8FD9\u91CC\u5DF2\u7ECF\u6709\u4E00\u4EF6\u5EAD\u9662\u5C0F\u7269\u4E86"}}return{ok:!0}}if(i.type==="stairs"){if(O.activeLevel>=O.levels.length-1)return{ok:!1,reason:"\u8BF7\u5148\u5728\u300C\u6574\u680B\u8BBE\u8BA1\u300D\u6DFB\u52A0\u4E0A\u4E00\u5C42\uFF0C\u518D\u653E\u697C\u68AF"};let l=Ri(O,i,O.activeLevel),c=l.top,u=O.levels[O.activeLevel+1];if(!O.floors.some(f=>!f.void&&l.bottom.x>=f.x&&l.bottom.x<f.x+1&&l.bottom.z>=f.z&&l.bottom.z<f.z+1))return{ok:!1,reason:"\u697C\u68AF\u4E0B\u65B9\u5165\u53E3\u4E5F\u9700\u8981\u4E00\u5757\u53EF\u843D\u811A\u7684\u5730\u677F"};for(let f of O.items){if(f.id===t||f.supportId||!It[f.type].solid||It[f.type].layer==="canopy")continue;let d=Jn(f);if(Math.abs(f.x-l.bottom.x)<d.w/2+.4&&Math.abs(f.z-l.bottom.z)<d.d/2+.4)return{ok:!1,reason:"\u697C\u68AF\u4E0B\u65B9\u5165\u53E3\u6709\u5BB6\u5177\uFF0C\u5148\u7559\u51FA\u4E00\u70B9\u901A\u884C\u7A7A\u95F4"}}for(let f of u.items){if(It[f.type].mount==="wall"||It[f.type].layer==="canopy")continue;let d=Jn(f);if(Math.abs(f.x-i.x)<(d.w+n.w)/2-.025&&Math.abs(f.z-i.z)<(d.d+n.d)/2-.025)return{ok:!1,reason:"\u4E0A\u4E00\u5C42\u7684\u697C\u68AF\u6D1E\u53E3\u4E0A\u65B9\u6709\u5BB6\u5177\uFF0C\u8BF7\u5148\u632A\u5F00"}}if(!u.floors.some(f=>!f.void&&c.x>=f.x&&c.x<f.x+1&&c.z>=f.z&&c.z<f.z+1))return{ok:!1,reason:"\u697C\u68AF\u4E0A\u65B9\u9700\u8981\u4E00\u5757\u53EF\u843D\u811A\u7684\u5730\u677F"};for(let f of u.items){let d=Jn(f);if(It[f.type].solid&&Math.abs(f.x-c.x)<d.w/2+.18&&Math.abs(f.z-c.z)<d.d/2+.18)return{ok:!1,reason:"\u4E0A\u4E00\u5C42\u7684\u697C\u68AF\u51FA\u53E3\u88AB\u5BB6\u5177\u6321\u4F4F\u4E86"}}}if(e.mount==="wall")return!i.wallKey||!Ro(O).some(c=>c.key===i.wallKey&&!["open","window","door","rail"].includes(c.kind))?{ok:!1,reason:"\u8BF7\u627E\u4E00\u5757\u5B8C\u6574\u5899\u9762\u6446\u653E"}:{ok:!O.items.some(c=>c.id!==t&&It[c.type].mount==="wall"&&c.wallKey===i.wallKey),reason:"\u8FD9\u5757\u5899\u9762\u5DF2\u7ECF\u6709\u88C5\u9970\u4E86"};if(i.supportId){let l=O.items.find(u=>u.id===i.supportId);if(!l||!e.small)return{ok:!1,reason:"\u8FD9\u91CC\u6CA1\u6709\u5408\u9002\u7684\u53F0\u9762"};let c=Jn(l);if(s<l.x-c.w/2-.01||r>l.x+c.w/2+.01||o<l.z-c.d/2-.01||a>l.z+c.d/2+.01)return{ok:!1,reason:"\u5C0F\u7269\u5FEB\u6389\u4E0B\u53F0\u9762\u4E86\uFF0C\u518D\u5F80\u91CC\u4E00\u70B9"}}else{let l=ns(O,O.activeLevel),c=new Set(O.floors.filter(u=>!u.void&&!l.has(u.x+","+u.z)).map(u=>u.x+","+u.z));for(let u=Math.floor(s+.015);u<=Math.floor(r-.015);u++)for(let f=Math.floor(o+.015);f<=Math.floor(a-.015);f++)if(!c.has(u+","+f))return{ok:!1,reason:"\u8FD9\u91CC\u8FD8\u6CA1\u6709\u5730\u677F\uFF0C\u53EF\u4EE5\u5148\u6269\u5EFA\u5C0F\u5C4B"};if(!["rug","canopy"].includes(e.layer)){for(let u of Ro(O))if(!["open","door","rail"].includes(u.kind)&&(u.axis==="x"&&u.z>o+.025&&u.z<a-.025&&u.x<r-.025&&u.x+1>s+.025||u.axis==="z"&&u.x>s+.025&&u.x<r-.025&&u.z<a-.025&&u.z+1>o+.025))return{ok:!1,reason:"\u5BB6\u5177\u78B0\u5230\u5899\u4E86\uFF0C\u6362\u4E2A\u4F4D\u7F6E\u8BD5\u8BD5"}}}if(["rug","canopy"].includes(e.layer))return{ok:!0};if(e.solid&&i.type!=="stairs"&&!i.supportId){let l=O.items.filter(c=>c.type==="stairs"&&c.id!==t).map(c=>Ri(O,c,O.activeLevel).bottom);if(O.activeLevel>0)for(let c of O.levels[O.activeLevel-1].items.filter(u=>u.type==="stairs"))l.push(Ri(O,c,O.activeLevel-1).top);if(l.some(c=>Math.abs(c.x-i.x)<n.w/2+.55&&Math.abs(c.z-i.z)<n.d/2+.55))return{ok:!1,reason:"\u7ED9\u697C\u68AF\u51FA\u5165\u53E3\u7559\u4E00\u70B9\u901A\u884C\u7A7A\u95F4\u5427"}}for(let l of O.items){if(l.id===t||l.supportId===t||It[l.type].mount==="wall"||["rug","canopy"].includes(It[l.type].layer)||l.garden||(l.supportId||null)!==(i.supportId||null))continue;let c=Jn(l);if(Math.abs(l.x-i.x)<(c.w+n.w)/2-.025&&Math.abs(l.z-i.z)<(c.d+n.d)/2-.025)return{ok:!1,reason:`\u8FD9\u91CC\u653E\u7740${It[l.type].name}\uFF0C\u7A0D\u5FAE\u8BA9\u4E00\u8BA9\u5427`}}return{ok:!0}}function fu(i,t){if(!Mn||(yn=ip(i,t,Mn),!yn))return;let e=Ti(yn);tt.setGhost(yn,e.ok),bs(e.ok?yn.supportId?"\u677E\u624B\u6216\u70B9\u51FB\uFF0C\u628A\u5C0F\u7269\u6446\u5728\u53F0\u9762\u4E0A":"\u70B9\u51FB\u6446\u653E \xB7 R \u65CB\u8F6C \xB7 ESC \u53D6\u6D88":e.reason,!e.ok)}function sp(){if(window.DollCottage.readonly)return;if(!yn||!Mn)return!1;let i=Ti(yn);if(!i.ok)return ge(i.reason,!0),!1;if(O.items.length>=220||O.levels.reduce((n,s)=>n+s.items.length,0)>=600)return ge("\u5C0F\u5C4B\u5DF2\u7ECF\u653E\u4E86\u5F88\u591A\u5FC3\u7231\u4E4B\u7269\uFF0C\u5148\u6536\u8D77\u51E0\u4EF6\u5427",!0),!1;let t=bn(),e={...yn,id:"f"+O.nextId++};return O.items.push(e),Ei(),Ji(t),ys(e.id),tt.pop(e.id),tt.sparkle(e.x,tt.itemY(e)+.18,e.z),ae.play("place"),!0}function rp(i,t,e){let n=(e.rot-t.rot)*Math.PI/2;for(let s of O.items.filter(r=>r.supportId===i.id)){let r=s.x-t.x,o=s.z-t.z;s.x=e.x+Math.cos(n)*r+Math.sin(n)*o,s.z=e.z-Math.sin(n)*r+Math.cos(n)*o,s.rot=((s.rot+e.rot-t.rot)%4+4)%4}}function op(i,t){let e=(t.rot-i.rot)*Math.PI/2;for(let n of O.items.filter(s=>s.supportId===i.id)){let s=tt.itemGroups.get(n.id),r=n.x-i.x,o=n.z-i.z;s&&(s.position.set(t.x+Math.cos(e)*r+Math.sin(e)*o,tt.itemY(n),t.z-Math.sin(e)*r+Math.cos(e)*o),s.rotation.y=(n.rot+t.rot-i.rot)*Math.PI/2)}}function Kf(){if(window.DollCottage.readonly)return;if(de&&vs){let s=O.items.find(r=>r.id===de.id);if(s&&!It[s.type].mount){de.dragRot=((de.dragRot??s.rot)+1)%4;let r=de.candidate||{...s};r.rot=de.dragRot,de.candidate=r,tt.itemGroups.get(s.id).rotation.y=r.rot*Math.PI/2,op(s,r),tt.setSelection(r,Ti(r,s.id).ok),ae.play("rotate")}return}if(Mn){Mn.rot=(Mn.rot+1)%4,yn&&(yn.rot=Mn.rot,tt.setGhost(yn,Ti(yn).ok)),ae.play("rotate");return}let i=O.items.find(s=>s.id===Ee);if(!i)return;if(It[i.type].mount==="wall"){ge("\u5899\u9762\u88C5\u9970\u4F1A\u81EA\u52A8\u671D\u5411\u623F\u95F4\u5185\u90E8");return}let t={...i,rot:(i.rot+1)%4},e=Ti(t,i.id);if(!e.ok){ge(e.reason,!0);return}let n=bn();rp(i,i,t),Object.assign(i,t),Ji(n),tt.setSelection(i),ae.play("rotate")}function jf(){if(window.DollCottage.readonly)return;let i=O.items.findIndex(s=>s.id===Ee);if(i<0)return;let t=bn(),e=O.items[i],n=O.items.filter(s=>s.supportId===e.id).length;O.items=O.items.filter(s=>s.id!==e.id&&s.supportId!==e.id),Ee=null,Ji(t),tt.setSelection(null),ge(`${It[e.type].name}\u5DF2\u6536\u56DE\u5BB6\u5177\u5C0F\u96C6${n?"\uFF0C\u53F0\u9762\u5C0F\u7269\u4E5F\u4E00\u8D77\u6536\u597D\u4E86":""}`),ae.play("undo")}function Nv(i){if(window.DollCottage.readonly)return;let t=O.activeLevel,e=O.levels[t],n=e.items.find(l=>l.id===Ee);if(!n||i===t||!O.levels[i])return;let s=bn(),r=e.items.filter(l=>l.supportId===n.id),o={...n};delete o.supportId,delete o.garden,O.activeLevel=i;let a=null;t:for(let l=0;l<=12;l++)for(let c=-l;c<=l;c++)for(let u=-l;u<=l;u++){if(l>0&&Math.abs(c)!==l&&Math.abs(u)!==l)continue;let f={...o,x:Math.round((n.x+c*.5)*4)/4,z:Math.round((n.z+u*.5)*4)/4};if(Ti(f,n.id).ok){a=f;break t}}if(!a){O.activeLevel=t,ge("\u8FD9\u4E00\u5C42\u6682\u65F6\u6CA1\u6709\u5408\u9002\u7684\u7A7A\u4F4D\uFF0C\u5148\u7A7A\u51FA\u4E00\u70B9\u5730\u65B9\u5427\u3002",!0);return}e.items=e.items.filter(l=>l.id!==n.id&&l.supportId!==n.id),O.items.push(a);for(let l of r)O.items.push({...l,x:l.x+a.x-n.x,z:l.z+a.z-n.z});O.viewMode="edit",Ee=a.id,Ji(s),tt.resetView(),tt.pop(a.id),ae.play("place"),ge("\u5DF2\u7ECF\u642C\u5230 "+O.levels[i].name+"\u3002")}function Qf(){if(window.DollCottage.readonly)return;let i=O.items.find(t=>t.id===Ee);i&&hc(i.type,i)}function Uv(){let i=O.items.find(e=>e.id===Ee);if(!i)return;let t=It[i.type];if(t.interact==="feed"){uc(!0);return}if(t.interact==="letter"){let e=["\u4ECA\u5929\u7684\u9633\u5149\u5F88\u597D\uFF0C\u7559\u4E00\u70B9\u7ED9\u7A97\u8FB9\u7684\u7EFF\u690D\uFF0C\u4E5F\u7559\u4E00\u70B9\u7ED9\u81EA\u5DF1\u3002","\u5BB6\u4E0D\u9700\u8981\u4E00\u4E0B\u5B50\u53D8\u5F97\u5B8C\u7F8E\u3002\u4ECA\u5929\u6DFB\u7684\u4E00\u76C6\u82B1\uFF0C\u5DF2\u7ECF\u5F88\u53EF\u7231\u4E86\u3002","\u697C\u4E0A\u7684\u98CE\u666F\u548C\u697C\u4E0B\u4E0D\u4E00\u6837\u3002\u7B49\u6709\u7A7A\uFF0C\u7AEF\u4E00\u676F\u8336\u53BB\u9633\u53F0\u5750\u5750\u5427\u3002","\u5976\u7CD6\u6258\u6211\u544A\u8BC9\u4F60\uFF1A\u4E0D\u7BA1\u5C0F\u5C4B\u53D8\u6210\u4EC0\u4E48\u6837\uFF0C\u6709\u4F60\u5728\u7684\u5730\u65B9\u5C31\u662F\u5BB6\u3002"];yr('<div class="modal-kicker">A LETTER FOR YOU</div><h2>\u4ECA\u5929\uFF0C\u6709\u4E00\u5C01\u6765\u4FE1\u3002</h2><p class="modal-subtitle" style="line-height:2.5;margin:28px 0">'+e[Math.floor(Math.random()*e.length)]+'</p><p class="warning-note">\u2014\u2014 \u4E00\u4F4D\u4E5F\u559C\u6B22\u6162\u6162\u751F\u6D3B\u7684\u670B\u53CB</p>'),ae.play("select");return}t.interact==="piano"?(ae.play("piano"),ge("\u4E00\u5C0F\u6BB5\u65CB\u5F8B\uFF0C\u8BA9\u623F\u95F4\u4E5F\u5B89\u9759\u4E0B\u6765\u3002")):t.interact==="tea"?(ae.play("select"),ge("\u70ED\u8336\u521A\u521A\u597D\u3002\u4ECA\u5929\u4E5F\u8F9B\u82E6\u5566\u3002")):t.cat==="green"?(ge("\u6D47\u4E86\u4E00\u70B9\u6C34\uFF0C\u7EFF\u610F\u6B63\u5728\u6162\u6162\u957F\u5927\u3002"),ae.play("select")):(i.active=!i.active,tt.updateInteraction(i),Ms(),fn(),ae.play(t.interact==="radio"&&i.active?"piano":"select"),ge(t.interact==="bath"?"\u6E29\u6696\u7684\u6C34\u6C7D\uFF0C\u8F7B\u8F7B\u5347\u8D77\u6765\u4E86\u3002":t.interact==="lamp"||t.interact==="candle"?i.active?"\u70B9\u4EAE\u4E00\u76CF\u5C0F\u5C0F\u7684\u5149\u3002":"\u706F\u5149\u8F7B\u8F7B\u6697\u4E0B\u6765\u4E86\u3002":"\u751F\u6D3B\u7684\u5C0F\u673A\u5173\uFF0C\u52A8\u8D77\u6765\u4E86\u3002")),tt.sparkle(i.x,tt.itemY(i)+t.h*.6,i.z)}function uc(i=!1){if(window.DollCottage.pet?.enabled===!1){ge("\u732B\u54AA\u6B63\u5728\u4F11\u606F\uFF0C\u6253\u5F00\u201C\u6211\u7684\u732B\u54AA\u201D\u53EF\u4EE5\u8BA9\u5B83\u56DE\u6765\u3002");return}if(performance.now()<Jf){ge("\u732B\u54AA\u6B63\u5728\u4EAB\u53D7\u8FD9\u4EFD\u559C\u6B22\uFF0C\u7B49\u4E00\u5C0F\u4F1A\u513F\u5427\u3002");return}Jf=performance.now()+1800,window.DollCottage.readonly||(O.pets++,window.DollCottage.interact?.(!!i)),tt.pet(i),ae.play("pet"),fn();let t=window.DollCottage.pet?.name||"\u5976\u7CD6";ge(i?"\u7ED9"+t+"\u6DFB\u4E86\u996D\uFF0C\u5B83\u6B63\u671D\u996D\u7897\u8DD1\u8FC7\u6765\u3002":t+"\u772F\u8D77\u4E86\u773C\u775B\uFF1A\u547C\u565C\u547C\u565C \u2661")}function Ov(i){let t=Math.floor(i.x),e=Math.floor(i.z),n=i.x-t,s=i.z-e;return[{x:t,z:e,axis:"x",dist:s},{x:t,z:e+1,axis:"x",dist:1-s},{x:t,z:e,axis:"z",dist:n},{x:t+1,z:e,axis:"z",dist:1-n}].sort((o,a)=>o.dist-a.dist)[0]}function hu(i,t,e=!1){if(window.DollCottage.readonly)return;let n=tt.floorPoint(i,t);if(!n)return;let s=Math.floor(n.x),r=Math.floor(n.z),o="x";if(["wall","door","window","wall-remove"].includes(ve)){let d=Ov(n);s=d.x,r=d.z,o=d.axis}let a=s+","+r+(["wall","door","window","wall-remove"].includes(ve)?","+o:""),l=O.floors.find(d=>d.x===s&&d.z===r),c=s>=-8&&s<=17&&r>=-8&&r<=17,u="\u8FD9\u5757\u5730\u5DF2\u7ECF\u8D85\u51FA\u5C0F\u5C4B\u8BBE\u8BA1\u8303\u56F4";if(["floor-add","balcony"].includes(ve)&&O.floors.length>=400&&(c=!1,u="\u5730\u677F\u5DF2\u8FBE\u5230 400 \u683C\u4E0A\u9650"),["floor-remove","void"].includes(ve)&&l){!l.void&&O.floors.filter(d=>!d.void).length<=1&&(c=!1,u="\u81F3\u5C11\u7559\u4E00\u5757\u5730\u677F\u7ED9\u5C0F\u5C4B\u5427");for(let d of O.items){if(d.supportId)continue;let h=Jn(d);if(d.x+h.w/2>s+.02&&d.x-h.w/2<s+.98&&d.z+h.d/2>r+.02&&d.z-h.d/2<r+.98){c=!1,u="\u8FD9\u5757\u5730\u677F\u4E0A\u8FD8\u6709\u5BB6\u5177\uFF0C\u5148\u628A\u5B83\u79FB\u5F00\u5427";break}}}if(["wall","door","window","wall-remove"].includes(ve)){let d=new Set(O.floors.map(p=>p.x+","+p.z));if((o==="x"?d.has(s+","+r)||d.has(s+","+(r-1)):d.has(s+","+r)||d.has(s-1+","+r))||(c=!1,u="\u5899\u9762\u9700\u8981\u6CBF\u7740\u5DF2\u6709\u5730\u677F\u7684\u8FB9\u7F18\u5EFA\u9020"),["door","window"].includes(ve)&&O.items.some(p=>p.wallKey===a)&&(c=!1,u="\u8FD9\u9762\u5899\u4E0A\u8FD8\u6709\u88C5\u9970\uFF0C\u5148\u6536\u8D77\u518D\u5F00\u7A97\u5427"),ve!=="wall-remove")for(let p of O.items){if(p.supportId||It[p.type].mount==="wall"||It[p.type].layer==="rug")continue;let _=Jn(p);if(o==="x"&&r>p.z-_.d/2+.03&&r<p.z+_.d/2-.03&&s<p.x+_.w/2&&s+1>p.x-_.w/2||o==="z"&&s>p.x-_.w/2+.03&&s<p.x+_.w/2-.03&&r<p.z+_.d/2&&r+1>p.z-_.d/2){c=!1,u="\u9694\u5899\u4F1A\u78B0\u5230\u5BB6\u5177\uFF0C\u8BF7\u5148\u632A\u4E00\u632A";break}}}if(tt.setBrush(s,r,ve,c,o),!e||sc.has(a))return;if(sc.add(a),!c){ge(u,!0);return}let f=!1;if(["floor-add","balcony"].includes(ve)&&(!l||l.void))l?(l.void=!1,l.zone=ve==="balcony"?"outdoor":"room"):O.floors.push({x:s,z:r,material:ve==="balcony"?"deck":Lo,zone:ve==="balcony"?"outdoor":"room"}),f=!0;else if(ve==="floor-remove"&&l)O.floors=O.floors.filter(d=>d!==l),f=!0;else if(ve==="floor-paint"&&l&&l.material!==Lo)l.material=Lo,f=!0;else if(ve==="void"&&l&&!l.void)l.void=!0,f=!0;else if(["wall","door","window","wall-remove"].includes(ve)){let d=ve==="wall-remove"?"open":ve;O.edges[a]!==d&&(O.edges[a]=d,ve==="wall-remove"&&(O.items=O.items.filter(h=>h.wallKey!==a)),f=!0)}f&&(tt.load(O),xs.changed=!0,Zi(),fn(),ae.play("place"))}function tp(i){if(ai){if(ai.active){let t=tt.canvas.getBoundingClientRect();i.clientX>=t.left&&i.clientX<=t.right&&i.clientY>=t.top&&i.clientY<=t.bottom&&(fu(i.clientX,i.clientY),sp()),cu=!0,setTimeout(()=>cu=!1,100)}ai=null}if(xs&&(xs.changed&&ac(xs.before),xs=null,sc.clear(),tt.controls.enabled=!0),de){if(!vs&&i.pointerType==="touch"&&Ee&&document.body.classList.add("catalog-open"),vs){let t=O.items.find(e=>e.id===de.id);if(t&&de.candidate&&Ti(de.candidate,t.id).ok){let e=de.before;rp(t,t,de.candidate),Object.assign(t,de.candidate),Ji(e),tt.pop(t.id),ae.play("place")}else{if(t){tt.updateItem(t);for(let e of O.items.filter(n=>n.supportId===t.id))tt.updateItem(e);tt.setSelection(t)}ge("\u8FD9\u4E2A\u4F4D\u7F6E\u6682\u65F6\u653E\u4E0D\u4E0B\uFF0C\u5DF2\u56DE\u5230\u539F\u6765\u7684\u5730\u65B9",!0)}}de=null,vs=!1,tt.controls.enabled=!0,bs("")}}function Fv(i){if(ai&&!ai.active&&Math.hypot(i.clientX-ai.x,i.clientY-ai.y)>7&&(ai.active=!0,hc(ai.type)),Mn){fu(i.clientX,i.clientY);return}if(xs){hu(i.clientX,i.clientY,!0);return}if(de){if(Math.hypot(i.clientX-de.clientX,i.clientY-de.clientY)>5&&(vs=!0),vs){let n=O.items.find(a=>a.id===de.id);if(!n)return;let s=ip(i.clientX,i.clientY,n,n.id);if(!s)return;!It[n.type].small&&!It[n.type].mount&&(s.x=Math.round((s.x+de.offsetX)/Nn)*Nn,s.z=Math.round((s.z+de.offsetZ)/Nn)*Nn),de.dragRot!==void 0&&(s.rot=de.dragRot),de.candidate=s;let r=tt.itemGroups.get(n.id);r.position.set(s.x,tt.itemY(s),s.z),r.rotation.y=s.rot*Math.PI/2,op(n,s);let o=Ti(s,n.id);tt.setSelection(s,o.ok),bs(o.ok?"\u677E\u624B\u653E\u4E0B \xB7 R \u65CB\u8F6C \xB7 ESC \u53D6\u6D88":o.reason,!o.ok)}return}let t=tt.canvas.getBoundingClientRect();if(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom){Le("floating-label",!1);return}if(O.viewMode!=="edit")return;if(ve!=="select"){hu(i.clientX,i.clientY);return}if(Do)return;let e=tt.pick(i.clientX,i.clientY);if(Zf=e?.id||null,tt.canvas.style.cursor=Zf?"grab":"default",e&&!Ee){let n=O.items.find(s=>s.id===e.id);at("floating-label").innerHTML=`${It[n.type].name}<small>\u70B9\u51FB\u5E03\u7F6E \xB7 \u62D6\u52A8\u79FB\u52A8</small>`,at("floating-label").style.left=i.clientX+16+"px",at("floating-label").style.top=i.clientY-25+"px",Le("floating-label")}else Le("floating-label",!1)}function Bv(i){if(window.DollCottage.readonly||i.button!==0||Do||O.viewMode!=="edit")return;if(Le("floating-label",!1),Mn){fu(i.clientX,i.clientY),sp();return}if(ve!=="select"){xs={before:bn(),changed:!1},sc.clear(),tt.controls.enabled=!1,hu(i.clientX,i.clientY,!0);return}if(tt.pickCat(i.clientX,i.clientY)){uc();return}let t=tt.pick(i.clientX,i.clientY);if(t){ys(t.id);let e=O.items.find(s=>s.id===t.id),n=tt.floorPoint(i.clientX,i.clientY);de={id:e.id,clientX:i.clientX,clientY:i.clientY,offsetX:e.x-n.x,offsetZ:e.z-n.z,before:bn()},tt.controls.enabled=!1}else ys(null),bs("")}function ap(){let i={afternoon:["\u2600","\u5348\u540E"],evening:["\u25D2","\u9EC4\u660F"],night:["\u263E","\u5165\u591C"]}[O.time],t={sunny:["\u2601","\u6674\u597D"],rain:["\u2602","\u542C\u96E8"],cloudy:["\u2601","\u9634\u5929"]}[O.weather],e={spring:["\u2740","\u6625\u65E5"],summer:["\u2767","\u76DB\u590F"],autumn:["\u2667","\u91D1\u79CB"],winter:["\u2744","\u51AC\u65E5"]}[O.season];for(let[n,s]of[["time",i],["weather",t],["season",e]])at(n+"-icon").textContent=s[0],at(n+"-label").textContent=s[1]}function su(i,t){O[i]=t[(t.indexOf(O[i])+1)%t.length],tt.applyEnvironment(),ae.update(O.sound,O.weather,O.time),ap(),fn(),ae.play("select")}function yr(i){Ei(),at("modal-content").innerHTML=i,Le("modal"),tt.controls.enabled=!1}function Po(){Le("modal",!1),tt.controls.enabled=!0}function lp(){yr(`<div class="modal-kicker">LITTLE MOMENTS / BIG FEELINGS</div><h2>\u628A\u65E5\u5B50\uFF0C\u5199\u6210\u559C\u6B22\u7684\u6837\u5B50\u3002</h2><p class="modal-subtitle">\u6CA1\u6709\u5012\u8BA1\u65F6\uFF0C\u4E5F\u6CA1\u6709\u5FC5\u987B\u5B8C\u6210\u7684\u4EFB\u52A1\u3002\u6BCF\u4E00\u679A\u7075\u611F\u661F\uFF0C\u90FD\u662F\u5C0F\u5C4B\u6162\u6162\u6210\u4E3A\u5BB6\u7684\u8BB0\u5F55\u3002</p><div class="journal-total"><span>${O.claimed.length} / ${Sr.length} \u7BC7\u5C0F\u8BB0\u5DF2\u6536\u85CF</span><b>\u2727 ${O.stars}</b></div>${Sr.map(i=>{let t=Math.min(i.target,ep(i)),e=O.claimed.includes(i.id),n=t>=i.target;return`<div class="quest-row"><div class="quest-symbol">${i.icon}</div><div class="quest-body"><b>${i.title}</b><p>${i.description} ${t} / ${i.target}</p><div class="quest-track"><i style="width:${t/i.target*100}%"></i></div></div>${e?'<span class="claimed">\u5DF2\u6536\u85CF \u2713</span>':`<button data-claim="${i.id}" class="${n?"ready":""}" ${n?"":"disabled"}>${n?"\u6536\u85CF":"\u8FDB\u884C\u4E2D"} \u2727${i.reward}</button>`}</div>`}).join("")}`)}function zv(){yr('<div class="modal-kicker">A GUIDE TO SLOW LIVING</div><h2>\u6CA1\u6709\u6807\u51C6\u7B54\u6848\uFF0C\u559C\u6B22\u5C31\u597D\u3002</h2><p class="modal-subtitle">74 \u79CD\u5BB6\u5177\u5168\u90E8\u81EA\u7531\u4F7F\u7528\u3002\u516D\u5957\u5B8C\u6574\u623F\u578B\u3001\u6700\u591A\u56DB\u5C42\uFF0C\u628A\u559C\u6B22\u7684\u65E5\u5B50\u88C5\u8FDB\u4E00\u6574\u680B\u5BB6\u3002</p><div class="help-grid"><div><b>\u6311\u9009\u4E0E\u6446\u653E</b><p>\u70B9\u51FB\u53F3\u4FA7\u5BB6\u5177\uFF0C\u518D\u70B9\u51FB\u5730\u9762\u653E\u4E0B\u3002\u4E5F\u53EF\u4EE5\u628A\u5BB6\u5177\u5361\u7247\u76F4\u63A5\u62D6\u8FDB\u573A\u666F\u3002\u7EFF\u8272\u8868\u793A\u53EF\u4EE5\u653E\u7F6E\uFF0C\u6696\u7EA2\u8272\u8868\u793A\u4F4D\u7F6E\u88AB\u5360\u7528\u3002</p></div><div><b>\u79FB\u52A8\u4E0E\u6362\u8272</b><p>\u70B9\u51FB\u5DF2\u6709\u5BB6\u5177\uFF0C\u518D\u62D6\u52A8\u79FB\u52A8\u3002\u9009\u4E2D\u540E\u53EF\u6362\u8272\u3001\u65CB\u8F6C\u3001\u590D\u5236\u6216\u6536\u8D77\u3002\u5C0F\u7269\u53EF\u4EE5\u653E\u5728\u684C\u5B50\u3001\u67DC\u5B50\u7B49\u53F0\u9762\u4E0A\uFF0C\u79FB\u52A8\u53F0\u9762\u4F1A\u4E00\u8D77\u5E26\u8D70\u5C0F\u7269\u3002</p></div><div><b>\u4EB2\u624B\u753B\u4E00\u95F4\u5BB6</b><p>\u5728\u300C\u623F\u5C4B\u8BBE\u8BA1\u300D\u4E2D\u6269\u5EFA\u5730\u677F\u3001\u6DFB\u52A0\u9694\u5899\u3001\u95E8\u6D1E\u4E0E\u7A97\u6237\u3002\u70B9\u51FB\u6216\u62D6\u52A8\u5730\u677F\u94FA\u6750\u8D28\u3002\u900F\u89C6\u5899\u80FD\u81EA\u52A8\u6536\u8D77\u9762\u524D\u7684\u5916\u5899\u3002</p></div><div><b>\u518D\u76D6\u4E00\u5C42\uFF0C\u6216\u8005\u4E00\u5EA7\u82B1\u56ED</b><p>\u5DE6\u4FA7\u70B9\u697C\u5C42\u8FDB\u5165\u7F16\u8F91\uFF1B\u2302 \u770B\u6574\u680B\u5916\u89C2\uFF0C\u25A4 \u5206\u5C42\u5C55\u5F00\u3002\u5728\u300C\u6574\u680B\u8BBE\u8BA1\u300D\u6DFB\u52A0\u6216\u590D\u5236\u697C\u5C42\u3001\u5F00\u8F9F\u5C4B\u9876\u82B1\u56ED\u3001\u5207\u6362\u516D\u79CD\u98CE\u683C\u4E0E\u4E94\u79CD\u5C4B\u9876\u3002\u697C\u68AF\u5728\u4E0B\u4E00\u5C42\u6446\u653E\uFF0C\u81EA\u52A8\u7559\u51FA\u6D1E\u53E3\u3002</p></div><div><b>\u628A\u5BB6\u5177\u642C\u4E0A\u697C</b><p>\u9009\u4E2D\u5BB6\u5177\uFF0C\u7528\u8BE6\u60C5\u91CC\u7684\u697C\u5C42\u83DC\u5355\u642C\u5230\u53E6\u4E00\u5C42\u3002\u53F0\u9762\u4E0A\u7684\u5C0F\u7269\u4F1A\u4E00\u8D77\u642C\u5BB6\u3002\u8BBE\u8BA1\u5B58\u6863\u6709\u516D\u4E2A\u6536\u85CF\u4F4D\u7F6E\uFF0C\u53EF\u4EE5\u5B58\u4E0B\u4E0D\u540C\u7684\u5BB6\uFF0C\u518D\u5BFC\u51FA JSON \u5907\u4EFD\u3002</p></div><div><b>\u770B\u770B\u4E0D\u540C\u7684\u89D2\u5EA6</b><p>\u9F20\u6807\u53F3\u952E\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u4E2D\u952E\u62D6\u52A8\u5E73\u79FB\u3002\u89E6\u6478\u5C4F\u5355\u6307\u7A7A\u767D\u5904\u8F6C\u52A8\u3001\u53CC\u6307\u7F29\u653E\u3002\u5DE5\u5177\u680F\u7684\u5F52\u4F4D\u53EF\u6062\u590D\u6700\u4F73\u89C6\u89D2\u3002</p></div><div><b>\u8BA9\u751F\u6D3B\u52A8\u8D77\u6765</b><p>\u9009\u4E2D\u706F\u3001\u62BD\u5C49\u3001\u8863\u6A71\u3001\u94A2\u7434\u7B49\u5BB6\u5177\u53EF\u4EE5\u4E92\u52A8\u3002\u79CB\u5343\u4F1A\u8F7B\u6446\uFF0C\u58C1\u7089\u4F1A\u71C3\u8D77\uFF0C\u55B7\u6CC9\u6CDB\u8D77\u6D9F\u6F2A\uFF0C\u6D17\u8863\u673A\u4E0E\u5531\u7247\u673A\u4F1A\u8F6C\u52A8\u3002\u5976\u7CD6\u4F1A\u6CBF\u697C\u68AF\u63A2\u7D22\u6BCF\u4E00\u5C42\u3002</p></div><div><b>\u952E\u76D8\u5C0F\u5E2E\u624B</b><p>R \u65CB\u8F6C\u5BB6\u5177\uFF0CDelete \u6536\u8D77\uFF0CCtrl+D \u590D\u5236\uFF0CCtrl+Z \u64A4\u9500\uFF0CCtrl+Shift+Z / Ctrl+Y \u91CD\u505A\u3002PageUp / PageDown \u6362\u697C\u5C42\uFF0CG \u7F51\u683C\uFF0CQ/E \u8F6C\u89C6\u89D2\uFF0CESC \u53D6\u6D88\u3002</p></div></div><p class="warning-note">\u81EA\u52A8\u5B58\u6863\u4E0E\u6536\u85CF\u4F4D\u7F6E\u4FDD\u5B58\u5728\u4F60\u7684\u8D26\u53F7\u4E2D\uFF0C\u5EFA\u8BAE\u5B9A\u671F\u5BFC\u51FA\u8BBE\u8BA1\u5907\u4EFD\u3002\u5730\u677F\u4EE5 1 \u7C73\u4E3A\u5355\u4F4D\uFF0C\u5BB6\u5177\u4EE5 0.25 \u7C73\u5438\u9644\u3002</p>')}function kv(){window.DollCottage.readonly||li.presets()}function cp(){yr(`<div class="modal-kicker">KEEP YOUR LITTLE WORLD</div><h2>\u628A\u559C\u6B22\u7684\u8BBE\u8BA1\uFF0C\u597D\u597D\u6536\u85CF\u3002</h2><p class="modal-subtitle">\u5F53\u524D\u5C0F\u5C4B\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5230\u4F60\u7684\u8D26\u53F7\u3002\u5BFC\u51FA\u6587\u4EF6\u53EF\u4EE5\u5907\u4EFD\u3001\u5206\u4EAB\uFF0C\u6216\u5728\u53E6\u4E00\u53F0\u7535\u8111\u7EE7\u7EED\u8BBE\u8BA1\u3002</p><div class="save-actions"><button id="export-design"><span>\u21E9</span>\u5BFC\u51FA\u5C0F\u5C4B\u8BBE\u8BA1<small>\u53EF\u518D\u6B21\u5BFC\u5165\u7684 JSON \u6587\u4EF6</small></button><button id="import-design"><span>\u21E7</span>\u5BFC\u5165\u5DF2\u6709\u8BBE\u8BA1<small>\u4F1A\u66FF\u6362\u5F53\u524D\u623F\u95F4\u5E03\u5C40</small></button></div><p class="warning-note">\u7167\u7247\u4FDD\u5B58\u5728\u4F60\u7684\u8D26\u53F7\u76F8\u518C\uFF0C\u4E5F\u53EF\u4E0B\u8F7D\u5230\u5F53\u524D\u8BBE\u5907\u3002</p>${li.slotsHTML()}`),li.wireSlots(),at("export-design").onclick=Vv,at("import-design").onclick=()=>at("import-input").click()}function Gv(i,t){let e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(e),5e3)}function Vv(){oc(),Gv(new Blob([JSON.stringify(O,null,2)],{type:"application/json"}),O.name+".json"),ge("\u5C0F\u5C4B\u8BBE\u8BA1\u5DF2\u5BFC\u51FA\uFF0C\u8BB0\u5F97\u6536\u597D\u8FD9\u4EFD\u5907\u4EFD\u3002"),ae.play("select")}function Hv(){yr(`<div class="modal-kicker">SOUNDS OF YOUR SANCTUARY</div><h2>\u542C\u89C1\uFF0C\u4E00\u70B9\u70B9\u5B89\u9759\u3002</h2><p class="modal-subtitle">\u98CE\u58F0\u3001\u9E1F\u9E23\u3001\u96E8\u58F0\u548C\u751F\u6D3B\u91CC\u7684\u5C0F\u5C0F\u56DE\u5E94\u3002</p><label class="settings-row">\u5B89\u9759\u6A21\u5F0F<input id="sound-muted" type="checkbox" ${O.sound.muted?"checked":""}></label><label class="settings-row">\u81EA\u7136\u6C1B\u56F4<input id="sound-ambience" type="range" min="0" max="1" step=".01" value="${O.sound.ambience}"></label><label class="settings-row">\u4E92\u52A8\u97F3\u6548<input id="sound-effects" type="range" min="0" max="1" step=".01" value="${O.sound.effects}"></label><label class="settings-row">\u67D4\u548C\u9634\u5F71<input id="shadow-setting" type="checkbox" ${tt.renderer.shadowMap.enabled?"checked":""}></label><p class="warning-note">\u5982\u679C\u8BBE\u5907\u8FD0\u884C\u5403\u529B\uFF0C\u53EF\u4EE5\u5173\u95ED\u67D4\u548C\u9634\u5F71\u3002\u6240\u6709\u7F8E\u672F\u6A21\u578B\u4E0E\u58F0\u97F3\u5747\u5728\u672C\u5730\u751F\u6210\uFF0C\u4E0D\u4F9D\u8D56\u5728\u7EBF\u670D\u52A1\u3002</p>`)}function ru(i=!0){Ei(),ys(null),Do=i,document.body.classList.toggle("photo-active",i),Le("photo-mode",i),tt.photo=i,tt.grid.visible=!i&&tt.gridOn&&O.viewMode==="edit",at("photo-name").textContent=O.name,tt.resize(),i&&ge("\u6362\u4E2A\u89D2\u5EA6\uFF0C\u7559\u4E0B\u5C5E\u4E8E\u4F60\u7684\u8FD9\u4E00\u523B\u3002")}async function Wv(){at("photo-save").disabled=!0;try{await new Promise(requestAnimationFrame),tt.renderer.render(tt.world,tt.camera);let i=document.createElement("canvas"),t=tt.canvas;i.width=t.width,i.height=t.height;let e=i.getContext("2d");e.drawImage(t,0,0);let n=i.width/1400;e.fillStyle="rgba(250,250,239,.88)",e.fillRect(30*n,i.height-97*n,440*n,65*n),e.fillStyle="#607850",e.font=`${24*n}px Microsoft YaHei`,e.fillText("\u2767 "+O.name,48*n,i.height-61*n),e.fillStyle="#93a37c",e.font=`${9*n}px Georgia`,e.fillText("MOSS & LIGHT / MAKE ROOM FOR YOURSELF",49*n,i.height-42*n);let s=i.toDataURL("image/png");await window.DollCottage.photo(s,O.name),ge("\u7167\u7247\u5DF2\u4FDD\u5B58\u5230\u4F60\u7684\u8D26\u53F7\u76F8\u518C\u3002"),O.photos++,fn(),ae.play("camera"),tt.sparkle(tt.cat.position.x,.5,tt.cat.position.z)}catch(i){ge("\u7167\u7247\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u4EE5\u7A0D\u540E\u91CD\u8BD5\uFF1A"+i.message,!0)}finally{at("photo-save").disabled=!1}}function Xv(i){if(window.DollCottage.readonly)return;let t=Sr.find(e=>e.id===i);!t||O.claimed.includes(i)||ep(t)<t.target||(O.claimed.push(i),O.stars+=t.reward,fn(),Zi(),lp(),ae.play("reward"),ge("\u6536\u85CF\u4E86\u4E00\u7BC7\u5C0F\u8BB0 \xB7 \u7075\u611F\u661F +"+t.reward))}function ou(i=1){let t=tt.camera.position.clone().sub(tt.controls.target),e=i*Math.PI/4,n=t.x,s=t.z;t.x=n*Math.cos(e)+s*Math.sin(e),t.z=-n*Math.sin(e)+s*Math.cos(e),tt.camera.position.copy(tt.controls.target).add(t),tt.controls.update(),ae.play("select")}function Yv(){at("brand").onclick=e=>{e.preventDefault(),tt.resetView()},at("project-name").addEventListener("change",()=>{let e=bn();O.name=at("project-name").value.trim()||"\u6211\u7684\u5C0F\u5C0F\u4E16\u754C",ac(e),fn()}),at("search-input").oninput=cc,at("categories").onclick=e=>{let n=e.target.closest("[data-category]");n&&(nc=n.dataset.category,cc())},at("catalog-grid").onclick=e=>{if(cu)return;let n=e.target.closest("[data-item]");n&&hc(n.dataset.item)},at("catalog-grid").addEventListener("pointerdown",e=>{let n=e.target.closest("[data-item]");n&&e.pointerType==="mouse"&&(ai={type:n.dataset.item,x:e.clientX,y:e.clientY,active:!1})}),document.querySelectorAll("[data-panel]").forEach(e=>e.onclick=()=>np(e.dataset.panel)),at("build-tools").onclick=e=>{let n=e.target.closest("[data-build]");n&&(Io(n.dataset.build),document.body.classList.remove("catalog-open"))},at("floor-materials").onclick=e=>{let n=e.target.closest("[data-floor]");n&&(Lo=n.dataset.floor,Io("floor-paint"),vr(),document.body.classList.remove("catalog-open"))},at("wall-colors").onclick=e=>{let n=e.target.closest("[data-wallcolor]");if(n){let s=bn();O.wallColor=n.dataset.wallcolor,Ji(s),vr(),ae.play("select")}},at("inspector").onclick=e=>{let n=e.target.closest("[data-color]"),s=e.target.closest("[data-action]");if(n){let r=O.items.find(o=>o.id===Ee);if(r){let o=bn();r.color=n.dataset.color,r.customColor=!0,Ji(o),tt.setSelection(r),ae.play("select")}}s&&{rotate:Kf,duplicate:Qf,delete:jf,interact:Uv}[s.dataset.action]?.()},at("inspector").addEventListener("change",e=>{e.target.id==="move-level"&&e.target.value!==""&&Nv(+e.target.value)}),at("select-tool").onclick=()=>Io("select"),at("grid-btn").onclick=()=>{tt.setGrid(!tt.gridOn),at("grid-btn").classList.toggle("active",tt.gridOn)},at("walls-btn").onclick=()=>{tt.cutaway=!tt.cutaway,tt.buildWalls(),at("walls-btn").classList.toggle("active",tt.cutaway)},at("undo-btn").onclick=()=>ec(),at("redo-btn").onclick=()=>ec(!0),at("rotate-view-btn").onclick=()=>ou(),at("zoom-in-btn").onclick=()=>{tt.camera.zoom=$f(tt.camera.zoom*1.15,.55,2.3),tt.camera.updateProjectionMatrix()},at("zoom-out-btn").onclick=()=>{tt.camera.zoom=$f(tt.camera.zoom/1.15,.55,2.3),tt.camera.updateProjectionMatrix()},at("reset-view-btn").onclick=()=>tt.resetView(),at("time-btn").onclick=()=>su("time",["afternoon","evening","night"]),at("weather-btn").onclick=()=>su("weather",["sunny","rain","cloudy"]),at("season-btn").onclick=()=>su("season",["spring","summer","autumn","winter"]),at("pet-btn").onclick=()=>uc(),at("new-btn").onclick=kv,at("save-btn").onclick=cp,at("help-btn").onclick=zv,at("journal-btn").onclick=lp,at("sound-btn").onclick=Hv,at("photo-btn").onclick=()=>ru(),at("photo-exit").onclick=()=>ru(!1),at("photo-save").onclick=Wv,at("modal-close").onclick=Po,at("modal").addEventListener("pointerdown",e=>{e.target===at("modal")&&Po()}),at("modal-content").onclick=e=>{let n=e.target.closest("[data-claim]");n&&Xv(n.dataset.claim)},at("modal-content").addEventListener("input",e=>{if(e.target.id.startsWith("sound-")){let n=e.target.id.replace("sound-","");O.sound[n]=e.target.type==="checkbox"?e.target.checked:+e.target.value,ae.update(O.sound,O.weather,O.time),fn()}e.target.id==="shadow-setting"&&(tt.renderer.shadowMap.enabled=e.target.checked)}),at("import-input").onchange=async e=>{let n=e.target.files[0];if(n){try{if(n.size>2e6)throw Error("\u8BBE\u8BA1\u6587\u4EF6\u8D85\u8FC7 2MB");let s=uu(JSON.parse(await n.text())),r=bn(),o={stars:O.stars,claimed:O.claimed,pets:O.pets,photos:O.photos,sound:O.sound,tipSeen:!0};O=jn({...s,...o}),ac(r),Ee=null,tt.load(O,!0),Zi(),Ms(),fn(),Po(),ge("\u719F\u6089\u7684\u5C0F\u4E16\u754C\uFF0C\u5DF2\u7ECF\u56DE\u6765\u4E86\u3002")}catch(s){ge("\u6CA1\u6709\u5BFC\u5165\u8FD9\u4EFD\u6587\u4EF6\uFF1A"+s.message,!0)}e.target.value=""}};let i=["\u628A\u843D\u5730\u706F\u653E\u5728\u9605\u8BFB\u6905\u65C1\uFF0C\u7559\u4E00\u4E2A\u53EA\u5C5E\u4E8E\u81EA\u5DF1\u7684\u5B89\u9759\u89D2\u843D\u3002","\u628A\u5C0F\u76C6\u683D\u653E\u5728\u4E66\u684C\u6216\u8FB9\u67DC\u4E0A\uFF0C\u7EFF\u610F\u4E5F\u53EF\u4EE5\u6709\u9AD8\u4F4E\u5C42\u6B21\u3002","\u8BD5\u8BD5\u628A\u65F6\u95F4\u5207\u5230\u591C\u665A\uFF0C\u518D\u70B9\u4EAE\u4E00\u76CF\u5E8A\u5934\u706F\u3002","\u5730\u6BEF\u53EF\u4EE5\u94FA\u5728\u5BB6\u5177\u4E0B\u9762\uFF0C\u5E2E\u4E0D\u540C\u7684\u89D2\u843D\u627E\u5230\u81EA\u5DF1\u7684\u8FB9\u754C\u3002","\u5728\u300C\u623F\u5C4B\u8BBE\u8BA1\u300D\u91CC\u6269\u5EFA\u51E0\u683C\u5730\u677F\uFF0C\u4E3A\u751F\u6D3B\u591A\u7559\u4E00\u70B9\u7A7A\u95F4\u3002","\u9694\u5899\u548C\u95E8\u6D1E\u53EF\u4EE5\u5206\u9694\u5367\u5BA4\u4E0E\u8D77\u5C45\u5BA4\uFF0C\u8BD5\u7740\u753B\u4E00\u4E2A\u65B0\u7684\u6237\u578B\u5427\u3002","\u5728\u300C\u6574\u680B\u8BBE\u8BA1\u300D\u5F00\u8F9F\u5C4B\u9876\u82B1\u56ED\uFF0C\u8BA9\u4E0B\u5348\u8336\u79BB\u5929\u7A7A\u8FD1\u4E00\u70B9\u3002","\u8BD5\u8BD5\u5DE6\u4FA7\u7684\u5206\u5C42\u89C6\u56FE\uFF0C\u4E00\u773C\u770B\u770B\u6574\u680B\u5BB6\u7684\u751F\u6D3B\u3002","\u53BB\u5EAD\u9662\u5C0F\u96C6\u4E2D\u627E\u4E00\u5EA7\u79CB\u5343\uFF0C\u9009\u4E2D\u540E\u8F7B\u8F7B\u6447\u8D77\u6765\u3002","\u628A\u5C0F\u5C4B\u5B58\u8FDB\u516D\u4E2A\u6536\u85CF\u4F4D\uFF0C\u66FF\u6BCF\u4E00\u79CD\u559C\u6B22\u7559\u4E00\u6247\u95E8\u3002"];at("random-tip").onclick=()=>ge(i[Math.floor(Math.random()*i.length)]);let t=()=>{O.tipSeen=!0,Le("welcome-tip",!1),fn()};at("dismiss-tip").onclick=t,at("tip-close").onclick=t,at("mobile-catalog").onclick=()=>document.body.classList.add("catalog-open"),at("catalog-close").onclick=()=>document.body.classList.remove("catalog-open"),tt.canvas.addEventListener("pointerdown",Bv),document.addEventListener("pointermove",Fv),document.addEventListener("pointerup",tp),document.addEventListener("pointercancel",tp),tt.canvas.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("keydown",e=>{if(!(window.DollCottage.readonly&&!["PageUp","PageDown","KeyQ","KeyE","Escape"].includes(e.code))&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)){if(e.code==="Escape"){if(!at("modal").classList.contains("hidden"))Po();else if(Do)ru(!1);else{if(de){let n=O.items.find(s=>s.id===de.id);if(n){tt.updateItem(n);for(let s of O.items.filter(r=>r.supportId===n.id))tt.updateItem(s)}de=null,vs=!1,tt.controls.enabled=!0}Ei(),Io("select"),ys(null),document.body.classList.remove("catalog-open")}return}if(at("modal").classList.contains("hidden")){if((e.ctrlKey||e.metaKey)&&e.code==="KeyZ"){e.preventDefault(),ec(e.shiftKey);return}if((e.ctrlKey||e.metaKey)&&e.code==="KeyY"){e.preventDefault(),ec(!0);return}if((e.ctrlKey||e.metaKey)&&e.code==="KeyD"){e.preventDefault(),Qf();return}e.code==="PageUp"&&(e.preventDefault(),li.switchLevel(Math.min(O.levels.length-1,O.activeLevel+1))),e.code==="PageDown"&&(e.preventDefault(),li.switchLevel(Math.max(0,O.activeLevel-1))),e.code==="KeyR"&&Kf(),(e.code==="Delete"||e.code==="Backspace")&&(e.preventDefault(),jf()),e.code==="KeyG"&&at("grid-btn").click(),e.code==="KeyV"&&Io("select"),e.code==="KeyQ"&&ou(-1),e.code==="KeyE"&&ou(1),e.code==="Space"&&(e.preventDefault(),tt.controls.mouseButtons.LEFT=2)}}}),document.addEventListener("keyup",e=>{e.code==="Space"&&(tt.controls.mouseButtons.LEFT=null)}),document.addEventListener("pointerdown",()=>{ae.start(),ae.update(O.sound,O.weather,O.time)},{once:!0}),addEventListener("pagehide",oc),document.addEventListener("visibilitychange",()=>{document.hidden&&oc()})}function qv(){let i={version:"2.0.0",getState:()=>_r({design:{...O,items:O.items,floors:O.floors,edges:O.edges,wallColor:O.wallColor},selected:Ee,tool:ve,placing:Mn,history:$i.length,future:xr.length,comfort:du(),ready:lu,photoMode:Do,cat:{x:tt.cat.position.x,y:tt.cat.position.y,level:tt.catLevel,z:tt.cat.position.z,mode:tt.catMode}}),getScreenPosition:(t,e,n)=>tt.project(t,e,n),runSelfTests:()=>{let t=[];O.floors.length||t.push("no floor"),new Set(O.items.map(e=>e.id)).size!==O.items.length&&t.push("duplicate IDs");for(let e of O.items)(!Number.isFinite(e.x)||!Number.isFinite(e.z))&&t.push("invalid item position");for(let e of O.items)e.supportId&&!O.items.some(n=>n.id===e.supportId)&&t.push("missing support");for(let e of O.levels)e.floors.length||t.push("empty level");return{passed:!t.length,issues:t,stairs:tt.stairConnections?.length||0,models:tt.itemGroups.size,drawCalls:tt.renderer.info.render.calls}}};window.__cottage=Object.freeze(i),qf(),window.DollCottage.ready({getState:()=>_r(O),pet:t=>uc(!!t),applyPet:qf})}async function $v(){try{let e=function(r){if(document.hidden||window.DollCottage.active===!1){i=0,requestAnimationFrame(e);return}let o=Math.min(i?(r-i)/1e3:1/60,.06);i=r,tt.update(o),t+=o,t>.5&&(at("cat-status").textContent="\u2667 "+(window.DollCottage.pet?.name||"\u5976\u7CD6")+tt.catMode,t=0),requestAnimationFrame(e)};tt=new Ql(at("scene")),tt.load(O,!0),li=new Fo({state:()=>O,scene:()=>tt,snapshot:bn,commit:Ji,validate:Ti,refresh:Zi,save:fn,cancel:Ei,select:ys,toast:ge,audio:r=>ae.play(r),beginPlacement:hc,modal:yr,closeModal:Po,saveModal:cp,parse:uu,replace:r=>{O=jn(r),$i=[],xr=[],Ee=null,ve="select",Ei(),tt.load(O,!0),Zi(),Ms(),lc(),vr(),fn()}}),ae.update(O.sound,O.weather,O.time),Yv(),cc(),vr(),Zi(),np(O.viewMode==="edit"?"furniture":"house"),lc(),Le("welcome-tip",!O.tipSeen);let i=0,t=0;requestAnimationFrame(e),qv();let n=0,s=()=>{lu=!0,at("loading").style.opacity="0",setTimeout(()=>Le("loading",!1),700)};for(let r of br){await new Promise(o=>setTimeout(o,20));try{rc.set(r.id,tt.thumbnail(r.id,r.color)),document.querySelectorAll(`[data-thumb="${r.id}"]`).forEach(o=>o.src=rc.get(r.id))}catch(o){console.info("Thumbnail:",r.id,o.message)}n++,n===8&&s()}lu||s()}catch(i){console.error(i),Le("loading",!1),Le("fatal"),at("fatal-message").textContent="\u8BF7\u7528\u8F83\u65B0\u7684 Chrome \u6216 Edge \u6253\u5F00\uFF0C\u5E76\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u542F\u7528\u56FE\u5F62\u52A0\u901F\u3002\u9519\u8BEF\u4FE1\u606F\uFF1A"+i.message}}$v();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
