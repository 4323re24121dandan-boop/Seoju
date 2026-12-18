/* All coordinates, distances and connections are synthetic. Place labels are sourced from official campus map, and the station name. */
(function(root){'use strict';
const nodes={
 station:{name:'동대입구역 (시연)',short:'동대입구역',x:110,y:416,kind:'start'},
 gate:{name:'혜화문 (시연)',short:'혜화문',x:110,y:314,kind:'gate'},
 plaza:{name:'팔정도 (시연)',short:'팔정도',x:330,y:220,kind:'plaza'},
 library:{name:'중앙도서관 (시연)',short:'중앙도서관',x:330,y:75,kind:'building'},
 won:{name:'원흥관 (시연)',short:'원흥관',x:330,y:380,kind:'building'},
 engineering:{name:'신공학관 (시연)',short:'신공학관',x:560,y:380,kind:'building',floor:1},
 engineering3:{name:'신공학관 가상 3층',short:'가상 3층',x:560,y:220,kind:'floor',floor:3},
 bridge:{name:'가상 연결 통로',short:'가상 연결 통로',x:560,y:75,kind:'bridge'},
 main:{name:'본관 (시연)',short:'본관',x:110,y:75,kind:'building'},
 union:{name:'학생회관 (시연)',short:'학생회관',x:680,y:310,kind:'building'},
 hye:{name:'혜화관 (시연)',short:'혜화관',x:110,y:220,kind:'building'},
 manhae:{name:'만해광장 (시연)',short:'만해광장',x:680,y:120,kind:'plaza'},
};
const raw=[['station','gate',50,'walk'],['gate','hye',45,'ramp'],['hye','main',70,'stairs'],['hye','plaza',90,'walk'],['gate','won',80,'walk'],['won','engineering',85,'walk'],['won','plaza',70,'walk'],['plaza','library',55,'stairs'],['main','library',80,'walk'],['engineering','engineering3',0,'elevator'],['engineering3','bridge',45,'indoor'],['bridge','library',65,'walk'],['engineering','union',55,'walk'],['union','manhae',80,'road'],['manhae','bridge',55,'walk'],['plaza','engineering3',100,'road']];
const edges=raw.map(([from,to,distance,type],i)=>({id:'e'+i,from,to,distance,type,verified:false,source:'synthetic',bidirectional:true}));
const types={walk:'보행로',ramp:'경사로',stairs:'계단',road:'차량 혼용 구간',elevator:'엘리베이터',indoor:'가상 실내 통로'};
const modes=[{id:'short',label:'최단 거리',desc:'이동 거리를 우선합니다.'},{id:'access',label:'접근성 우선',desc:'계단·차도 비용을 높여 탐색합니다.'},{id:'avoid',label:'계단·차도 제외',desc:'계단과 차량 혼용 구간을 제외합니다.'}];
root.VWData={nodes,edges,types,modes};if(typeof module!=='undefined')module.exports=root.VWData;
})(globalThis);
