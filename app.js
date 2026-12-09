(() => {
  'use strict';

  const app = document.getElementById('app');
  const bottomNav = document.getElementById('bottomNav');
  const sheetRoot = document.getElementById('sheet-root');
  const toastRoot = document.getElementById('toast-root');
  const C = { blue:'#6499f8',pink:'#ff758f',mint:'#50cdb4',purple:'#9676e8',orange:'#ffb675',ink:'#283247',grid:'#edf0f5',muted:'#a5adbd' };
  const pageNames = {
    home:'今日',heart:'心率',hrv:'心率变异性',activity:'活动总览',activeCalories:'活动热量',exerciseMinutes:'运动分钟',standHours:'站立小时',steps:'步数',distance:'距离',sleep:'睡眠',oxygen:'血氧饱和度',temperature:'温度',weight:'体重与体成分',diet:'饮食热量',bp:'血压',metrics:'全部指标',sourceSettings:'健康数据授权',deviceManagement:'健康设备管理'
  };
  const icons = {
    back:'<path d="m15 18-6-6 6-6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',right:'<path d="m9 18 6-6-6-6"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',pulse:'<path d="M2 12h4l2.2-5 3.5 10 2.2-5H22"/>',activity:'<circle cx="12" cy="12" r="9"/><path d="M12 3v9l5 3"/>',flame:'<path d="M12 22c4.7 0 8-3.2 8-7.6 0-3.7-2.1-6.3-4.2-8.2.1 2.4-1 4-2.2 4.5C13 6.5 10.6 3.7 8.8 2 9 5.2 7 7.3 5.5 9.1 4.4 10.5 4 12.2 4 14.4 4 18.8 7.3 22 12 22Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',stand:'<circle cx="12" cy="4" r="2"/><path d="M12 7v7m-3-4 3-2 3 2m-3 4-3 7m3-7 3 7"/>',steps:'<path d="M7 3c1.6 0 2.2 1.8 1.8 4.3C8.5 9 7.3 10 5.8 10 3.7 10 3 8.3 3.2 6.6 3.4 4.4 5 3 7 3Zm10 9c2 0 3.7 1.4 3.8 3.6.2 1.7-.5 3.4-2.6 3.4-1.5 0-2.7-1-3-2.7C14.8 13.8 15.4 12 17 12ZM5 14l4 6m7-17-4 7"/>',flag:'<path d="M5 21V4m0 0c5-3 9 3 14 0v11c-5 3-9-3-14 0"/>',sleep:'<path d="M20.7 15.8A8.8 8.8 0 0 1 8.2 3.3 8.9 8.9 0 1 0 20.7 15.8Z"/><path d="M16 3v3m-1.5-1.5h3M20 7v2m-1-1h2"/>',oxygen:'<path d="M12 22c4 0 7-3 7-7 0-5-7-13-7-13S5 10 5 15c0 4 3 7 7 7Z"/><path d="M8.5 15a3.5 3.5 0 0 0 7 0"/>',temp:'<path d="M10 14.3V5a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0Z"/><path d="M12 8v10"/>',weight:'<rect x="4" y="6" width="16" height="14" rx="3"/><path d="M8 6V4h8v2m-4 4v4m-2-2h4"/>',diet:'<path d="M5 3v8a3 3 0 0 0 6 0V3m-3 0v18m11-18c-3 1-4 5-4 9h4V3Zm0 9v9"/>',bp:'<path d="M2 12h4l2.2-5 3.5 10 2.2-5H22"/><circle cx="12" cy="12" r="10"/>',list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01"/>',source:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h7"/>',plus:'<path d="M12 5v14M5 12h14"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',sync:'<path d="M20 7a8 8 0 0 0-14.4-2M4 3v5h5m-5 9a8 8 0 0 0 14.4 2M20 21v-5h-5"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10h.01"/>',home:'<path d="m3 10 9-7 9 7v10H3V10Z"/><path d="M9 20v-7h6v7"/>',filter:'<path d="M4 6h16M7 12h10m-7 6h4"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>'
  };
  const sourceOptions={heart:['24小时心电贴','HELOWIN WATCH H1','苹果健康','华为运动健康','心电卡片'],hrv:['24小时心电贴','HELOWIN WATCH H1','苹果健康','华为运动健康','心电卡片'],activity:['苹果健康','华为运动健康'],activeCalories:['苹果健康','华为运动健康'],exerciseMinutes:['苹果健康','华为运动健康'],standHours:['苹果健康','华为运动健康'],steps:['苹果健康','华为运动健康'],distance:['苹果健康','华为运动健康'],sleep:['HELOWIN WATCH H1','苹果健康','华为运动健康'],oxygen:['苹果健康','华为运动健康'],temperature:['苹果健康','华为运动健康'],weight:['苹果健康','华为运动健康','手动录入'],diet:['苹果健康','手动录入'],bp:['苹果健康','华为运动健康','手动录入']};
  const activityDetails=new Set(['activeCalories','exerciseMinutes','standHours','steps','distance']);
  const platformNames=['苹果健康','华为运动健康'];
  const deviceDefinitions={'24小时心电贴':['heart','hrv'],'HELOWIN WATCH H1':['heart','hrv','sleep'],'心电卡片':['heart','hrv'],'蓝牙血压计':['bp']};
  const instancePriorityRoutes=new Set(['heart','hrv','sleep']);
  function hasDeviceRecords(route,item){
    return item.bound||(route==='sleep'?item.sleepHistory===true:item.history);
  }
  const defaultPriority=['24小时心电贴','HELOWIN WATCH H1','苹果健康','华为运动健康','心电卡片','手动录入','蓝牙血压计'];
  const aggregateRoutes=new Set(['weight','bp']);
  const priorityRoutes=['heart','hrv','activity','sleep','oxygen','temperature','diet'];
  const defaultDeviceIds={'24小时心电贴':'PATCH-24-0316','HELOWIN WATCH H1':'864202600017898','心电卡片':'ECG-0188','蓝牙血压计':'BP-001'};
  function deviceSourceLabel(device){return `${device.name} · ${device.name==='HELOWIN WATCH H1'?'IMEI':'SN'} ${device.id}`;}
  function sourceType(source){return String(source||'').split(' · ')[0];}
  function displaySourceName(source){return sourceType(source);}
  function normalizeLegacyWatchSource(raw){
    const rename=name=>name==='WATCH H1'?'HELOWIN WATCH H1':name;
    if(Array.isArray(raw.priority))raw.priority=raw.priority.map(rename);
    if(Array.isArray(raw.boundDevices))raw.boundDevices=raw.boundDevices.map(rename);
    for(const route of Object.keys(raw.priorities||{}))if(Array.isArray(raw.priorities[route]))raw.priorities[route]=raw.priorities[route].map(rename);
    for(const policy of Object.values(raw.policies||{}))if(policy?.source)policy.source=rename(policy.source);
  }
  function loadSourceSettings(){
    let raw={};
    try{raw=JSON.parse(localStorage.getItem('heartplus.sourceSettings.v3')||localStorage.getItem('heartplus.sourceSettings.v2')||'{}');}catch{}
    normalizeLegacyWatchSource(raw);
    const storedDevices=Array.isArray(raw.boundDevices)?raw.boundDevices.filter(name=>deviceDefinitions[name]):['24小时心电贴','HELOWIN WATCH H1','心电卡片'];
    const legacyDevices=!raw.deviceCatalogVersion&&storedDevices.includes('心电卡片')?[...new Set(['24小时心电贴','HELOWIN WATCH H1',...storedDevices])]:storedDevices;
    const deviceInstances=Array.isArray(raw.deviceInstances)
      ?raw.deviceInstances.filter(item=>item&&deviceDefinitions[item.name]&&item.id).map(item=>({name:item.name,id:String(item.id),bound:item.bound!==false,history:item.history!==false,sleepHistory:item.sleepHistory===true}))
      :legacyDevices.map(name=>({name,id:defaultDeviceIds[name],bound:true,history:true}));
    if(!raw.sourceStatusExamplesVersion&&!deviceInstances.some(item=>!item.bound)){
      let id=864202600017899;
      while(deviceInstances.some(item=>item.name==='HELOWIN WATCH H1'&&item.id===String(id)))id++;
      deviceInstances.push({name:'HELOWIN WATCH H1',id:String(id),bound:false,history:true});
    }
    const boundDevices=[...new Set(deviceInstances.filter(item=>item.bound).map(item=>item.name))];
    const authorized={'苹果健康':raw.authorized?.['苹果健康']!==false,'华为运动健康':raw.authorized?.['华为运动健康']!==false};
    const historicalPlatforms={'苹果健康':raw.historicalPlatforms?.['苹果健康']!==false,'华为运动健康':raw.historicalPlatforms?.['华为运动健康']!==false};
    const legacyPriority=Array.isArray(raw.priority)?raw.priority:defaultPriority,oldHeartDefault=['苹果健康','华为运动健康','心电卡片'],priorities={};
    for(const route of priorityRoutes){
      const isHeartMetric=route==='heart'||route==='hrv';
      const instancePriority=instancePriorityRoutes.has(route);
      const catalog=instancePriority?sourceOptions[route].flatMap(name=>{
        if(platformNames.includes(name))return authorized[name]||historicalPlatforms[name]?[name]:[];
        return deviceInstances.filter(item=>item.name===name&&hasDeviceRecords(route,item)).map(deviceSourceLabel);
      }):[...new Set([...(sourceOptions[route]||[]),...Object.entries(deviceDefinitions).filter(([,routes])=>routes.includes(route)).map(([name])=>name)])];
      const saved=raw.priorities?.[route],legacySource=raw.policies?.[route]?.mode==='specified'?raw.policies[route].source:null;
      const oldDefault=isHeartMetric&&Array.isArray(saved)&&saved.length===oldHeartDefault.length&&saved.every((name,index)=>name===oldHeartDefault[index]);
      const base=oldDefault&&!raw.deviceCatalogVersion?defaultPriority:Array.isArray(saved)?saved:legacySource?[legacySource,...legacyPriority]:legacyPriority;
      const order=route==='sleep'&&!raw.sleepPriorityVersion
        ?[sourceOptions.sleep[0],...(Array.isArray(saved)?saved:sourceOptions.sleep)]
        :base;
      const expanded=order.flatMap(name=>instancePriority&&deviceDefinitions[name]?deviceInstances.filter(item=>item.name===name&&hasDeviceRecords(route,item)).map(deviceSourceLabel):[name]);
      priorities[route]=[...new Set([...expanded.filter(name=>catalog.includes(name)),...catalog])];
      if((isHeartMetric&&!Array.isArray(saved))||(route==='sleep'&&!raw.sleepPriorityVersion)){const active=priorities[route].filter(name=>!deviceInstances.some(item=>deviceSourceLabel(item)===name&&!item.bound)),unbound=priorities[route].filter(name=>deviceInstances.some(item=>deviceSourceLabel(item)===name&&!item.bound));priorities[route]=[...active,...unbound];}
    }
    return {deviceCatalogVersion:3,sourceStatusExamplesVersion:1,sleepPriorityVersion:1,authorized,historicalPlatforms,boundDevices,deviceInstances,priorities};
  }
  const state = { route:'home', ranges:{},periodOffsets:{},activityDateOffset:0,recordLimits:{},expandedRecordGroups:new Set(),temp:'wrist',hrvMetric:null,hrvMetricSource:null,heartAssessmentMetric:'tension',mentalAssessmentMetric:'stress',demoStatus:'normal',stack:[],added:{weight:[],diet:[],bp:[]},latestWeight:null,latestBp:null,extraDiet:0,sourceSheetRoute:null,sourceSettings:loadSourceSettings(),dragPriority:null };

  function icon(name, cls='') { return `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.info}</svg>`; }
  function e(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
  function attr(obj){return encodeURIComponent(JSON.stringify(obj));}
  function saveSourceSettings(){try{localStorage.setItem('heartplus.sourceSettings.v3',JSON.stringify(state.sourceSettings));}catch{}}
  saveSourceSettings();
  function policyRoute(route){return activityDetails.has(route)?'activity':route;}
  function eligibleSources(route){route=policyRoute(route);if(instancePriorityRoutes.has(route))return sourceOptions[route].flatMap(name=>platformNames.includes(name)?state.sourceSettings.authorized[name]||state.sourceSettings.historicalPlatforms[name]?[name]:[]:state.sourceSettings.deviceInstances.filter(item=>item.name===name&&hasDeviceRecords(route,item)).map(deviceSourceLabel));const possible=[...(sourceOptions[route]||[]),...Object.entries(deviceDefinitions).filter(([name,routes])=>routes.includes(route)&&!sourceOptions[route]?.includes(name)).map(([name])=>name)];return possible.filter(name=>platformNames.includes(name)?state.sourceSettings.authorized[name]:name==='手动录入'||state.sourceSettings.boundDevices.includes(name));}
  function orderedSources(route){route=policyRoute(route);const available=eligibleSources(route),order=state.sourceSettings.priorities[route]||defaultPriority;return [...available].sort((a,b)=>order.indexOf(a)-order.indexOf(b));}
  function selectedSource(route=state.route){if(!sourceOptions[route])return '';if(aggregateRoutes.has(route))return eligibleSources(route).length?'全部来源':'';return orderedSources(route)[0]||'';}
  function appendPrioritySource(route,name){
    const order=state.sourceSettings.priorities[route];
    if(!order||order.includes(name))return;
    let position=order.length;
    if(instancePriorityRoutes.has(route))while(position>0&&state.sourceSettings.deviceInstances.some(item=>!item.bound&&deviceSourceLabel(item)===order[position-1]))position--;
    if(route==='sleep'&&!order.some(source=>sourceType(source)==='HELOWIN WATCH H1')&&sourceType(name)==='HELOWIN WATCH H1')position=0;
    order.splice(position,0,name);
  }
  function reorderPriority(route,name,targetName){route=policyRoute(route);const list=state.sourceSettings.priorities[route];if(!list)return;const from=list.indexOf(name),to=list.indexOf(targetName);if(from<0||to<0||from===to)return;list.splice(from,1);list.splice(list.indexOf(targetName)+(from<to?1:0),0,name);saveSourceSettings();render(false);renderSourcePicker();}
  function startPriorityDrag(event){const handle=event.target.closest('[data-priority-drag]');if(!handle||!state.sourceSheetRoute||aggregateRoutes.has(state.sourceSheetRoute))return;const row=handle.closest('.priority-row');state.dragPriority={route:state.sourceSheetRoute,name:handle.dataset.priorityDrag,row,startY:event.clientY,target:null};row?.classList.add('dragging');handle.setPointerCapture?.(event.pointerId);event.preventDefault();}
  function priorityDropTarget(event,drag){const rows=[...(document.querySelectorAll?.('.priority-row')||[])];const row=rows.find(item=>{if(item===drag.row)return false;const box=item.getBoundingClientRect();return event.clientY>=box.top&&event.clientY<=box.bottom;});return row||document.elementFromPoint(event.clientX,event.clientY)?.closest('.priority-row');}
  function movePriorityDrag(event){const drag=state.dragPriority;if(!drag)return;drag.row.style.transform=`translateY(${event.clientY-drag.startY}px)`;drag.target?.classList.remove('drop-target');const target=priorityDropTarget(event,drag);drag.target=target&&target.dataset.priorityName!==drag.name?target:null;drag.target?.classList.add('drop-target');event.preventDefault();}
  function endPriorityDrag(event){const drag=state.dragPriority;if(!drag)return;const target=priorityDropTarget(event,drag)||drag.target;drag.row?.classList.remove('dragging');drag.row.style.transform='';drag.target?.classList.remove('drop-target');state.dragPriority=null;if(target?.dataset.priorityName&&target.dataset.priorityName!==drag.name)reorderPriority(drag.route,drag.name,target.dataset.priorityName);}
  function setPlatformAuthorization(name,authorized){if(!platformNames.includes(name))return;state.sourceSettings.authorized[name]=authorized;if(authorized){state.sourceSettings.historicalPlatforms[name]=true;for(const route of instancePriorityRoutes)appendPrioritySource(route,name);}saveSourceSettings();closeSheet();render(false);}
  function setDeviceBound(id,bound){
    const item=state.sourceSettings.deviceInstances.find(device=>device.id===id);
    if(!item)return;
    const label=deviceSourceLabel(item);
    if(item.name==='HELOWIN WATCH H1'&&(item.bound||bound))item.sleepHistory=true;
    item.bound=bound;
    if(bound&&item.name==='HELOWIN WATCH H1')appendPrioritySource('sleep',label);
    if(!bound){
      item.history=true;
      for(const route of deviceDefinitions[item.name]){
        const order=state.sourceSettings.priorities[route];
        if(!order)continue;
        const index=order.indexOf(label);
        if(index>=0){order.splice(index,1);order.push(label);}
      }
    }
    state.sourceSettings.boundDevices=[...new Set(state.sourceSettings.deviceInstances.filter(device=>device.bound).map(device=>device.name))];
    saveSourceSettings();closeSheet();render(false);
  }
  function emptyRecords(){return '<div class="surface module-empty">--</div>';}
  function blankChart(title,opts={}){const labels=opts.labels||mockLabels(currentRange());return chartCard(title,chart(Array(labels.length).fill(null),{kind:opts.kind||'scatter',labels,min:opts.min??0,max:opts.max??100,unit:opts.unit||'',color:opts.color||C.blue,aria:title,source:selectedSource(),referenceRanges:opts.referenceRanges||opts.referenceRange}));}
  function currentRange(){return state.ranges[state.route] || ({activity:'week',temperature:'week',weight:'month',diet:'day',sleep:'day'}[state.route]||'day');}
  function setRange(range){state.ranges[state.route]=range;render(false);}
  function periodOffset(route=state.route,range=currentRange()){return state.periodOffsets[route]?.[range]||0;}
  function setPeriodStep(step){const route=state.route,range=currentRange(),next=Math.min(0,periodOffset(route,range)+step);state.periodOffsets[route]??={};state.periodOffsets[route][range]=next;render(false);}
  function resetPeriod(){const route=state.route,range=currentRange();state.periodOffsets[route]??={};state.periodOffsets[route][range]=0;render(false);}
  function periodBounds(range=currentRange(),route=state.route){const now=new Date(),offset=periodOffset(route,range),start=new Date(now.getFullYear(),now.getMonth(),now.getDate()),end=new Date(start);if(range==='day'){start.setDate(start.getDate()+offset);end.setTime(start.getTime());end.setDate(end.getDate()+1);}else if(range==='week'){start.setDate(start.getDate()-((start.getDay()+6)%7)+offset*7);end.setTime(start.getTime());end.setDate(end.getDate()+7);}else if(range==='month'){start.setDate(1);start.setMonth(start.getMonth()+offset);end.setTime(start.getTime());end.setMonth(end.getMonth()+1);}else{start.setMonth(0,1);start.setFullYear(start.getFullYear()+offset);end.setTime(start.getTime());end.setFullYear(end.getFullYear()+1);}return {start,end};}
  function calendarDay(date){return `${date.getMonth()+1}月${date.getDate()}日`;}
  function periodLabel(range=currentRange()){const {start,end}=periodBounds(range);if(range==='day')return calendarDay(start);if(range==='week'){const last=new Date(end);last.setDate(last.getDate()-1);return `${calendarDay(start)}—${calendarDay(last)}`;}if(range==='month')return `${start.getFullYear()}年${start.getMonth()+1}月`;return `${start.getFullYear()}年`;}
  function periodNavigation(){const range=currentRange(),offset=periodOffset(),back={day:'回今天',week:'回本周',month:'回本月',year:'回今年'}[range];return `<div class="period-navigation"><button class="period-arrow" data-period-step="-1" aria-label="上一${{day:'日',week:'周',month:'月',year:'年'}[range]}">${icon('back')}</button><strong>${e(periodLabel(range))}</strong><span class="period-nav-end">${offset<0?`<button class="period-reset" data-action="period-reset">${back}</button>`:''}<button class="period-arrow" data-period-step="1" aria-label="下一${{day:'日',week:'周',month:'月',year:'年'}[range]}" ${offset===0?'disabled':''}>${icon('right')}</button></span></div>`;}
  function navigate(route){if(!pageNames[route])return;if(state.route==='activity'&&activityDetails.has(route)){const selected=activityDate(),now=new Date(),selectedWeek=new Date(selected),currentWeek=new Date(now);selectedWeek.setDate(selectedWeek.getDate()-((selectedWeek.getDay()+6)%7));currentWeek.setDate(currentWeek.getDate()-((currentWeek.getDay()+6)%7));state.ranges[route]='day';state.periodOffsets[route]={day:state.activityDateOffset,week:Math.round((selectedWeek-currentWeek)/604800000),month:(selected.getFullYear()-now.getFullYear())*12+selected.getMonth()-now.getMonth(),year:selected.getFullYear()-now.getFullYear()};}closeSheet();if(state.route!==route)state.stack.push(state.route);state.route=route;state.demoStatus='normal';location.hash='/'+route;render(true);}
  function goBack(){if(state.route==='sourceSettings'&&!state.stack.length&&new URLSearchParams(location.search).get('from')==='ecg-my'){location.href='ecg/device-management.html';return;}const prev=state.stack.pop()||'home';state.route=prev;state.demoStatus='normal';location.hash='/'+prev;render(true);}
  function header(title){const route=state.route,choice=displaySourceName(selectedSource(route)||'未设置'),aggregate=aggregateRoutes.has(route);return `<header class="page-head"><button class="icon-button" data-action="back" aria-label="返回">${icon('back')}</button><h1>${e(title)}</h1>${activityDetails.has(route)?`<span class="source-switch source-readonly" aria-label="数据来源由活动总览设置">${icon('source')}<span>${e(choice)}</span></span>`:sourceOptions[route]?`<button class="source-switch" data-action="source-menu" aria-label="${aggregate?'查看数据来源':`调整来源排序，当前${e(choice)}`}" aria-haspopup="dialog">${icon('source')}<span>${e(choice)}</span>${icon('right')}</button>`:''}</header>`;}
  function sectionTitle(title,small=''){if(title==='统计摘要')return '';const isRecords=['测量记录','原始记录','相关记录','运动记录','睡眠记录','饮食明细'].includes(title);return `<div class="section-title">${e(isRecords?'全部数据':title)}${small&&!isRecords?`<small>${e(small)}</small>`:''}</div>`;}
  function tabs(items,current,kind,compact=false){return `<div class="segmented${compact?' compact':''}" role="tablist" aria-label="视图切换">${items.map(([key,label])=>`<button type="button" role="tab" aria-selected="${key===current}" class="${key===current?'selected':''}" data-${kind}="${e(key)}">${e(label)}</button>`).join('')}</div>`;}
  function rangeTabs(includeYear=false){return tabs([['day','日'],['week','周'],['month','月'],...(includeYear?[['year','年']]:[])],currentRange(),'range')+periodNavigation();}
  function source(name){return `<span class="source-tag">${icon('source')}${e(displaySourceName(name))}</span>`;}
  function hero({label,value,unit,time,accent='blue',inlineTime=false,measurementDate,badge}){
    const color={blue:'#eaf2ff',pink:'#fff0f4',mint:'#e8faf6',purple:'#f2edff',orange:'#fff2e5'}[accent]||'#eaf2ff';
    const timestamp=measurementDate?`${activityDateKey(measurementDate)}T${time}`:time;
    const visibleTime=measurementDate?`${calendarDay(measurementDate)} ${time}`:time;
    const clock=inlineTime&&time?`<time class="metric-hero-time" datetime="${e(timestamp)}">${e(visibleTime)}</time>`:'';
    const timeAside=inlineTime?'':`<span class="metric-hero-time">${e(time)}</span>`;
    const sticker=badge?`<img class="metric-hero-status" src="ecg/assets/metric-status-${badge[0]}.png" alt="${e(badge[1])}" width="126" height="63">`:'';
    return `<div class="surface metric-hero${inlineTime?' metric-hero-recent':''}" style="--accent-soft:${color}"><div class="metric-hero-head"><div class="eyebrow">${e(label)}${clock}</div>${timeAside}</div><div class="metric-number"><strong>${e(value)}</strong><span class="unit">${e(unit)}</span></div>${sticker}</div>`;
  }
  const recentMetricCards={
    heart:{label:'今日最近一次心率',unit:'bpm',accent:'pink',statuses:[['heart-good','状况良好'],['heart-rest','适当休整'],['heart-focus','重点关注']]},
    hrv:{label:'今日最近一次HRV',unit:'ms',accent:'blue',statuses:[['hrv-good','活力在线'],['hrv-tense','有点紧绷'],['hrv-full','压力满载']]}
  };
  function recentMetricHero(metric,records=[]){
    if(periodOffset()!==0)return '';
    const {label,unit,accent,statuses}=recentMetricCards[metric];
    const today=recordDay('今天');
    let latestTime='',latestValue=null,badge;
    for(const record of records){
      if(+recordDay(record.time)!==+today)continue;
      const time=record.time?.match(/\b\d{2}:\d{2}\b/)?.[0];
      const value=recordNumber(record);
      if(!time||time<=latestTime||value===null)continue;
      latestTime=time;
      latestValue=value;
      badge=statuses[record.statusTier];
    }
    return hero({label,unit,accent,time:latestTime,value:latestValue??'--',inlineTime:true,measurementDate:latestTime?today:null,badge});
  }
  function stats(items,className=''){return `<div class="stat-grid${className?` ${e(className)}`:''}">${items.map(([label,val,unit])=>`<div class="stat-box"><div class="label">${e(currentRange()==='day'&&label.startsWith('本期')?`当日${label.slice(2)}`:label)}</div><strong>${e(val)} <span>${e(unit||'')}</span></strong></div>`).join('')}</div>`;}
  function fullDate(date){return `${date.getFullYear()}年${date.getMonth()+1}月${date.getDate()}日`;}
  function fullDetailTime(value){const time=String(value||''),now=new Date();if(/^\d{4}年\d{1,2}月/.test(time))return time;const relative=time.match(/^(今天|昨天|前一天|前夜|昨夜|(\d+)天前)(?:\s+|$)/);if(relative){const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(relative[2]?Number(relative[2]):relative[1]==='今天'?0:1)),rest=time.slice(relative[0].length).trim();return `${fullDate(date)}${rest?` ${rest}`:''}`;}const {start}=periodBounds(currentRange());const clock=time.match(/^(\d{1,2}):(\d{2})(.*)$/);if(clock)return `${fullDate(start)} ${time}`;if(/^\d{1,2}$/.test(time)){if(currentRange()==='day')return `${fullDate(start)} ${time.padStart(2,'0')}:00`;if(currentRange()==='month')return `${start.getFullYear()}年${start.getMonth()+1}月${Number(time)}日`;}if(currentRange()==='week'){const weekdays=['一','二','三','四','五','六','日'],index=weekdays.indexOf(time);if(index>=0){const date=new Date(start);date.setDate(date.getDate()+index);return fullDate(date);}}if(/^\d{1,2}月$/.test(time))return `${start.getFullYear()}年${time}`;return `${fullDate(start)} ${time}`;}
  function detailData(title,value,time,sourceName,note=''){return attr({title,value,time:fullDetailTime(time),source:sourceName,note});}
  function recordRow(r){const time=fullDetailTime(r.time),sourceName=displaySourceName(r.source),beats=state.route==='hrv'?` data-hrv-beats="${attr({time,source:r.source})}"`:'';return `<button class="record-row" data-detail="${detailData(r.title,r.value,r.time,r.source,r.note||'')}"${beats} aria-label="${e(r.title)}，${e(time)}，${e(r.value)}，来源${e(sourceName)}"><span class="record-icon">${icon(r.icon||'list')}</span><span class="record-copy"><strong>${e(time)}</strong><small>${e(sourceName)}</small></span><span class="record-value">${e(r.value)}</span><span class="chevron">${icon('right')}</span></button>`;}
  function recordDay(time){const absolute=String(time).match(/^(\d{4})年(\d{1,2})月(\d{1,2})日/);if(absolute)return new Date(Number(absolute[1]),Number(absolute[2])-1,Number(absolute[3]),12);const now=new Date(),match=String(time).match(/(\d+)天前/),days=match?Number(match[1]):/昨天|前一天|前夜/.test(time)?1:0;return new Date(now.getFullYear(),now.getMonth(),now.getDate()-days,12);}
  function inCurrentPeriod(date,range){const {start,end}=periodBounds(range);return date>=start&&date<end;}
  function hasMockSamplesInPeriod(range=currentRange()){const {start,end}=periodBounds(range);const today=new Date(),window=activityDetails.has(state.route)?61:3;for(let age=0;age<window;age++){const day=new Date(today.getFullYear(),today.getMonth(),today.getDate()-age,12);if(day>=start&&day<end&&(!activityDetails.has(state.route)||activityDayData(day)))return true;}return false;}
  function demoPastValue(value,age){const sign=age===1?-1:1,bp=String(value).match(/^(\d+)\/(\d+)(.*)$/),sleep=String(value).match(/^(\d+)小时(\d+)分$/);if(bp)return `${Number(bp[1])+sign*4}/${Number(bp[2])+sign*3}${bp[3]}`;if(sleep){const minutes=Number(sleep[1])*60+Number(sleep[2])+sign*17;return `${Math.floor(minutes/60)}小时${String(minutes%60).padStart(2,'0')}分`;}const numeric=String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);if(!numeric)return value;const n=Number(numeric[1]),unit=numeric[2];let delta=unit.includes('°C')?0.1:unit.includes('km')?0.2:unit.includes('%')?1:n>=1000?130:n>=100?7:n>=50?3:2;const next=unit.includes('%')?Math.min(100,Math.max(0,n+sign*delta)):Math.max(0,n+sign*delta);return `${numeric[1].includes('.')?next.toFixed(1):Math.round(next)}${unit}`;}
  function withDemoDays(items){if(!items.length||state.route==='weight'||activityDetails.has(state.route))return items;const seed=items.find(r=>!/^刚刚/.test(r.time)&&!/昨日记录|前夜睡眠/.test(r.title));if(!seed)return items;const present=new Set(items.map(r=>{const now=new Date(),day=recordDay(r.time);return Math.round((new Date(now.getFullYear(),now.getMonth(),now.getDate(),12)-day)/86400000);}));const clock=String(seed.time).match(/\d{2}:\d{2}/)?.[0]||'08:30';const extras=[0,1,2].filter(age=>!present.has(age)).map(age=>({...seed,title:seed.title==='昨夜睡眠'?'睡眠记录':seed.title,value:demoPastValue(seed.value,age),time:`${age===0?'今天':age===1?'昨天':'2天前'} ${clock}`}));return [...items,...extras];}
  function periodRecords(items){return withDemoDays(items).filter(r=>inCurrentPeriod(recordDay(r.time),currentRange())).sort((a,b)=>recordDay(b.time)-recordDay(a.time)||String(b.time).localeCompare(String(a.time)));}
  function recordNumber(record){const match=String(record?.value||'').match(/\d+(?:\.\d+)?/);return match?Number(match[0]):null;}
  function periodHeroLabel(day,period='本期最新一次'){return currentRange()==='day'?day:period;}
  function measuredStats(items,unit){const numbers=items.map(recordNumber).filter(v=>v!==null);return [['本期最低',numbers.length?String(Math.min(...numbers)):'--',unit],['本期最高',numbers.length?String(Math.max(...numbers)):'--',unit],['记录次数',numbers.length?String(numbers.length):'--','次']];}
  function periodDays(){const {start,end}=periodBounds(),days=[];for(const date=new Date(start);date<end;date.setDate(date.getDate()+1))days.push(new Date(date));return days;}
  function recordTrend(items,mode='latest',convert=recordNumber,augment=true,meanDigits=0){const range=currentRange(),period=augment?periodRecords(items):items.filter(r=>inCurrentPeriod(recordDay(r.time),range));if(range==='day'){const rows=[...period].reverse(),labels=rows.length?rows.map(r=>String(r.time).match(/\d{2}:\d{2}/)?.[0]||'--'):mockLabels('day');return {values:rows.length?rows.map(convert):labels.map(()=>null),labels,times:rows.map(r=>fullDetailTime(r.time))};}const dates=periodDays(),labels=dates.map((date,index)=>range==='week'?['一','二','三','四','五','六','日'][index]:String(date.getDate())),values=dates.map(date=>{const rows=period.filter(r=>activityDateKey(recordDay(r.time))===activityDateKey(date)).map(convert).filter(v=>v!==null);if(!rows.length)return null;return mode==='range'?{min:Math.min(...rows),max:Math.max(...rows)}:mode==='mean'?Number((rows.reduce((sum,value)=>sum+value,0)/rows.length).toFixed(meanDigits)):rows[0];});return {values,labels,times:dates.map(fullDate)};}
  function recordListKey(suffix=''){return `${state.route}|${currentRange()}|${periodLabel()}|${selectedSource()}|${suffix}`;}
  function limitedRows(items,key){const limit=state.recordLimits[key]||10,shown=items.slice(0,limit);return shown.map(recordRow).join('')+(items.length>limit?`<button class="records-more" data-list-more="${e(key)}">查看更多</button>`:'');}
  function records(items){const range=currentRange(),filtered=withDemoDays(items).map(r=>({...r,day:recordDay(r.time)})).filter(r=>inCurrentPeriod(r.day,range));if(!filtered.length)return emptyRecords();if(range==='day')return `<div class="record-list">${limitedRows(filtered,recordListKey('day'))}</div>`;const groups=new Map();for(const r of filtered){const key=`${r.day.getFullYear()}-${r.day.getMonth()+1}-${r.day.getDate()}`;if(!groups.has(key))groups.set(key,{day:r.day,items:[]});groups.get(key).items.push(r);}const today=new Date(),todayKey=`${today.getFullYear()}-${today.getMonth()+1}-${today.getDate()}`,all=[...groups.entries()].sort((a,b)=>b[1].day-a[1].day),key=recordListKey('days'),limit=state.recordLimits[key]||7;return `<div class="daily-list">${all.slice(0,limit).map(([dateKey,group])=>{const date=group.day,label=dateKey===todayKey?'今天':`${date.getMonth()+1}月${date.getDate()}日`,groupKey=recordListKey(dateKey);return `<details class="daily-group"${state.expandedRecordGroups.has(groupKey)?' open':''}><summary data-group-key="${e(groupKey)}"><span class="daily-date"><strong>${label}</strong></span><span class="daily-count">${group.items.length} 条数据</span>${icon('right')}</summary><div class="daily-records">${limitedRows(group.items,groupKey)}</div></details>`;}).join('')}${all.length>limit?`<button class="records-more" data-list-more="${e(key)}">查看更多日期</button>`:''}</div>`;}
  function chartCard(title,chart,hint=''){return `<div class="surface chart-card"><div class="chart-heading"><h2>${e(title)}</h2></div><div class="chart-box">${chart}</div></div>`;}
  function mockLabels(range){return range==='day'?['00','03','06','09','12','15','18','21']:range==='week'?['一','二','三','四','五','六','日']:range==='month'?['1','4','7','10','13','16','19','22','25','28']:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];}
  function numberSeries(range,base,span,seed=0){const n=mockLabels(range).length;return Array.from({length:n},(_,i)=>Math.max(0,Math.round(base+Math.sin((i+seed)*1.87)*span+Math.cos((i+seed)*.76)*span*.36)));}
  function formatValue(v,unit){return Number.isInteger(v)?`${v}${unit}`:`${v.toFixed(1)}${unit}`;}
  function referenceBandSvg(ranges,axisMin,axisMax,left,width,y){const list=Array.isArray(ranges)?ranges:ranges?[ranges]:[];return list.map(range=>{const low=Math.max(axisMin,Math.min(axisMax,Math.min(Number(range.min),Number(range.max)))),high=Math.max(axisMin,Math.min(axisMax,Math.max(Number(range.min),Number(range.max))));if(!Number.isFinite(low)||!Number.isFinite(high)||high<=low)return '';const top=y(high),bottom=y(low),label=range.label?`<text x="${left+width-5}" y="${top+12}" font-size="9" text-anchor="end" fill="#4c9270" pointer-events="none">${e(range.label)}</text>`:'';return `<rect class="reference-range-band" x="${left}" y="${top}" width="${width}" height="${bottom-top}" fill="#e9f8ef" fill-opacity=".82" pointer-events="none" aria-label="${e(range.label||'参考范围')} ${range.min}–${range.max}"/><line class="reference-range-edge" x1="${left}" x2="${left+width}" y1="${top}" y2="${top}" stroke="#3dbb73" stroke-width="1.5" stroke-dasharray="5 4" pointer-events="none"/><line class="reference-range-edge" x1="${left}" x2="${left+width}" y1="${bottom}" y2="${bottom}" stroke="#3dbb73" stroke-width="1.5" stroke-dasharray="5 4" pointer-events="none"/>${label}`;}).join('');}
  const referenceRanges={heart:{min:60,max:100},oxygen:{min:95,max:100},sleepDuration:{min:7,max:9},bloodPressure:[{min:90,max:119,label:'收缩压'},{min:60,max:79,label:'舒张压'}],hrv:{sdnn:{min:30,max:160},meanrr:{min:600,max:1000},rmssd:{min:15,max:40},pnn50:{min:4.4,max:29}}};
  function referenceDetailTrack(values,reference,axis,unit=''){
    const numbers=values.filter(Number.isFinite);if(!numbers.length)return '';
    const low=Math.min(...numbers),high=Math.max(...numbers),min=Math.min(axis.min,low),max=Math.max(axis.max,high),percent=value=>Math.max(0,Math.min(100,(value-min)/(max-min||1)*100)),left=percent(low),right=percent(high),style=`--range-low:${percent(reference.min)}%;--range-high:${percent(reference.max)}%;--range-color-1:#91B8EC;--range-color-2:#62CBA5;--range-color-3:#F4BE65`,isRange=values.length>1;
    const marker=isRange?`<i class="assessment-day-range-span" style="left:${left}%;width:${Math.max(right-left,1)}%"></i><i class="assessment-day-range-end" style="left:${left}%"></i><i class="assessment-day-range-end" style="left:${right}%"></i>`:`<i class="assessment-range-marker" style="left:${left}%;border-color:#3979ea"></i>`;
    return `<div class="assessment-range-track${isRange?' assessment-day-range-track':''}" style="${style}" role="img" aria-label="当前${isRange?`范围 ${low} 至 ${high}`:`值 ${low}`}${e(unit)}，参考范围 ${reference.min} 至 ${reference.max}${e(unit)}">${marker}</div>`;
  }
  function referenceDetailMetric(label,values,reference,axis,unit,display=`${values.join(values.length>1?'–':'')}${unit}`){return `<div class="assessment-detail-metric"><div class="assessment-detail-heading"><span>${e(label)}</span><strong>${e(display)}</strong></div>${referenceDetailTrack(values,reference,axis,unit)}<small>参考范围 ${reference.min}–${reference.max}${e(unit)}</small></div>`;}
  function chart(values,opts={}){
    const kind=opts.kind||'line', labels=opts.labels||mockLabels(currentRange()), unit=opts.unit||'', color=opts.color||C.blue, w=330,h=169,l=31,r=8,t=14,b=31,plotW=w-l-r,plotH=h-t-b;
    if(!opts.dynamicPeriod){const available=hasMockSamplesInPeriod();if(!available)values=kind==='dual'?values.map(series=>series.map(()=>null)):values.map(()=>null);else if(currentRange()==='week'&&labels.length===7){const {start}=periodBounds('week'),today=new Date(),todayStart=new Date(today.getFullYear(),today.getMonth(),today.getDate());const visible=i=>{const date=new Date(start);date.setDate(date.getDate()+i);const age=Math.round((todayStart-date)/86400000);return age>=0&&age<3;};values=kind==='dual'?values.map(series=>series.map((v,i)=>visible(i)?v:null)):values.map((v,i)=>visible(i)?v:null);}}
    const all=kind==='dual'?[...values[0],...values[1]].filter(v=>v!==null):kind==='range'?values.filter(v=>v!==null).flatMap(v=>[v.min,v.max]):values.filter(v=>v!==null);
    const rawMin=opts.min!==undefined?opts.min:Math.min(...all),rawMax=opts.max!==undefined?opts.max:Math.max(...all);
    const extra=(rawMax-rawMin||1)*.16,min=opts.min!==undefined?rawMin:Math.max(0,rawMin-extra),max=opts.max!==undefined?rawMax:rawMax+extra;
    const dayAxis=opts.dayAxis??(currentRange()==='day'),hourAt=i=>{const explicit=opts.dayHours?.[i];if(Number.isFinite(explicit))return Math.max(0,Math.min(24,explicit));const label=String(opts.pointTimes?.[i]||labels[i]||''),clock=label.match(/(?:^|\D)(\d{1,2}):(\d{2})(?=\D|$)/);if(clock)return Math.max(0,Math.min(24,Number(clock[1])+Number(clock[2])/60));const hour=label.match(/^\d{1,2}$/);if(hour)return Math.max(0,Math.min(24,Number(label)+(kind==='bar'&&labels.length===8?1.5:0)));return (i+.5)*24/Math.max(labels.length,1);};
    const x=i=>dayAxis?l+hourAt(i)/24*plotW:l+(labels.length===1?plotW/2:i*plotW/(labels.length-1));const y=v=>t+plotH-(v-min)/(max-min||1)*plotH;
    const pointSource=i=>opts.sources?.[i]||opts.source||'来源未知',pointTime=i=>opts.pointTimes?.[i]||labels[i];
    let out=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${e(opts.aria||'健康指标趋势图')}">`;
    out+=referenceBandSvg(opts.referenceRanges||opts.referenceRange,min,max,l,plotW,y);
    for(let i=0;i<3;i++){const yy=t+i*plotH/2,vv=max-i*(max-min)/2,tick=max-min<=2?Number(vv.toFixed(1)):Math.round(vv);out+=`<line x1="${l}" x2="${w-r}" y1="${yy}" y2="${yy}" stroke="${C.grid}" stroke-width="1"/><text x="2" y="${yy+3}" font-size="9" fill="${C.muted}">${tick}${e(opts.tickUnit||'')}</text>`;}
    if(kind==='bar'){
      const positions=values.map((v,i)=>v===null?null:x(i)).filter(v=>v!==null).sort((a,b)=>a-b),gaps=positions.slice(1).map((position,i)=>position-positions[i]).filter(gap=>gap>0),barW=dayAxis?Math.max(7,Math.min(24,gaps.length?Math.min(...gaps)*.6:24)):Math.min(24,plotW/labels.length*.54);
      values.forEach((v,i)=>{
        if(v===null)return;
        const xx=x(i)-barW/2,yy=y(v),hh=t+plotH-yy;
        const pointLabel=opts.pointLabels?.[i];
        out+=`<rect x="${xx}" y="${yy}" width="${barW}" height="${Math.max(hh,2)}" rx="${Math.min(5,barW/3)}" fill="${color}" opacity="${i===values.length-1?.98:.72}" data-detail="${detailData(opts.pointTitle||opts.aria||'图表记录',formatValue(v,unit),pointTime(i),pointSource(i))}" tabindex="0" role="button"${pointLabel?` aria-label="${e(pointLabel)}"`:''}/>`;
      });
    } else if(kind==='range'){
      values.forEach((v,i)=>{if(v===null)return;const xx=x(i),detail=detailData(opts.pointTitle||'每日范围',`${v.min}–${v.max}${unit}`,pointTime(i),pointSource(i));out+=`<line x1="${xx}" x2="${xx}" y1="${y(v.max)}" y2="${y(v.min)}" stroke="${color}" stroke-width="8" stroke-linecap="round" opacity=".63" data-detail="${detail}" tabindex="0" role="button" aria-label="${opts.pointTitle||'每日范围'} ${v.min}至${v.max}${unit}"/><circle cx="${xx}" cy="${y(v.max)}" r="5" fill="${color}" data-detail="${detail}" tabindex="0" role="button"/><circle cx="${xx}" cy="${y(v.min)}" r="5" fill="#fff" stroke="${color}" stroke-width="2" data-detail="${detail}" tabindex="0" role="button"/>`;});
    } else if(kind==='dual'){
      const colors=[opts.color||C.pink,opts.secondColor||C.blue];values.forEach((arr,j)=>{const points=arr.map((v,i)=>v===null?null:`${x(i)},${y(v)}`).filter(Boolean).join(' ');if(points)out+=`<polyline points="${points}" fill="none" stroke="${colors[j]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;arr.forEach((v,i)=>{if(v===null)return;out+=`<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="#fff" stroke="${colors[j]}" stroke-width="2.5" data-detail="${detailData(j===0?'收缩压':'舒张压',`${v}${unit}`,pointTime(i),pointSource(i))}" tabindex="0" role="button"/>`;});});
    } else {
      if(kind==='line'){
        let segment=[];const flush=()=>{if(segment.length>1)out+=`<polyline points="${segment.join(' ')}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;segment=[];};
        values.forEach((v,i)=>{if(v===null){flush();return;}segment.push(`${x(i)},${y(v)}`);});flush();
      }
      values.forEach((v,i)=>{
        if(v===null)return;
        const data=detailData(opts.pointTitle||opts.aria||'测量记录',formatValue(v,unit),pointTime(i),pointSource(i));
        const pointLabel=opts.pointLabels?.[i];
        out+=`<circle cx="${x(i)}" cy="${y(v)}" r="${opts.pointRadius??5}" fill="#fff" stroke="${color}" stroke-width="2.6" data-detail="${data}" tabindex="0" role="button"${pointLabel?` aria-label="${e(pointLabel)}"`:''}/><circle cx="${x(i)}" cy="${y(v)}" r="${opts.pointHitRadius??13}" fill="transparent" data-detail="${data}"/>`;
      });
    }
    if(dayAxis){for(const hour of [0,6,12,18,24])out+=`<text x="${l+hour/24*plotW}" y="${h-8}" font-size="9" text-anchor="${hour===0?'start':hour===24?'end':'middle'}" fill="${C.muted}">${String(hour).padStart(2,'0')}:00</text>`;}
    else{const step=opts.labelStep??Math.max(1,Math.ceil(labels.length/6));labels.forEach((lab,i)=>{if(i%step===0||i===labels.length-1)out+=`<text x="${x(i)}" y="${h-8}" font-size="9" text-anchor="middle" fill="${C.muted}">${e(lab)}</text>`;});}return out+'</svg>';
  }
  function ringSvg(size=112){const rings=[{r:49,p:.575,c:C.pink},{r:39,p:.467,c:C.mint},{r:29,p:.167,c:C.blue}];return `<svg class="rings" viewBox="0 0 112 112" width="${size}" height="${size}" role="img" aria-label="活动目标：活动热量115／200，运动28／60分钟，站立1／6小时">${rings.map(({r,p,c})=>{const circ=2*Math.PI*r;return `<circle cx="56" cy="56" r="${r}" fill="none" stroke="#eef0f5" stroke-width="6"/><circle cx="56" cy="56" r="${r}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${p*circ} ${circ}" transform="rotate(-90 56 56)"/>`;}).join('')}</svg>`;}
  function legend(items){return `<div class="legend">${items.map(([color,label])=>`<span><i style="background:${color}"></i>${e(label)}</span>`).join('')}</div>`;}
  function readyContent(content){return state.demoStatus==='normal'?content:statusPanel();}
  function statusPanel(){const map={unauthorized:['lock','尚未授权读取','请在系统设置中允许读取该指标的数据，授权后即可查看趋势。','重新授权'],noData:['list','暂无记录','当前时间范围内还没有可展示的数据。更换日期或完成一次测量后再查看。','刷新数据'],unsupported:['info','设备暂不支持','当前连接的设备没有产生该指标样本。可查看可用的数据来源。','查看数据来源'],syncFailed:['sync','同步暂时失败','已保留上次同步结果。请检查连接后重试；原有测量时间不会更改。','重试同步']};const [ic,title,desc,cta]=map[state.demoStatus]||map.noData;return `<div class="empty-panel"><div class="empty-icon">${icon(ic)}</div><h2>${title}</h2><p>${desc}</p><button class="primary-button" data-action="reset-state">${cta}</button></div>`;}

  function renderBottomNav(){if(state.route==='home')window.HeartplusNav.render(bottomNav,'home');else bottomNav.innerHTML='';}
  function topLevelBlocks(html){const blocks=[],tag=/<[^>]+>/g,voidTags=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);let depth=0,start=0,match;while((match=tag.exec(html))){const raw=match[0],name=raw.match(/^<\s*(\/?)\s*([A-Za-z][\w:-]*)/);if(!name)continue;const closing=name[1]==='/',selfClosing=/\/\s*>$/.test(raw)||voidTags.has(name[2].toLowerCase());if(closing){depth--;if(depth===0)blocks.push(html.slice(start,tag.lastIndex));}else{if(depth===0)start=match.index;if(!selfClosing)depth++;else if(depth===0)blocks.push(html.slice(start,tag.lastIndex));}}return blocks.length?blocks:[html];}
  function metricPageLayout(html,route){if(!sourceOptions[route]||route==='activity')return html;const blocks=topLevelBlocks(html),selected=new Set(),take=predicate=>{const index=blocks.findIndex((block,i)=>!selected.has(i)&&predicate(block));if(index<0)return '';selected.add(index);return blocks[index];};const headerBlock=take(block=>block.startsWith('<header')),tabsBlock=take(block=>block.includes('class="segmented')),navBlock=take(block=>block.includes('class="period-navigation')),heroBlock=take(block=>block.includes('metric-hero')),actionBlock=take(block=>block.includes('class="action-row'));const statsIndex=blocks.findIndex((block,i)=>!selected.has(i)&&block.includes('class="stat-grid')),statsBlock=statsIndex>=0?blocks[statsIndex]:'';let statsTitleBlock='';if(statsIndex>=0){selected.add(statsIndex);const previous=statsIndex-1;if(previous>=0&&!selected.has(previous)&&blocks[previous].startsWith('<div class="section-title"')&&!blocks[previous].includes('全部数据')){selected.add(previous);statsTitleBlock=blocks[previous];}}const chartBlock=take(block=>block.includes('chart-card')||block.includes('sleep-stage-card')||block.includes('<h2>当日逐小时达成')||block.includes('<h2>当日运动时段')),legendBlock=take(block=>block.includes('class="legend'));return headerBlock+tabsBlock+navBlock+heroBlock+actionBlock+statsTitleBlock+statsBlock+chartBlock+legendBlock+blocks.filter((_,i)=>!selected.has(i)).join('');}
  function render(resetScroll=true){const route=state.route;document.getElementById('phone').classList.toggle('home-mode',route==='home');renderBottomNav();const content=filteredPage(route)??{home:renderHome,heart:renderHeart,hrv:renderHrvSource,activity:renderActivityCalendar,activeCalories:()=>renderActivityMetricForPeriod('activeCalories'),exerciseMinutes:()=>renderActivityMetricForPeriod('exerciseMinutes'),standHours:()=>renderActivityMetricForPeriod('standHours'),steps:()=>renderActivityMetricForPeriod('steps'),distance:()=>renderActivityMetricForPeriod('distance'),sleep:renderSleep,oxygen:renderOxygen,temperature:renderTemperature,weight:renderWeightSourceV2,diet:renderDiet,bp:renderBpAggregate,metrics:renderDirectory,sourceSettings:renderSourceSettings,deviceManagement:renderDeviceManagement}[route]();app.innerHTML=`<div class="page">${metricPageLayout(content,route)}</div>`;if(resetScroll)app.scrollTop=0;}
  function filteredPage(route){if(route==='sleep')return null;const choice=selectedSource(route);if(sourceOptions[route]&&!choice)return route==='activity'?renderActivityCalendar():route==='heart'?renderEmptyHeart('未连接来源'):route==='hrv'?renderHrvSource():renderNoEligibleSource(route);if(route==='hrv')return renderHrvSource();if((activityDetails.has(route)||route==='oxygen')&&choice==='华为运动健康')return renderEmptyMetric(route,choice);if(route==='activity'&&choice==='华为运动健康')return renderActivityCalendar();if(route==='diet'&&choice==='苹果健康')return renderEmptyDiet(choice);if(route==='bp')return renderBpAggregate();if(route==='weight')return renderWeightSourceV2();return null;}
  function renderNoEligibleSource(route){const title=pageNames[route];return header(title)+hero({label:'最近一次',value:'--',unit:'',time:'--',sourceName:'未连接来源'})+rangeTabs(['activity','weight'].includes(route))+blankChart('趋势',{min:0,max:100})+sectionTitle('统计摘要')+stats([['最近一次','--',''],['本期记录','--','次']])+sectionTitle('全部数据')+emptyRecords();}
  const hrvMetrics={sdnn:{label:'SDNN',unit:'ms',min:0,max:180},meanrr:{label:'MeanRR',unit:'ms',min:500,max:1100},rmssd:{label:'RMSSD',unit:'ms',min:0,max:60},pnn50:{label:'pNN50',unit:'%',min:0,max:40}};
  function hrvBaseMetric(choice){return choice==='华为运动健康'?'rmssd':'sdnn';}
  function isExternalHrvSource(choice){return platformNames.includes(choice);}
  function hrvFromIntervals(intervals){
    const nn=intervals.filter(value=>Number.isFinite(value)&&value>=300&&value<=2000);
    if(nn.length<2)return null;
    const mean=nn.reduce((sum,value)=>sum+value,0)/nn.length,diffs=nn.slice(1).map((value,index)=>value-nn[index]);
    return {meanrr:Math.round(mean),sdnn:Math.round(Math.sqrt(nn.reduce((sum,value)=>sum+(value-mean)**2,0)/(nn.length-1))),rmssd:Math.round(Math.sqrt(diffs.reduce((sum,value)=>sum+value**2,0)/diffs.length)),pnn50:Number((diffs.filter(value=>Math.abs(value)>50).length/diffs.length*100).toFixed(1))};
  }
  function hrvMockSessions(choice){
    const type=sourceType(choice);
    if(!['24小时心电贴','HELOWIN WATCH H1','苹果健康','华为运动健康','心电卡片'].includes(type))return [];
    const times=['00:45','06:45','09:30','12:20','15:10','18:25'],rows=[],instanceShift=[...String(choice)].reduce((sum,char)=>sum+char.charCodeAt(0),0)%7/20,sourcePhase={'24小时心电贴':.9,'HELOWIN WATCH H1':1.3,'苹果健康':.2,'华为运动健康':.6,'心电卡片':1.1}[type]+instanceShift;
    for(let age=0;age<14;age++)for(let i=0;i<6;i++){
      const phase=sourcePhase+i*.23+age*.11,baseline=750+i*25+(age%4)*7,slowAmplitude=100+i*8+(age%3)*3,fastAmplitude=13+i*5,transientAmplitude=48+i*6;
      const statusTier=age%3;
      const scale=i===times.length-1?[1,.58,.26][statusTier]:1;
      const intervals=Array.from({length:420},(_,beat)=>{
        const variation=slowAmplitude*Math.sin(beat*.095+phase)+25*Math.sin(beat*.42+phase*.7)+fastAmplitude*Math.sin(beat*1.7+phase*.3)+(beat%(19-i%4)===0?transientAmplitude:0);
        return Math.round(baseline+scale*variation);
      });
      rows.push({time:`${age===0?'今天':age===1?'昨天':`${age}天前`} ${times[i]}`,source:choice,intervals,metrics:hrvFromIntervals(intervals),statusTier});
    }
    return rows;
  }
  function hrvMockRecords(choice,metric){const config=hrvMetrics[metric];if(!config||isExternalHrvSource(choice)&&metric!==hrvBaseMetric(choice))return [];return hrvMockSessions(choice).filter(session=>session.metrics).map(session=>({title:config.label,value:`${session.metrics[metric]} ${config.unit}`,time:session.time,source:session.source,icon:'pulse',statusTier:session.statusTier}));}
  function chartSupportState(plot,message=''){return message?`<div class="chart-support-state">${plot}<div class="chart-support-message" role="status"><span>${e(message)}</span></div></div>`:plot;}
  function hrvChartCard(title,selected,plot,notice=''){const metricTabs=tabs(Object.entries(hrvMetrics).map(([key,metric])=>[key,metric.label]),selected,'hrv-metric').replace('class="segmented"','class="segmented hrv-metric-tabs"').replace('aria-label="视图切换"','aria-label="HRV指标切换"');return `<div class="surface chart-card hrv-chart-card"><div class="chart-heading"><h2>${e(title)}</h2></div>${metricTabs}<div class="chart-box">${chartSupportState(plot,notice)}</div></div>`;}
  function renderHrvSource(){
    const choice=selectedSource('hrv'),rg=currentRange(),mainMetric=hrvBaseMetric(choice);
    if(state.hrvMetricSource!==choice){state.hrvMetricSource=choice;state.hrvMetric=mainMetric;}
    const metric=state.hrvMetric||mainMetric,config=hrvMetrics[metric],chartRecords=hrvMockRecords(choice,metric),mainRecords=metric===mainMetric?chartRecords:hrvMockRecords(choice,mainMetric),mainPeriod=periodRecords(mainRecords),mainValues=mainPeriod.map(recordNumber).filter(v=>v!==null).sort((a,b)=>a-b),trend=recordTrend(chartRecords,rg==='day'?'latest':'range',recordNumber,false);
    const mean=mainValues.length?String(Math.round(mainValues.reduce((sum,value)=>sum+value,0)/mainValues.length)):'--',range=mainValues.length?`${mainValues[0]}–${mainValues[mainValues.length-1]}`:'--',heroPart=rg==='day'?recentMetricHero('hrv',mainRecords):'';
    const plot=chart(trend.values,{kind:rg==='day'?'scatter':'range',labels:trend.labels,min:config.min,max:config.max,unit:` ${config.unit}`,color:C.blue,aria:`${config.label}测量趋势`,pointTitle:config.label,source:choice||'未连接来源',pointTimes:trend.times,dynamicPeriod:true,referenceRange:referenceRanges.hrv[metric]});
    const notice=isExternalHrvSource(choice)&&metric!==mainMetric?'暂不支持':'';
    return header('心率变异性')+heroPart+rangeTabs()+stats([['平均HRV',mean,'ms'],['HRV范围',range,'ms']])+hrvChartCard(rg==='day'?'当日测量':'本期HRV趋势',metric,plot,notice)+mentalAssessmentSection(choice)+sectionTitle('全部数据')+(mainRecords.length?records(mainRecords):emptyRecords());
  }
  const mentalAssessmentMetrics=[
    {key:'stress',label:'精神压力',values:[28,35,52,64,46,32],color:C.pink},
    {key:'mood',label:'情绪波动',values:[21,30,43,56,38,25],color:C.blue},
    {key:'depression',label:'压抑指数',values:[19,26,35,30,31,23],color:C.mint},
    {key:'fatigue',label:'疲劳指数',values:[30,24,38,50,67,58],color:C.orange}
  ];
  const assessmentThresholds=[30,60];
  const assessmentColors={good:'#62CBA5',watch:'#F4CB65',alert:'#F17D88'};
  const mentalAssessmentScale={
    thresholds:assessmentThresholds,
    tiers:['平稳','起伏','透支'],
    tones:['good','watch','alert'],
    reference:{min:0,max:30}
  };
  function mentalAssessmentSessions(sourceName){
    if(!['24小时心电贴','HELOWIN WATCH H1','心电卡片'].includes(sourceType(sourceName)))return [];
    // Example index readings for the prototype.
    return heartAssessmentSessions(sourceName).map((session,index)=>({time:session.time,source:session.source,values:Object.fromEntries(mentalAssessmentMetrics.map(metric=>[metric.key,Math.max(0,Math.min(100,metric.values[index%6]+Math.floor(index/6)%5-2))]))}));
  }
  function mentalAssessmentSection(sourceName){
    const metric=mentalAssessmentMetrics.find(item=>item.key===state.mentalAssessmentMetric)||mentalAssessmentMetrics[0],isDay=currentRange()==='day',items=mentalAssessmentSessions(sourceName).map(session=>({title:metric.label,value:`${session.values[metric.key]}%`,time:session.time,source:session.source})),trend=recordTrend(items,isDay?'latest':'range',recordNumber,false);
    const plot=chart(trend.values,{kind:isDay?'scatter':'range',labels:trend.labels,min:0,max:100,unit:'%',tickUnit:'%',color:metric.color,aria:`${metric.label}趋势`,pointTitle:metric.label,source:sourceName||'未连接来源',pointTimes:trend.times,dynamicPeriod:true,referenceRange:mentalAssessmentScale.reference});
    const metricTabs=tabs(mentalAssessmentMetrics.map(item=>[item.key,item.label]),metric.key,'mental-assessment-metric').replace('class="segmented"','class="segmented heart-assessment-tabs"').replace('aria-label="视图切换"','aria-label="心理健康评估指标切换"');
    return `<div class="surface chart-card heart-assessment-card mental-assessment-card"><div class="chart-heading"><h2>心理健康评估</h2></div>${metricTabs}<div class="chart-box">${chartSupportState(plot,platformNames.includes(sourceName)?'仅支持好络维设备':'')}</div></div>`;
  }
  function showAssessmentDetail(title,time,sourceName,metrics,scale,sessions){
    const measurement=sessions.find(session=>fullDetailTime(session.time)===time),rows=measurement?[measurement]:sessions.filter(session=>fullDetailTime(session.time).startsWith(time));
    if(!rows.length)return;
    const reference=assessmentReferenceText(scale);
    const values=metrics.map(metric=>{
      const numbers=rows.map(session=>session.values[metric.key]),low=Math.min(...numbers),high=Math.max(...numbers);
      const lowTier=assessmentTier(scale,low),highTier=assessmentTier(scale,high);
      const lowTone=scale.tones[lowTier],highTone=scale.tones[highTier];
      const display=measurement?String(low):`${low}–${high}`;
      const status=lowTier===highTier?scale.tiers[lowTier]:`${scale.tiers[lowTier]}–${scale.tiers[highTier]}`;
      const tone=lowTier===highTier?lowTone:[lowTone,highTone].includes('alert')?'alert':'watch';
      const marker=measurement
        ?`<i class="assessment-range-marker" style="left:${low}%;border-color:${assessmentColors[lowTone]}"></i>`
        :`<i class="assessment-day-range-span" style="left:${low}%;width:${high-low}%"></i><i class="assessment-day-range-end" style="left:${low}%;border-color:${assessmentColors[lowTone]}"></i><i class="assessment-day-range-end" style="left:${high}%;border-color:${assessmentColors[highTone]}"></i>`;
      return `<div class="assessment-detail-metric"><div class="assessment-detail-heading"><span>${e(metric.label)} <span class="assessment-tier-badge" data-tone="${tone}">${status}</span></span><strong>${display}<small>%</small></strong></div><div class="assessment-range-track${measurement?'':' assessment-day-range-track'}" style="${assessmentTrackStyle(scale)}" role="img" aria-label="${e(metric.label)} ${display}%，${status}，参考范围 ${reference}">${marker}</div><small>参考范围 ${reference}</small></div>`;
    }).join('');
    sheet(`<div class="hrv-detail-head"><h2>${e(title)}</h2><button type="button" data-action="close-sheet" aria-label="关闭详情">×</button></div><p class="hrv-detail-meta">${e(time)}<span>·</span>${e(displaySourceName(sourceName))}</p><div class="assessment-detail-list">${values}</div>`,'assessment-detail-sheet assessment-index-sheet');
  }
  function renderEmptyHeart(choice){const rg=currentRange(),plot=rg==='day'?chartCard('当日心率范围',heartDayRangeChart([])):blankChart('每日心率范围',{kind:'range',min:50,max:110,color:C.pink,unit:' bpm',referenceRange:referenceRanges.heart}),heroPart=rg==='day'?recentMetricHero('heart'):'';return header('心率')+heroPart+rangeTabs()+stats([['心率范围','--','bpm'],['平均心率','--','bpm'],['静息心率','--','bpm'],['睡眠时心率','--','bpm']],'heart-summary')+plot+heartAssessmentSection(choice)+sectionTitle('全部数据')+emptyRecords();}
  function renderEmptyMetric(route,choice){const rg=currentRange(),isDay=rg==='day';if(route==='oxygen')return header('血氧饱和度')+hero({label:periodHeroLabel('当日最近一次血氧'),value:'--',unit:'%',time:'--',sourceName:choice,accent:'pink'})+rangeTabs()+blankChart(isDay?'当日测量':'历史测量分布',{min:94,max:100,unit:'%',color:C.pink,referenceRange:referenceRanges.oxygen})+stats([['本期最低','--','%'],['本期最高','--','%'],['测量次数','--','次']])+sectionTitle('全部数据')+emptyRecords();const c=activityConfig[route],unit=c.unit,goal={activeCalories:'200',exerciseMinutes:'60',standHours:'6',steps:'30000'}[route],summary=isDay?(route==='distance'?[['记录类型','步行／跑步',''],['数据记录','--','条']]:[['每日目标',goal,unit],['目标进度','--','%']]):[['有记录天数','--','天'],['日均','--',unit]];return header(c.title)+hero({label:isDay?(route==='distance'?'当日步行／跑步距离':`当日${c.title}`):'本期累计',value:'--',unit,time:'--',sourceName:choice,accent:c.accent})+rangeTabs()+blankChart(isDay?'当日分时统计':'每日趋势',{kind:'bar',min:0,max:route==='steps'?18000:route==='distance'?4.5:route==='exerciseMinutes'?65:220,unit:` ${unit}`,color:c.color})+stats(summary)+sectionTitle('全部数据')+emptyRecords();}
  function renderEmptyDiet(choice){const rg=currentRange(),isDay=rg==='day',labels=isDay?['早餐','午餐','晚餐','加餐']:mockLabels(rg),distribution=isDay?sectionTitle('餐次分布')+`<div class="surface card-padding"><div class="chart-heading"><h2>当日摄入构成</h2></div><div class="meal-bar empty-meal-bar"></div>${['早餐','午餐','晚餐','加餐'].map(name=>`<div class="meal-row"><span>${name}</span><strong>--</strong></div>`).join('')}</div>`:'';return header('饮食热量')+hero({label:isDay?'当日摄入热量':'本期累计摄入',value:'--',unit:'kcal',time:'--',sourceName:choice,accent:'orange'})+`<div class="action-row"><button class="primary-button full" data-action="add-diet">${icon('plus')} 记录饮食</button></div>`+rangeTabs()+blankChart(isDay?'当日餐次热量':'每日摄入趋势',{kind:'bar',labels,min:0,max:isDay?750:2200,unit:' kcal',color:C.orange})+distribution+stats(isDay?[['每日目标','2000','kcal'],['已记录餐次','--','餐'],['剩余目标','--','kcal']]:[['有记录天数','--','天'],['日均摄入','--','kcal']])+sectionTitle('全部数据')+emptyRecords();}
  function renderEmptyBp(choice){return header('血压')+hero({label:periodHeroLabel('当日最近一次完整测量'),value:'--/--',unit:'mmHg',time:'--',accent:'purple'})+`<div class="action-row"><button class="primary-button full" data-action="add-bp">${icon('plus')} 记录血压</button></div>`+rangeTabs()+blankChart('血压配对趋势',{min:50,max:150,unit:' mmHg',color:C.purple,referenceRanges:referenceRanges.bloodPressure})+legend([[C.purple,'收缩压'],[C.blue,'舒张压']])+stats([['本期测量','--','次'],['最高收缩压','--','mmHg'],['最低舒张压','--','mmHg']])+sectionTitle('全部数据')+emptyRecords();}
  function renderWeightSourceV2(){
    const choice=selectedSource('weight'),rg=currentRange(),allowed=new Set(eligibleSources('weight'));
    const samples=[
      {value:78.5,time:'今天 08:16',age:0,source:'华为运动健康'},
      {value:78.6,time:'昨天 08:18',age:1,source:'华为运动健康'},
      {value:78.7,time:'2天前 08:21',age:2,source:'华为运动健康'},
      {value:78.8,time:'今天 08:10',age:0,source:'苹果健康'},
      {value:78.9,time:'昨天 08:12',age:1,source:'苹果健康'},
      {value:79.0,time:'2天前 08:11',age:2,source:'苹果健康'},
      {value:78.5,time:'5天前 08:16',age:5,source:'华为运动健康'},
      {value:78.9,time:'9天前 08:20',age:9,source:'华为运动健康'},
      {value:79.2,time:'12天前 08:10',age:12,source:'苹果健康'},
      ...state.added.weight.map(r=>({value:Number(r.value),time:r.time,age:0,source:'手动录入'}))
    ];
    const chosen=samples.filter(r=>allowed.has(r.source)).sort((a,b)=>a.age-b.age||String(b.time).localeCompare(String(a.time)));
    const inPeriod=chosen.filter(r=>inCurrentPeriod(recordDay(r.time),rg)),latest=inPeriod[0],daily=new Map();if(rg!=='day')for(const item of inPeriod){const day=recordDay(item.time),key=`${day.getFullYear()}-${day.getMonth()+1}-${day.getDate()}`;if(!daily.has(key))daily.set(key,item);}const visible=(rg==='day'?inPeriod:[...daily.values()]).reverse(),labels=visible.length?visible.map(r=>rg==='day'?(r.time.match(/\d{2}:\d{2}/)?.[0]||'--'):calendarDay(recordDay(r.time))):mockLabels(rg);
    const plot=chart(visible.length?visible.map(r=>r.value):Array(labels.length).fill(null),{kind:'scatter',labels,min:77,max:81,unit:' kg',color:C.mint,aria:'体重变化趋势',sources:visible.map(r=>r.source),pointTimes:visible.map(r=>r.time),source:choice,dynamicPeriod:true});
    const heroPart=hero({label:periodHeroLabel('当日最近一次体重'),value:latest?latest.value.toFixed(1):'--',unit:'kg',time:latest?fullDetailTime(latest.time):'--',sourceName:latest?latest.source:choice,accent:'mint'});
    const hasComposition=allowed.has('华为运动健康')&&inPeriod.some(r=>r.source==='华为运动健康');
    const composition=hasComposition?stats([['BMI','26.4',''],['体脂率','25.1','%'],['肌肉量','55.8','kg'],['本期测量',String(inPeriod.length),'次']]):stats([['BMI','--',''],['体脂率','--','%'],['肌肉量','--','kg'],['本期测量',inPeriod.length?String(inPeriod.length):'--','次']]);
    const entries=chosen.map(r=>({title:r.source==='手动录入'?'手动记录':'体重测量',value:`${r.value.toFixed(1)} kg`,time:r.time,source:r.source,icon:'weight'}));
    return header('体重与体成分')+heroPart+`<div class="action-row"><button class="primary-button full" data-action="add-weight">${icon('plus')} 记录体重</button></div>`+rangeTabs(true)+chartCard(rg==='day'?'当日全部体重测量':'每日最新体重',plot)+sectionTitle('其他体成分')+composition+sectionTitle('测量记录')+(entries.length?records(entries):emptyRecords());
  }

  function mascot(){return `<svg class="mascot" viewBox="0 0 110 105" role="img" aria-label="心脏加吉祥物"><defs><radialGradient id="mg"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f7f5ff"/><stop offset="1" stop-color="#a8bdf7"/></radialGradient><linearGradient id="mb" x2="0" y2="1"><stop stop-color="#a9d4ff"/><stop offset="1" stop-color="#b8a7ff"/></linearGradient></defs><path d="M56 15C46 9 51 2 58 6c4 2 4 6 2 8 6-5 13-2 10 4-2 4-10 7-14 8" fill="#ff607c"/><path d="M24 78C19 48 31 20 56 20c29 0 43 29 34 58-5 17-65 18-66 0Z" fill="url(#mg)" stroke="#d7def5"/><ellipse cx="56" cy="82" rx="29" ry="13" fill="url(#mb)" opacity=".8"/><ellipse cx="23" cy="68" rx="8" ry="17" fill="#c5d4f9"/><ellipse cx="90" cy="68" rx="8" ry="17" fill="#c5d4f9"/><ellipse cx="40" cy="54" rx="13" ry="15" fill="#fff" stroke="#30323c" stroke-width="1.5"/><ellipse cx="72" cy="54" rx="13" ry="15" fill="#fff" stroke="#30323c" stroke-width="1.5"/><circle cx="42" cy="55" r="8" fill="#22232b"/><circle cx="70" cy="55" r="8" fill="#22232b"/><circle cx="39" cy="51" r="3" fill="#fff"/><circle cx="67" cy="51" r="3" fill="#fff"/><path d="M52 68q4 4 8 0" fill="none" stroke="#b77f94" stroke-width="2" stroke-linecap="round"/></svg>`;}
  function miniEcg(){return `<svg class="home-chart" viewBox="0 0 310 82" role="img" aria-label="心电图"><path d="M0 50H45l7-2 4-9 4 23 4-50 4 41 4-4h39l7-2 4-9 4 23 4-50 4 41 4-4h37l7-2 4-9 4 23 4-50 4 41 4-4h50" fill="none" stroke="#ff5367" stroke-width="1.5"/></svg>`;}
  function homeMetricCard(route,title,value,unit,ic,accent,time){return `<button class="home-card ${accent}" data-route="${route}"><span class="title">${e(title)}</span><small>${e(time)}</small><div class="value">${e(value)}<span>${e(unit)}</span></div><span class="float-icon">${icon(ic)}</span></button>`;}
  function homeHotspot(route,label,x,y,width,height){return `<button type="button" class="home-hotspot" data-route="${route}" aria-label="查看${label}" style="left:${x/375*100}%;top:${y/1568*100}%;width:${width/375*100}%;height:${height/1568*100}%"></button>`;}
  function homeExternalHotspot(href,label,x,y,width,height){return `<a class="home-hotspot" href="${href}" aria-label="${label}" style="left:${x/375*100}%;top:${y/1568*100}%;width:${width/375*100}%;height:${height/1568*100}%"></a>`;}
  function renderHome(){return `<div class="home-reference"><img src="assets/home-reference.png" width="375" height="1678" alt="心脏+首页">${homeHotspot('heart','心率',16,190,167,86)}${homeHotspot('hrv','心率变异性',193,190,166,86)}${homeExternalHotspot('ecg/record-lists.html?view=ecg&from=health','查看心电图记录',16,291,343,214)}${homeExternalHotspot('ecg/record-lists.html?view=ecg&from=health','查看历史心电图',99,507,183,47)}${homeHotspot('activity','活动总览',16,642,343,160)}${homeHotspot('sleep','睡眠',16,913,343,195)}${homeHotspot('oxygen','血氧',16,1118,167,139)}${homeHotspot('temperature','手腕温度',193,1118,166,139)}${homeHotspot('weight','体重',16,1264,167,122)}${homeHotspot('diet','饮食热量',193,1264,166,122)}${homeHotspot('bp','血压',16,1394,167,154)}${homeHotspot('metrics','全部指标',193,1394,166,154)}</div>`;}

  function heartMockRecords(sourceName='苹果健康'){
    const samples=[['睡眠时心率',65,'00:45'],['睡眠时心率',68,'02:20'],['睡眠时心率',67,'03:10'],['睡眠时心率',66,'05:25'],['日常心率',69,'07:30'],['静息心率',63,'07:46'],['日常心率',70,'09:15'],['日常心率',78,'11:00'],['日常心率',74,'13:20'],['日常心率',84,'15:10'],['运动心率',92,'16:12'],['日常心率',75,'18:25'],['睡眠时心率',72,'00:40'],['睡眠时心率',63,'02:15'],['睡眠时心率',73,'03:05'],['睡眠时心率',74,'05:20'],['日常心率',76,'09:10'],['日常心率',70,'11:05'],['日常心率',81,'13:15'],['日常心率',76,'15:05'],['运动心率',84,'16:07'],['日常心率',69,'18:20']];
    const sourceOffset=sourceType(sourceName)==='HELOWIN WATCH H1'?2+[...sourceName].reduce((sum,char)=>sum+char.charCodeAt(0),0)%3:0;
    const today=samples.map(([title,value,clock])=>({title,value:`${value+sourceOffset} bpm`,time:`今天 ${clock}`,source:sourceName,icon:title==='运动心率'?'activity':title==='睡眠时心率'?'sleep':'heart',statusTier:0}));
    const history=Array.from({length:14},(_,index)=>index+1).flatMap(age=>samples.map(([title,value,clock],index)=>{
      const statusTier=age%3;
      const demoValue=clock==='18:25'?[null,98,108][statusTier]:null;
      const bpm=demoValue??Math.max(55,Math.min(105,value+sourceOffset+statusTier-1+(index%4===0?1:0)));
      return {title,value:`${bpm} bpm`,time:`${age===1?'昨天':`${age}天前`} ${clock}`,source:sourceName,icon:title==='运动心率'?'activity':title==='睡眠时心率'?'sleep':'heart',statusTier};
    }));
    return [...today,...history];
  }
  const heartAssessmentMetrics=[
    {key:'tension',label:'心脏张力指数',values:[43,51,58,66,78,99],color:C.pink},
    {key:'regulation',label:'心脏调节指数',values:[68,58,62,56,64,60],color:C.blue},
    {key:'cardiovascular',label:'心血管指数',values:[24,50,56,61,65,69],color:C.mint}
  ];
  const heartAssessmentScale={
    thresholds:assessmentThresholds,
    tiers:['警惕','关注','良好'],
    tones:['alert','watch','good'],
    reference:{min:60,max:100}
  };
  function assessmentTier(scale,value){return value<scale.thresholds[0]?0:value<scale.thresholds[1]?1:2;}
  function assessmentReferenceText(scale){return `${scale.reference.min}–${scale.reference.max}%`;}
  function assessmentTrackStyle(scale){
    const [low,middle,high]=scale.tones.map(tone=>assessmentColors[tone]);
    return `--range-low:${scale.thresholds[0]}%;--range-high:${scale.thresholds[1]}%;--range-color-1:${low};--range-color-2:${middle};--range-color-3:${high}`;
  }
  function heartAssessmentSessions(sourceName){
    if(!['24小时心电贴','HELOWIN WATCH H1','心电卡片'].includes(sourceType(sourceName)))return [];
    const times=['02:00','06:00','10:00','14:00','18:00','22:00'];
    return Array.from({length:15},(_,age)=>times.map((time,index)=>{
      const variation=(age?(age+index)%5-2:0)+(sourceType(sourceName)==='HELOWIN WATCH H1'?1:0),values=Object.fromEntries(heartAssessmentMetrics.map(metric=>[metric.key,Math.min(100,Math.max(0,metric.values[index]+variation))]));
      return {values,time:`${age===0?'今天':age===1?'昨天':`${age}天前`} ${time}`,source:sourceName};
    })).flat();
  }
  function heartAssessmentRecords(metric,sourceName){return heartAssessmentSessions(sourceName).map(session=>({title:metric.label,value:`${session.values[metric.key]}%`,time:session.time,source:session.source,icon:'pulse'}));}
  function heartAssessmentSection(sourceName){
    const external=platformNames.includes(sourceName),selected=state.heartAssessmentMetric,metric=heartAssessmentMetrics.find(item=>item.key===selected)||heartAssessmentMetrics[0],records=external?[]:heartAssessmentRecords(metric,sourceName),isDay=currentRange()==='day',trend=recordTrend(records,isDay?'latest':'range',recordNumber,false),plot=chart(trend.values,{kind:isDay?'scatter':'range',labels:trend.labels,min:0,max:100,unit:'%',color:metric.color,aria:`${metric.label}趋势`,pointTitle:metric.label,source:sourceName,pointTimes:trend.times,dynamicPeriod:true,referenceRange:heartAssessmentScale.reference});
    const metricTabs=tabs(heartAssessmentMetrics.map(item=>[item.key,item.label]),metric.key,'heart-assessment-metric').replace('class="segmented"','class="segmented heart-assessment-tabs"').replace('aria-label="视图切换"','aria-label="心脏健康评估指标切换"');
    return `<div class="surface chart-card heart-assessment-card"><div class="chart-heading"><h2>心脏健康评估</h2></div>${metricTabs}<div class="chart-box">${chartSupportState(plot,external?'仅支持好络维设备':'')}</div></div>`;
  }
  function heartDayRangeChart(period,sourceName='苹果健康'){
    const w=330,h=180,l=32,r=10,t=16,b=30,plotW=w-l-r,plotH=h-t-b,x=hours=>l+hours/24*plotW,y=value=>t+(110-value)/60*plotH;
    let out=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="按24小时分布的当日心率范围，灰色区域为睡眠时段">${referenceBandSvg(referenceRanges.heart,50,110,l,plotW,y)}<rect class="heart-sleep-band" x="${l}" y="${t}" width="${x(7+35/60)-l}" height="${plotH}" rx="5" fill="#edf0f5" fill-opacity=".4"/><rect class="heart-sleep-band" x="${x(21+5/60)}" y="${t}" width="${w-r-x(21+5/60)}" height="${plotH}" rx="5" fill="#edf0f5" fill-opacity=".4"/><text x="${l+7}" y="${t+13}" font-size="9" fill="#8f98a8">睡眠</text>`;
    for(const value of [110,80,50]){const yy=y(value);out+=`<line x1="${l}" x2="${w-r}" y1="${yy}" y2="${yy}" stroke="${C.grid}" stroke-width="1"/><text x="2" y="${yy+3}" font-size="9" fill="${C.muted}">${value}</text>`;}
    for(let bucket=0;bucket<24;bucket++){const values=period.filter(record=>{const clock=String(record.time).match(/(\d{2}):(\d{2})/);return clock&&Number(clock[1])===bucket;}).map(recordNumber).filter(value=>value!==null);if(!values.length)continue;const low=Math.min(...values),high=Math.max(...values),xx=x(bucket+.5),top=y(high),bottom=y(low),start=String(bucket).padStart(2,'0'),end=String(bucket+1).padStart(2,'0'),detail=detailData('当日心率范围',`${low}–${high} bpm`,`${start}:00–${end}:00`,sourceName);out+=`<g class="heart-range-marker" data-detail="${detail}" tabindex="0" role="button" aria-label="${start}时到${end}时，心率${low}到${high}次每分钟"><line x1="${xx}" x2="${xx}" y1="${top}" y2="${bottom}" stroke="${C.pink}" stroke-width="6" stroke-linecap="round" opacity=".75"/><circle cx="${xx}" cy="${top}" r="4" fill="${C.pink}"/><circle cx="${xx}" cy="${bottom}" r="4" fill="#fff" stroke="${C.pink}" stroke-width="2"/></g>`;}
    for(const hour of [0,6,12,18,24])out+=`<text x="${x(hour)}" y="${h-6}" font-size="9" text-anchor="${hour===0?'start':hour===24?'end':'middle'}" fill="${C.muted}">${String(hour).padStart(2,'0')}:00</text>`;
    return out+'</svg>';
  }
  function renderHeart(){
    const sourceName=selectedSource('heart'),rg=currentRange(),all=heartMockRecords(sourceName),period=periodRecords(all),numbers=period.map(recordNumber).filter(v=>v!==null),resting=period.filter(r=>r.title==='静息心率').map(recordNumber),sleeping=period.filter(r=>r.title==='睡眠时心率').map(recordNumber),trend=rg==='day'?null:recordTrend(all,'range');
    const plot=rg==='day'?heartDayRangeChart(period,sourceName):chart(trend.values,{kind:'range',labels:trend.labels,min:50,max:110,unit:' bpm',color:C.pink,aria:'每日心率范围',pointTitle:'每日心率范围',source:sourceName,pointTimes:trend.times,dynamicPeriod:true,referenceRange:referenceRanges.heart});
    const average=items=>items.length?String(Math.round(items.reduce((sum,value)=>sum+value,0)/items.length)):'--';
    const summary=[['心率范围',numbers.length?`${Math.min(...numbers)}–${Math.max(...numbers)}`:'--','bpm'],['平均心率',average(numbers),'bpm'],['静息心率',rg==='day'?average(resting):resting.length?`${Math.min(...resting)}–${Math.max(...resting)}`:'--','bpm'],['睡眠时心率',sleeping.length?`${Math.min(...sleeping)}–${Math.max(...sleeping)}`:'--','bpm']];
    const heroPart=rg==='day'?recentMetricHero('heart',all):'';
    return header('心率')+readyContent(heroPart+rangeTabs()+stats(summary,'heart-summary')+chartCard(rg==='day'?'当日心率范围':'每日心率范围',plot)+heartAssessmentSection(sourceName)+sectionTitle('全部数据')+records(all));
  }
  function activityMenu(){const items=[['activeCalories','活动热量','115 / 200 kcal','flame'],['exerciseMinutes','运动分钟','28 / 60 分钟','clock'],['standHours','站立小时','1 / 6 小时','stand'],['steps','步数','12083 / 30000 步','steps'],['distance','距离','1.6 km','flag']];return `<div class="activity-menu">${items.map(([route,label,value,ic])=>`<button class="activity-link" data-route="${route}"><span style="color:${route==='activeCalories'?C.pink:route==='exerciseMinutes'?C.mint:C.blue}">${icon(ic)}</span><small style="display:block;margin-top:4px">${label}</small><strong>${value}</strong></button>`).join('')}</div>`;}
  function renderActivity(){const rg=currentRange(),values=rg==='day'?[5,12,14,18,16,19,23,8]:numberSeries(rg,143,37,4);return header('活动总览','目标与运动记录')+readyContent(`<div class="surface activity-overview"><div class="top">${ringSvg(128)}<div class="ring-values"><div><i style="background:${C.pink}"></i><strong>115</strong> / 200 kcal</div><div><i style="background:${C.mint}"></i><strong>28</strong> / 60 分钟</div><div><i style="background:${C.blue}"></i><strong>1</strong> / 6 小时</div></div></div>${activityMenu()}</div>`+rangeTabs(true)+chartCard(rg==='day'?'今日分时活动热量':'活动热量趋势',chart(values,{kind:'bar',min:0,max:rg==='day'?32:220,unit:' kcal',color:C.pink,aria:'活动热量趋势',source:'苹果健康'}),'目标按各历史日期当时生效的设置计算。')+sectionTitle('运动记录')+records([{title:'户外步行',value:'28 分钟',time:'今天 16:00',source:'苹果健康',icon:'activity'}]));}
  function emptyRings(){return `<svg class="rings" viewBox="0 0 112 112" width="128" height="128" role="img" aria-label="活动记录暂无数值">${[49,39,29].map(r=>`<circle cx="56" cy="56" r="${r}" fill="none" stroke="#eef0f5" stroke-width="6"/>`).join('')}</svg>`;}
  function renderActivityHuawei(){const rg=currentRange(),items=[['activeCalories','活动热量','-- / 200 kcal','flame'],['exerciseMinutes','运动分钟','-- / 60 分钟','clock'],['standHours','站立小时','-- / 6 小时','stand'],['steps','步数','-- / 30000 步','steps'],['distance','距离','-- km','flag']];return header('活动总览')+`<div class="surface activity-overview"><div class="top">${emptyRings()}<div class="ring-values"><div><i style="background:${C.pink}"></i><strong>--</strong> / 200 kcal</div><div><i style="background:${C.mint}"></i><strong>--</strong> / 60 分钟</div><div><i style="background:${C.blue}"></i><strong>--</strong> / 6 小时</div></div></div><div class="activity-menu">${items.map(([route,label,value,ic])=>`<button class="activity-link" data-route="${route}"><span>${icon(ic)}</span><small style="display:block;margin-top:4px">${label}</small><strong>${value}</strong></button>`).join('')}</div></div>`+rangeTabs(true)+blankChart(rg==='day'?'今日分时活动热量':'活动热量趋势',{kind:'bar',min:0,max:rg==='day'?32:220,unit:' kcal',color:C.pink})+sectionTitle('运动记录')+emptyRecords();}
  function activityDate(){const now=new Date(),date=new Date(now.getFullYear(),now.getMonth(),now.getDate());date.setDate(date.getDate()+state.activityDateOffset);return date;}
  function activityDateKey(date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
  function activityAge(date){const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),day=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);return Math.round((today-day)/86400000);}
  function activityDayData(date){if(selectedSource('activity')!=='苹果健康')return null;const age=activityAge(date),recent=[{calories:115,minutes:28,stand:1,steps:12083,distance:1.6},{calories:104,minutes:22,stand:2,steps:10564,distance:2.3},{calories:132,minutes:37,stand:4,steps:13420,distance:2.1}];if(age<0||age>60)return null;if(age<recent.length)return recent[age];const wave=Math.sin(age*1.71),slow=Math.cos(age*.47),steps=Math.round(10700+wave*2700+slow*1300);return {calories:Math.round(119+wave*32+slow*18),minutes:Math.max(8,Math.round(30+wave*11+slow*7)),stand:Math.max(1,Math.min(6,Math.round(3+wave+slow))),steps,distance:Math.max(.5,Math.round((steps/6900+slow*.3)*10)/10)};}
  function activityRings(size,data){const metrics=[['calories',200,49,C.pink],['minutes',60,39,C.mint],['stand',6,29,C.blue]];return `<svg class="rings" viewBox="0 0 112 112" width="${size}" height="${size}" role="img" aria-label="活动进度">${metrics.map(([key,goal,r,color])=>{const length=2*Math.PI*r,progress=data?Math.min(1,Math.max(0,data[key]/goal)):0;return `<circle cx="56" cy="56" r="${r}" fill="none" stroke="#e9edf4" stroke-width="7"/><circle cx="56" cy="56" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${progress*length} ${length}" transform="rotate(-90 56 56)"/>`;}).join('')}</svg>`;}
  function activityWeekStrip(){const selected=activityDate(),monday=new Date(selected);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));const weekdays=['一','二','三','四','五','六','日'],today=new Date();today.setHours(0,0,0,0);return `<div class="activity-date-controls"><button class="activity-week-arrow" data-activity-week="-1" aria-label="上一周">${icon('back')}</button><button class="activity-date-title" data-action="activity-calendar" aria-label="打开日历选择日期">${fullDate(selected)} 星期${'日一二三四五六'[selected.getDay()]} ${icon('calendar')}</button><button class="activity-week-arrow" data-activity-week="1" aria-label="下一周" ${selected>=today?'disabled':''}>${icon('right')}</button></div><div class="activity-week-strip">${weekdays.map((weekday,i)=>{const date=new Date(monday);date.setDate(date.getDate()+i);const future=date>today,active=activityDateKey(date)===activityDateKey(selected);return `<button class="activity-week-day${active?' active':''}" data-activity-date="${activityDateKey(date)}" aria-label="${fullDate(date)}" ${future?'disabled':''}><span>${weekday}</span><strong>${date.getDate()}</strong>${activityRings(34,activityDayData(date))}</button>`;}).join('')}</div>`;}
  function activityDayCard(){const date=activityDate(),data=activityDayData(date),items=[['activeCalories','flame','活动热量',data?String(data.calories):'--','/ 200 kcal',C.pink],['exerciseMinutes','clock','运动分钟',data?String(data.minutes):'--','/ 60 分钟',C.mint],['standHours','stand','站立小时',data?String(data.stand):'--','/ 6 小时',C.blue],['steps','steps','步数',data?String(data.steps):'--','/ 30000 步',C.blue],['distance','flag','距离',data?data.distance.toFixed(1):'--','km',C.purple]];return `<div class="surface activity-day-card"><div class="activity-day-top">${activityRings(130,data)}</div><div class="activity-metric-list">${items.map(([route,ic,label,value,unit,color])=>`<button class="activity-metric-row" data-route="${route}" aria-label="查看${label}详情"><span class="activity-metric-icon" style="color:${color}">${icon(ic)}</span><span class="activity-metric-name">${label}</span><strong>${value} <small>${unit}</small></strong><span class="activity-metric-chevron">${icon('right')}</span></button>`).join('')}</div></div>`;}
  function activityCalendarMonth(offset){const today=new Date(),first=new Date(today.getFullYear(),today.getMonth()+offset,1),days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),leading=first.getDay(),selected=activityDateKey(activityDate()),todayKey=activityDateKey(today);return `<section class="activity-calendar-month"><h3>${first.getFullYear()}年${first.getMonth()+1}月</h3><div class="activity-calendar-grid">${Array.from({length:leading},()=>'<span></span>').join('')}${Array.from({length:days},(_,index)=>{const date=new Date(first.getFullYear(),first.getMonth(),index+1),key=activityDateKey(date),future=key>todayKey;return `<button data-activity-date="${key}" class="activity-calendar-day${key===selected?' selected':''}" aria-label="${fullDate(date)}" ${future?'disabled':''}><span>${index+1}</span>${activityRings(40,activityDayData(date))}</button>`;}).join('')}</div></section>`;}
  function showActivityCalendar(){sheetRoot.innerHTML=`<div class="sheet-overlay" data-action="overlay"><div class="sheet activity-calendar-sheet" role="dialog" aria-modal="true" aria-label="选择时间"><div class="sheet-handle"></div><div class="activity-calendar-head"><h2>选择时间</h2><button data-action="close-sheet" aria-label="关闭">×</button></div><div class="activity-calendar-weekdays">${['日','一','二','三','四','五','六'].map(day=>`<span>${day}</span>`).join('')}</div><div class="activity-calendar-scroll">${Array.from({length:6},(_,index)=>activityCalendarMonth(index-5)).join('')}</div></div></div>`;sheetRoot.querySelector?.('.activity-calendar-head button')?.focus?.();sheetRoot.querySelector?.('.activity-calendar-day.selected')?.scrollIntoView?.({block:'center'});}
  function selectActivityDate(value){const match=String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!match)return;const date=new Date(Number(match[1]),Number(match[2])-1,Number(match[3])),now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());if(date>today||date.getMonth()!==Number(match[2])-1)return;state.activityDateOffset=activityAge(date)*-1;closeSheet();render(false);}
  function renderActivityCalendar(){const date=activityDate(),data=activityDayData(date),record=data?recordRow({title:'运动记录',value:`${data.minutes} 分钟`,time:`${fullDate(date)} 16:00`,source:selectedSource('activity'),icon:'activity'}):emptyRecords();return header('活动总览')+activityWeekStrip()+activityDayCard()+sectionTitle('全部数据')+(data?`<div class="record-list">${record}</div>`:record);}
  const activityConfig={
    activeCalories:{title:'活动热量',value:'115',unit:'kcal',source:'苹果健康',accent:'pink',color:C.pink,base:118,span:33,goal:'200 kcal',summary:[['今日累计','115','kcal'],['每日目标','200','kcal'],['目标进度','58','%'],['有记录天数','7','天']],note:'仅统计活动消耗；不包含静息能量和饮食摄入。'},
    exerciseMinutes:{title:'运动分钟',value:'28',unit:'分钟',source:'苹果健康',accent:'mint',color:C.mint,base:35,span:12,goal:'60 分钟',summary:[['今日累计','28','分钟'],['每日目标','60','分钟'],['目标进度','47','%'],['运动记录','2','次']],note:'苹果运动时间与华为中高强度运动时长分来源展示。'},
    standHours:{title:'站立小时',value:'1',unit:'小时',source:'苹果健康',accent:'blue',color:C.blue,base:5,span:2,goal:'6 小时',summary:[['今日达成','1','小时'],['每日目标','6','小时'],['本周最高','6','小时'],['来源','苹果健康','']],note:'依据苹果站立小时样本；暂无华为同口径字段。'},
    steps:{title:'步数',value:'12083',unit:'步',source:'苹果健康',accent:'blue',color:C.blue,base:11200,span:3800,goal:'30000 步',summary:[['今日累计','12083','步'],['每日目标','30000','步'],['本周日均','10962','步'],['目标进度','40','%']],note:'重叠设备样本不直接相加。'},
    distance:{title:'距离',value:'1.6',unit:'km',source:'苹果健康',accent:'purple',color:C.purple,base:2.1,span:.8,goal:'步行／跑步',summary:[['今日距离','1.6','km'],['步行／跑步','1.6','km'],['骑行距离','0','km'],['本周累计','14.7','km']],note:'步行／跑步与骑行分类型展示，当前顶部为步行／跑步距离。'}
  };
  function standGrid(hours=1){const w=330,h=88,l=16,r=8,plotW=w-l-r,x=hour=>l+hour/24*plotW,hasData=hasMockSamplesInPeriod();let svg=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="当日24小时站立达成情况"><rect x="${l}" y="24" width="${plotW}" height="25" rx="6" fill="#edf1f7"/>`;for(let i=0;i<24;i++){const active=hasData&&i>=10&&i<10+hours,from=x(i)+1,to=x(i+1)-1;svg+=`<rect x="${from}" y="24" width="${to-from}" height="25" rx="3" fill="${active?C.blue:'#e5eaf3'}" data-detail="${detailData('站立小时',active?'已达成':'未达成',`${String(i).padStart(2,'0')}:00–${String(i+1).padStart(2,'0')}:00`,selectedSource('activity'))}" tabindex="0" role="button" aria-label="${i}时${active?'已达成':'未达成'}"/>`;}for(const hour of [0,6,12,18,24])svg+=`<text x="${x(hour)}" y="${h-7}" font-size="9" text-anchor="${hour===0?'start':hour===24?'end':'middle'}" fill="${C.muted}">${String(hour).padStart(2,'0')}:00</text>`;return `<div class="surface card-padding"><div class="chart-heading"><h2>当日逐小时达成</h2></div><div class="chart-box">${svg}</svg></div></div>`;}
  function exerciseTimeline(minutes=28){const w=330,h=86,l=16,r=8,plotW=w-l-r,x=minute=>l+minute/1440*plotW,hasData=hasMockSamplesInPeriod(),first=Math.min(18,minutes),second=Math.max(0,minutes-first),sessions=[{title:'户外步行',start:16*60,duration:first,color:C.mint},{title:'室内训练',start:19*60+10,duration:second,color:C.blue}];let svg=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="当日24小时运动时段"><rect x="${l}" y="23" width="${plotW}" height="20" rx="10" fill="#f1f3f7"/>`;if(hasData)for(const session of sessions){if(!session.duration)continue;const left=x(session.start),width=Math.max(5,x(session.start+session.duration)-left),start=`${String(Math.floor(session.start/60)).padStart(2,'0')}:${String(session.start%60).padStart(2,'0')}`,endMinute=session.start+session.duration,end=`${String(Math.floor(endMinute/60)).padStart(2,'0')}:${String(endMinute%60).padStart(2,'0')}`;svg+=`<rect x="${left}" y="23" width="${width}" height="20" rx="5" fill="${session.color}" data-detail="${detailData(session.title,`${session.duration} 分钟`,`${start}–${end}`,selectedSource('activity'))}" tabindex="0" role="button" aria-label="${start}至${end}${session.title}${session.duration}分钟"/>`;}for(const hour of [0,6,12,18,24])svg+=`<text x="${x(hour*60)}" y="${h-7}" font-size="9" text-anchor="${hour===0?'start':hour===24?'end':'middle'}" fill="${C.muted}">${String(hour).padStart(2,'0')}:00</text>`;return `<div class="surface card-padding"><div class="chart-heading"><h2>当日运动时段</h2></div><div class="chart-box">${svg}</svg></div></div>`;}
  function renderActivityMetric(key){const c=activityConfig[key],rg=currentRange(),isDay=rg==='day',units={activeCalories:' kcal',exerciseMinutes:' 分钟',standHours:' 小时',steps:' 步',distance:' km'};let values;if(key==='distance'){values=isDay?[0,.2,.1,.4,.3,0,.6,0]:numberSeries(rg,21,8,3).map(x=>x/10);}else{values=numberSeries(rg,isDay?c.base/8:c.base,isDay?c.span/8:c.span,2);if(isDay&&key==='steps')values=[230,430,890,1670,1820,2240,3000,1803];if(isDay&&key==='activeCalories')values=[5,12,14,18,16,19,23,8];}if(!isDay)values[values.length-1]=Number(c.value);let plot=isDay&&key==='standHours'?standGrid():isDay&&key==='exerciseMinutes'?exerciseTimeline():chartCard(isDay?'今日分时统计':'每日趋势',chart(values,{kind:'bar',min:0,max:key==='steps'?(isDay?3500:18000):key==='distance'?(isDay?1:4.5):key==='activeCalories'?(isDay?32:220):key==='standHours'?(isDay?2:9):(isDay?16:65),unit:units[key],color:c.color,aria:`${c.title}趋势`,source:c.source}),'仅依据实际采样粒度绘图；日总量不平均拆分为逐小时数据。');return header(c.title,'当日目标与历史趋势')+readyContent(hero({label:key==='distance'?'今日步行／跑步距离':`今日${c.title}`,value:c.value,unit:c.unit,time:'今天 18:25 更新',sourceName:c.source,accent:c.accent,note:c.note})+rangeTabs()+plot+sectionTitle('统计摘要')+stats(c.summary)+sectionTitle('相关记录')+records([{title:c.title,value:`${c.value} ${c.unit}`,time:'今天 18:25',source:c.source,icon:key==='activeCalories'?'flame':key==='distance'?'flag':key==='steps'?'steps':'activity'},{title:'昨日记录',value:key==='steps'?'10564 步':key==='distance'?'2.3 km':`${Math.round(c.base)} ${c.unit}`,time:'昨天 21:10',source:c.source,icon:'calendar'}]));}

  function renderActivityMetricForPeriod(key){
    if(currentRange()!=='day')return renderActivityMetricPeriodTrend(key);
    const date=periodBounds('day').start,data=activityDayData(date),c=activityConfig[key],sourceName=selectedSource('activity');
    if(!data)return renderEmptyMetric(key,sourceName);
    const field={activeCalories:'calories',exerciseMinutes:'minutes',standHours:'stand',steps:'steps',distance:'distance'}[key],value=data[field],unit=c.unit,goal={activeCalories:200,exerciseMinutes:60,standHours:6,steps:30000}[key],progress=goal?String(Math.round(value/goal*100)):null;
    const baseValues={activeCalories:[5,12,14,18,16,19,23,8],steps:[230,430,890,1670,1820,2240,3000,1803],distance:[0,.2,.1,.4,.3,0,.6,0]}[key],precision=key==='distance'?10:1,scaled=baseValues?baseValues.map(n=>Math.round(n*value/Number(c.value)*precision)/precision):[];
    const plot=key==='standHours'?standGrid(value):key==='exerciseMinutes'?exerciseTimeline(value):chartCard('当日分时统计',chart(scaled,{kind:'bar',min:0,max:key==='steps'?3500:key==='distance'?1:32,unit:` ${unit}`,color:c.color,aria:`${c.title}趋势`,source:sourceName}));
    const summary=key==='distance'?[['记录类型','步行／跑步',''],['数据记录','1','条']]:[['每日目标',String(goal),unit],['目标进度',progress,'%']];
    const display=key==='distance'?value.toFixed(1):String(value),record={title:c.title,value:`${display} ${unit}`,time:`${fullDate(date)} 18:25`,source:sourceName,icon:key==='activeCalories'?'flame':key==='distance'?'flag':key==='steps'?'steps':'activity'};
    return header(c.title)+hero({label:key==='distance'?'当日步行／跑步距离':`当日${c.title}`,value:display,unit,time:`${fullDate(date)} 18:25 更新`,sourceName,accent:c.accent})+rangeTabs()+plot+stats(summary)+sectionTitle('全部数据')+`<div class="record-list">${recordRow(record)}</div>`;
  }
  function renderActivityMetricPeriodTrend(key){
    const c=activityConfig[key],range=currentRange(),field={activeCalories:'calories',exerciseMinutes:'minutes',standHours:'stand',steps:'steps',distance:'distance'}[key],sourceName=selectedSource('activity'),{start,end}=periodBounds(range),dates=[];
    for(const date=new Date(start);date<end;date.setDate(date.getDate()+1))dates.push(new Date(date));
    const samples=dates.map(date=>({date,data:activityDayData(date)})),valid=samples.filter(item=>item.data),values=samples.map(item=>item.data?item.data[field]:null),labels=dates.map((date,i)=>range==='week'?['一','二','三','四','五','六','日'][i]:String(date.getDate())),total=valid.reduce((sum,item)=>sum+item.data[field],0),display=valid.length?(key==='distance'?total.toFixed(1):String(total)):'--',average=valid.length?(key==='distance'?(total/valid.length).toFixed(1):String(Math.round(total/valid.length))):'--';
    const plot=chartCard('每日趋势',chart(values,{kind:'bar',labels,min:0,max:{activeCalories:220,exerciseMinutes:65,standHours:7,steps:19000,distance:5}[key],unit:` ${c.unit}`,color:c.color,aria:`${c.title}每日趋势`,source:sourceName,pointTimes:dates.map(fullDate),dynamicPeriod:true}));
    const items=valid.map(({date,data})=>({title:c.title,value:`${key==='distance'?data[field].toFixed(1):data[field]} ${c.unit}`,time:`${fullDate(date)} 18:25`,source:sourceName,icon:key==='steps'?'steps':key==='distance'?'flag':'activity'})).reverse();
    return header(c.title)+hero({label:range==='week'?'本周累计':'本月累计',value:display,unit:c.unit,time:periodLabel(range),sourceName,accent:c.accent})+rangeTabs()+plot+stats([['有记录天数',valid.length?String(valid.length):'--','天'],['日均',average,c.unit]])+sectionTitle('全部数据')+records(items);
  }
  function sleepDuration(minutes){return minutes===null?'--':`${Math.floor(minutes/60)}小时${String(minutes%60).padStart(2,'0')}分`;}
  function sleepDurationMarkup(minutes){
    const hours=minutes===null?'--':Math.floor(minutes/60);
    const remainder=minutes===null?'--':String(minutes%60).padStart(2,'0');
    return `<span class="sleep-stage-time"><b>${hours}</b><small>小时</small><b>${remainder}</b><small>分</small></span>`;
  }
  function sleepSegmentDuration(minutes){
    return `<span class="sleep-stage-time"><b>${minutes}</b><small>分钟</small></span>`;
  }
  const sleepMinute=60000;
  const sleepWeekdays=['周一','周二','周三','周四','周五','周六','周日'];
  const sleepStages=[
    {key:'deep',label:'深度睡眠',color:'#c58ce5',demoRange:[18,25]},
    {key:'light',label:'核心睡眠',color:'#8869e5',demoRange:[45,55]},
    {key:'rem',label:'快速眼动',color:'#6c81e2',demoRange:[18,25]},
    {key:'awake',label:'清醒',color:'#70acf0',demoRange:[0,8]}
  ];
  const sleepSheetOpeners=new WeakMap();

  function sleepClock(date){
    return `${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
  }
  function sleepDateTime(date){return `${fullDate(date)} ${sleepClock(date)}`;}
  function sleepInterval(start,end){return `${sleepDateTime(start)}—${sleepDateTime(end)}`;}
  function sleepCompactInterval(start,end){
    return fullDate(start)===fullDate(end)
      ?`${sleepDateTime(start)}–${sleepClock(end)}`
      :`${calendarDay(start)} ${sleepClock(start)}–${calendarDay(end)} ${sleepClock(end)}`;
  }
  function sleepAt(day,minutes){
    const date=new Date(day);
    date.setHours(0,minutes,0,0);
    return date;
  }
  function sleepMinutes(start,end){return Math.round((end-start)/sleepMinute);}

  function sleepDemoNights(source){
    const type=sourceType(source);
    if(!sourceOptions.sleep.includes(type))return [];
    const today=sleepAt(new Date(),0);
    const watchOffset=type==='HELOWIN WATCH H1'?[...source].reduce((sum,char)=>sum+char.charCodeAt(0),0)%9+5:0;
    const shift=type==='华为运动健康'?18:watchOffset;
    const algorithmScores=[86,78,82,74,89,91,77,83]; // Example values returned by the sleep algorithm.
    const recentWatchRecords={
      0:{dateOffset:0,score:89},
      1:{dateOffset:1,score:81},
      3:{dateOffset:2,score:74}
    };
    const nights=[];
    for(let age=0;age<44;age++){
      if(age===2 || age%9===4 || (shift && age%8===5))continue;
      const watchRecord=type==='HELOWIN WATCH H1'?recentWatchRecords[age]:undefined;
      const day=new Date(today);
      day.setDate(day.getDate()-(watchRecord?.dateOffset??age));
      const start=sleepAt(day,-94+shift+(age*23)%118);
      const bed=sleepAt(start,start.getHours()*60+start.getMinutes()-15-age%8);
      const parts=[
        ['light',67+age%5*4],['deep',48-age%4*3],['light',48],['rem',34],
        ['awake',9+age%3],['light',60+shift],['deep',32],['rem',38],
        ['awake',7],['light',70-age%6*5],['rem',43]
      ];
      let cursor=start;
      const stages=parts.map(([key,minutes])=>{
        const begin=cursor;
        cursor=new Date(begin.getTime()+minutes*sleepMinute);
        return {key,start:begin,end:cursor};
      });
      const end=cursor;
      const rise=new Date(end.getTime()+(8+age%7)*sleepMinute);
      const minutes=stages.reduce((total,part)=>total+(part.key==='awake'?0:sleepMinutes(part.start,part.end)),0);
      const hasStages=shift?age%8!==2:age%10!==2;
      const platformScore=type==='华为运动健康'&&hasStages?66+(age*7)%23:null;
      const algorithmScore=hasStages?(watchRecord?.score??algorithmScores[(age+shift)%algorithmScores.length]):null;
      const assessment=hasStages?{onset:'良好',continuity:'一般'}:null;
      nights.push({day,source,start,end,bed:hasStages?bed:null,rise:hasStages?rise:null,stages:hasStages?stages:[],minutes,platformScore,algorithmScore,assessment});
    }
    return nights;
  }

  function sleepCard(title,body){
    return `<section class="surface sleep-card"><div class="chart-heading"><h2>${e(title)}</h2></div>${body}</section>`;
  }
  function sleepFacts(items){
    return `<dl class="sleep-facts">${items.map(([label,value])=>`<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`).join('')}</dl>`;
  }
  function sleepBedMinutes(night){
    return night?.bed&&night.rise?sleepMinutes(night.bed,night.rise):null;
  }
  function sleepStageAssessment(stage,fraction){
    const portion=Number((100*fraction).toFixed(1)),[low,high]=stage.demoRange;
    const status=portion<low?'low':portion>high?'high':'normal';
    return {fraction,portion,status};
  }
  function sleepStageSummary(night){
    if(!night?.stages.length)return [];
    const span=sleepMinutes(night.start,night.end);
    return sleepStages.map(stage=>{
      const minutes=night.stages.filter(part=>part.key===stage.key)
        .reduce((total,part)=>total+sleepMinutes(part.start,part.end),0);
      return {...stage,minutes,...sleepStageAssessment(stage,minutes/span)};
    });
  }

  function sleepScoreValue(night){
    if(!night?.stages?.length)return null;
    return night.platformScore??night.algorithmScore;
  }
  function sleepScoreRing(score,summary,{label='睡眠评分',average=false}={}){
    const hasScore=Number.isFinite(score);
    const segments=summary.filter(stage=>stage.fraction>0);
    const gap=segments.length>1?1.1:0;
    const available=100-gap*segments.length;
    let offset=0;
    const circles=segments.map(stage=>{
      const arc=stage.fraction*available;
      const segment=`<circle cx="56" cy="56" r="43" pathLength="100" fill="none" stroke="${stage.color}" stroke-width="10" stroke-dasharray="${arc} ${100-arc}" stroke-dashoffset="${-offset}"/>`;
      offset+=arc+gap;
      return segment;
    }).join('');
    const ring=circles||'<circle cx="56" cy="56" r="43" fill="none" stroke="#e7eaf5" stroke-width="10"/>';
    const number=`<strong aria-label="${hasScore?`${score} 分`:'暂无评分'}">${hasScore?score:average?'—':'--'}</strong>`;
    const center=average?`<span class="sleep-score-average"><small aria-hidden="true">平均</small>${number}</span>`:number;
    return `<span class="sleep-score-area" role="group" aria-label="${e(label)}"><span class="sleep-score"><svg viewBox="0 0 112 112" aria-hidden="true"><g transform="rotate(-90 56 56)">${ring}</g></svg>${center}</span></span>`;
  }
  const sleepScoreStatuses=[
    {key:'good',minimum:85,label:'睡眠良好'},
    {key:'fair',minimum:75,label:'睡眠一般'},
    {key:'poor',minimum:-Infinity,label:'睡眠较差'}
  ];
  function sleepScoreStatus(score){
    return Number.isFinite(score)?sleepScoreStatuses.find(status=>score>=status.minimum):null;
  }
  function sleepScoreBadge({key,label}){
    return `<img class="sleep-score-badge" src="ecg/assets/sleep-status-${key}.png" alt="${label}" width="86" height="86">`;
  }
  function sleepScoreWithStatus(score,summary,label){
    const ring=sleepScoreRing(score,summary,{label});
    const status=sleepScoreStatus(score);
    if(!status)return ring;
    return `<div class="sleep-score-with-status">${ring}<span class="sleep-score-sticker">${sleepScoreBadge(status)}<img class="sleep-score-connector" src="ecg/assets/sleep-status-connector.png" alt="" width="47" height="47"></span></div>`;
  }

  function sleepTimeline(night){
    const left=31,right=319;
    const start=+night.start,end=+night.end,span=end-start;
    const x=time=>left+(time-start)/span*(right-left);
    const ticks=[start];
    const tick=new Date(start);
    tick.setMinutes(0,0,0);
    tick.setHours(tick.getHours()+1);
    for(;+tick<end;tick.setHours(tick.getHours()+1)){
      if(+tick-ticks.at(-1)<span/9||end-tick<span/9)continue;
      ticks.push(+tick);
    }
    ticks.push(end);
    return {start,end,left,right,x,ticks};
  }

  function sleepTimelineLabels(timeline,y){
    return `<g class="sleep-chart-timeline">${timeline.ticks.map(time=>{
      const anchor=time===timeline.start?'start':time===timeline.end?'end':'middle';
      return `<text x="${timeline.x(time)}" y="${y}" font-size="9" fill="#52617b" text-anchor="${anchor}">${sleepClock(new Date(time))}</text>`;
    }).join('')}</g>`;
  }

  function sleepStageChart(night){
    const timeline=sleepTimeline(night);
    const {x,left,right}=timeline;
    const y=key=>18+(3-sleepStages.findIndex(stage=>stage.key===key))*27;
    const levels=sleepStages.map(stage=>`<line x1="${left}" x2="${right}" y1="${y(stage.key)+10}" y2="${y(stage.key)+10}" stroke="#edeefa" pointer-events="none"/>`).join('');
    const stages=night.stages;
    const connectors=stages.slice(1).map((part,i)=>{
      const previous=stages[i];
      if(+part.start!==+previous.end)return '';
      const xx=x(+part.start);
      return `<line x1="${xx}" x2="${xx}" y1="${y(previous.key)+10}" y2="${y(part.key)+10}" stroke="#c9c9e9" stroke-width="2" pointer-events="none"/>`;
    }).join('');
    const periods=stages.map(part=>{
      const stage=sleepStages.find(item=>item.key===part.key);
      const from=x(+part.start),to=x(+part.end);
      const time=sleepInterval(part.start,part.end),value=`${sleepMinutes(part.start,part.end)} 分钟`;
      const detail=attr({type:'sleep-stage',title:stage.label,start:+part.start,end:+part.end,source:night.source});
      return `<rect x="${from}" y="${y(stage.key)}" width="${to-from}" height="20" rx="${Math.min(4,(to-from)/2)}" fill="${stage.color}" data-sleep-stage-segment="${stage.key}" data-detail="${detail}" tabindex="0" role="button" aria-label="${e(`${stage.label}，${time}，${value}`)}"/>`;
    }).join('');
    const axis=sleepTimelineLabels(timeline,146);
    return `<svg viewBox="0 0 330 156" role="group" aria-label="按实际起止时间连续显示的睡眠分期">${levels}${connectors}${periods}${axis}</svg>`;
  }
  function sleepDongdongComment(body,extraClass=''){
    return `<div class="sleep-structure-comment${extraClass?` ${extraClass}`:''}"><img src="ecg/assets/dongdong.png" width="32" height="32" alt="咚咚"><p>${body}</p></div>`;
  }
  function sleepStructureDurations(items){
    return `<div class="sleep-structure-durations"><dl class="sleep-facts">${items.map(([label,minutes])=>`<div><dt>${label}</dt><dd>${sleepDurationMarkup(minutes)}</dd></div>`).join('')}</dl></div>`;
  }
  function sleepStageCards(summary,average=false){
    const stageTiles=summary.length?summary:sleepStages;
    const tileClass='stat-box sleep-stage-tile'+(average?' sleep-period-stage-tile':'');
    const cards=stageTiles.map(stage=>{
      const statusLabel={low:'偏低',normal:'正常',high:'偏高'}[stage.status];
      const percent=stage.portion===undefined?'--%':`${stage.portion.toFixed(1)}%`;
      const status=statusLabel?`<span class="sleep-stage-status ${stage.status}">${statusLabel}</span>`:'';
      const tile=`<span class="sleep-stage-tile-head"><span class="sleep-stage-name"><i style="background:${stage.color}" aria-hidden="true"></i>${average?'平均':''}${stage.label}</span><span class="sleep-stage-percent">${percent}</span></span>
        <span class="sleep-stage-tile-body">${sleepDurationMarkup(stage.minutes??null)}${status}</span>`;
      return summary.length
        ?`<button type="button" class="${tileClass}" data-sleep-stage-select="${stage.key}" aria-pressed="false">${tile}</button>`
        :`<div class="${tileClass} sleep-stage-tile-empty">${tile}</div>`;
    }).join('');
    return `<div class="stat-grid sleep-stage-grid" role="group" aria-label="${average?'平均睡眠分期':'睡眠分期数据'}">${cards}</div>`;
  }
  function sleepStructure(night,summary){
    const durationItems=[['卧床时长',sleepBedMinutes(night)],['睡眠时长',night?.minutes??null]];
    const durations=sleepStructureDurations(durationItems);
    const awakeCount=night?.stages.filter(part=>part.key==='awake').length??0;
    const {onset,continuity}=night?.assessment??{};
    const states=[
      onset?`入睡评估为${e(onset)}`:'',
      continuity?`睡眠连续性${e(continuity)}`:''
    ].filter(Boolean);
    const assessmentLine=states.length?`<br>${states.join('，')}。`:'';
    const commentary=summary.length
      ?`您在 <strong>${sleepClock(night.start)}</strong> 入睡，<strong>${sleepClock(night.end)}</strong> 起床，期间醒来 <strong>${awakeCount} 次</strong>。${assessmentLine}`
      :night?'这晚记录到了睡眠时长。等有分期数据，我再帮您看看各个睡眠阶段。':'这晚还没有睡眠记录。有记录后，我再帮您回顾睡得怎么样。';
    const chart=summary.length?`<div class="chart-box">${sleepStageChart(night)}</div>`:'';
    return `<div data-sleep-stage-view>${sleepCard('睡眠结构',durations+chart+sleepDongdongComment(commentary))}${sleepStageCards(summary)}</div>`;
  }

  function selectSleepStage(button){
    const view=button.closest('[data-sleep-stage-view]');
    const selected=button.getAttribute('aria-pressed')==='true'?'':button.dataset.sleepStageSelect;
    for(const tile of view.querySelectorAll('[data-sleep-stage-select]')){
      tile.setAttribute('aria-pressed',String(tile.dataset.sleepStageSelect===selected));
    }
    for(const segment of view.querySelectorAll('[data-sleep-stage-segment]')){
      segment.classList.toggle('sleep-stage-muted',Boolean(selected)&&segment.dataset.sleepStageSegment!==selected);
    }
  }

  const sleepHour=60*sleepMinute;
  const sleepVitalMetrics=[
    {key:'heart',label:'心率',unit:'bpm',color:'#ed6381',ticks:[40,60,80]},
    {key:'hrv',label:'HRV',unit:'ms',color:'#6558c9',ticks:[0,50,100]},
    {key:'oxygen',label:'血氧',unit:'%',color:'#417fc2',ticks:[80,90,100]},
    {key:'breathing',label:'呼吸频率',unit:'次/分',color:'#3a8a75',ticks:[10,20,30]}
  ];
  const sleepVitalExtremeColors={min:'#6045b7',max:'#a6471c'};
  const sleepDemoVitalProfiles={
    deep:{hrv:1.06,oxygen:.2,rate:-.65,rateVariation:1.8},
    light:{hrv:.95,oxygen:0,rate:0,rateVariation:2.7},
    rem:{hrv:1.10,oxygen:-.35,rate:1.0,rateVariation:3.2}
  };

  function sleepVitalStats(values){
    if(!values.length)return null;
    const round=value=>Number(value.toFixed(1));
    return {
      mean:round(values.reduce((sum,value)=>sum+value,0)/values.length),
      min:round(Math.min(...values)),
      max:round(Math.max(...values))
    };
  }

  function sleepVitalHours(night){
    const sleeping=night?.stages.filter(part=>part.key!=='awake')||[];
    if(!sleeping.length)return [];
    const sourceSeed=[...night.source].reduce((sum,char)=>sum+char.charCodeAt(0),0)%17;
    const metric=hrvBaseMetric(night.source);
    const hrvAmplitude=metric==='rmssd'?37:74;
    const nightDrift=Math.sin(sourceSeed+night.day.getDate()*.39);
    const sampleStep=5*sleepMinute;
    const first=new Date(night.start);
    first.setMinutes(0,0,0);
    // Raw samples for the example report still use the same hourly calculations as other nights.
    const isExample=sourceType(night.source)==='HELOWIN WATCH H1'&&+night.day===+sleepAt(new Date(),0);
    const buckets=[];
    // Simulate samples for the selected source, and group them by their absolute hour.
    for(let start=+first;start<+night.end;start+=sleepHour){
      const end=start+sleepHour;
      const heart=[],oxygen=[],breathing=[],intervals=[],hrvWindows=[];
      const hour=new Date(start).getHours();
      const exampleOxygenDip=isExample&&hour===1;
      const hourPhase=sourceSeed+(start-+first)/sleepHour*.7+night.day.getDate()*.23;
      for(const part of sleeping){
        const from=Math.max(start,+part.start),to=Math.min(end,+part.end);
        if(from>=to)continue;
        for(let sample=from;sample<to;sample+=10*sleepMinute){
          const phase=hourPhase+(sample-start)/(10*sleepMinute);
          const pulse=Math.round(66+5*Math.sin(phase)+3*Math.cos(phase*.4));
          const examplePulse=heart.length===0&&hour===0?58:Math.max(58,Math.min(70,pulse));
          heart.push(isExample?examplePulse:pulse);
        }
        const profile=sleepDemoVitalProfiles[part.key];
        for(let sample=from;sample<to;sample+=sampleStep){
          const phase=hourPhase+(sample-start)/sampleStep;
          const dip=Math.max(0,Math.sin(phase*1.26+.8))**4;
          const saturation=96.6+profile.oxygen+.42*nightDrift+1.22*Math.cos(phase*.9)-2.7*dip;
          const rateVariation=.8*Math.sin(phase*.79)+.2*Math.cos(phase*1.47);
          const rate=15+profile.rate+.55*nightDrift+profile.rateVariation*rateVariation;
          oxygen.push(exampleOxygenDip&&!oxygen.length?88.4:saturation);
          breathing.push(rate);
        }
        // Calculate this hour's HRV from beat intervals, rather than averaging HRV readings.
        const windowAmplitude=at=>hrvAmplitude*(profile.hrv+.20*Math.sin(hourPhase*.8)
          +.25*Math.sin(hourPhase+1.9*(at-start)/sampleStep));
        let windowEnd=from+sampleStep,windowIntervals=[],amplitude=windowAmplitude(from);
        for(let sample=from,beat=0;sample<to;beat++){
          if(sample>=windowEnd){
            hrvWindows.push(windowIntervals);
            windowIntervals=[];
            amplitude=windowAmplitude(windowEnd);
            windowEnd+=sampleStep;
          }
          const interval=Math.round(885+amplitude*Math.sin(beat*1.26+hourPhase)+18*Math.sin(beat*.18+hourPhase));
          if(sample+interval>to)break;
          if(sample+interval<=windowEnd)windowIntervals.push(interval);
          intervals.push(interval);
          sample+=interval;
        }
        if(windowIntervals.length)hrvWindows.push(windowIntervals);
      }
      const stats={
        heart:sleepVitalStats(heart),
        hrv:sleepVitalStats(hrvWindows.map(window=>hrvFromIntervals(window)?.[metric]).filter(Number.isFinite)),
        oxygen:sleepVitalStats(oxygen),
        breathing:sleepVitalStats(breathing)
      };
      buckets.push({start,end,
        hrv:hrvFromIntervals(intervals)?.[metric]??null,
        stats
      });
    }
    return buckets;
  }

  function sleepVitalValue(metric,value){
    return metric.key==='oxygen'?`${value}%`:`${value} ${metric.unit}`;
  }

  function sleepVitalExtrema(buckets){
    return Object.fromEntries(sleepVitalMetrics.map(metric=>{
      let min=null,max=null;
      for(const bucket of buckets){
        const stats=bucket.stats[metric.key];
        if(!stats)continue;
        const {min:low,max:high}=stats;
        if(!min||low<min.value)min={start:bucket.start,value:low};
        if(!max||high>=max.value)max={start:bucket.start,value:high};
      }
      return [metric.key,{min,max}];
    }));
  }

  function sleepVitalComment(extrema,period=false){
    const highlights=sleepVitalMetrics.flatMap(metric=>{
      const {min,max}=extrema[metric.key];
      if(!min)return [];
      const range=min.value===max.value?min.value:`${min.value}–${max.value}`;
      return [`${metric.label} <strong>${sleepVitalValue(metric,range)}</strong>`];
    });
    const overview=`${period?'这段时间，':''}睡眠时${highlights.join('、')}。`;
    return sleepDongdongComment(overview,'sleep-vitals-comment');
  }

  function sleepVitalChart(timeline,source,buckets,extrema){
    const {x,left,right}=timeline,panelHeight=121;
    const period=Boolean(timeline.columns);
    const narrow=period&&timeline.columns.length>7;
    const radius=narrow?2.6:3.5;
    const height=panelHeight*sleepVitalMetrics.length;
    const hrvMode=hrvBaseMetric(source);
    let svg=`<svg class="sleep-vitals-chart" viewBox="0 0 330 ${height}" role="group" aria-label="睡眠时生命体征${period?'逐晚图':'小时图'}">`;
    for(const [row,metric] of sleepVitalMetrics.entries()){
      const top=row*panelHeight+31,bottom=(row+1)*panelHeight-32;
      const ticks=metric.key==='hrv'&&hrvMode==='rmssd'?[0,25,50]:metric.ticks;
      const y=value=>bottom-(value-ticks[0])/(ticks.at(-1)-ticks[0])*(bottom-top);
      const title=`${metric.label}（${metric.unit}）`;
      svg+=`<g data-sleep-vital-metric="${metric.key}" role="group" aria-label="${e(title)}"><text x="0" y="${top-14}" class="sleep-vitals-chart-title">${e(title)}</text>`;
      for(const value of ticks){
        const yy=y(value);
        svg+=`<line x1="${left}" x2="${right}" y1="${yy}" y2="${yy}" stroke="#eaedf5"/><text x="0" y="${yy+3}" class="sleep-vitals-chart-axis">${value}</text>`;
      }
      if(!extrema[metric.key].min){
        svg+=`<text x="${(left+right)/2}" y="${(top+bottom)/2+4}" text-anchor="middle" class="sleep-vitals-chart-empty">--</text>`;
      }
      for(const [index,bucket] of buckets.entries()){
        const stats=bucket?.stats[metric.key];
        if(!stats)continue;
        const {min:low,max:high}=stats;
        const column=timeline.columns?.[index];
        const from=column?column.left:x(Math.max(bucket.start,timeline.start));
        const to=column?column.left+timeline.width:x(Math.min(bucket.end,timeline.end));
        const xx=column?column.center:(from+to)/2;
        const {min,max}=extrema[metric.key];
        const isMin=min.start===bucket.start,isMax=max.start===bucket.start;
        const lowColor=isMin?sleepVitalExtremeColors.min:metric.color;
        const highColor=isMax?sleepVitalExtremeColors.max:metric.color;
        const span=period?'本时段':'本晚';
        const extremeLabel=isMin&&isMax?`，含${span}最高和最低值`:isMin?`，${span}最低值`:isMax?`，${span}最高值`:'';
        const time=column?fullDate(column.day):sleepClock(new Date(bucket.start));
        const range=low===high?low:`${low}–${high}`;
        const label=`${time}，${metric.label} ${sleepVitalValue(metric,range)}${extremeLabel}，查看${period?'当晚':'该小时'}生命体征`;
        const mark=`<line x1="${xx}" x2="${xx}" y1="${y(high)}" y2="${y(low)}" stroke="${metric.color}" stroke-width="${narrow?4:6}" stroke-linecap="round" opacity=".75"/><circle cx="${xx}" cy="${y(low)}" r="${radius}" fill="#fff" stroke="${lowColor}" stroke-width="1.8"/><circle cx="${xx}" cy="${y(high)}" r="${low===high?2.1:radius}" fill="${highColor}"/>`;
        const textX=Math.max(left+7,Math.min(right-7,xx));
        const both=isMin&&isMax&&min.value===max.value;
        const highText=isMax?`<text x="${textX}" y="${y(max.value)-8}" class="sleep-vital-extreme" data-extreme="${both?'both':'max'}" fill="${highColor}">${max.value}</text>`:'';
        const lowText=isMin&&!both?`<text x="${textX}" y="${y(min.value)+14}" class="sleep-vital-extreme" data-extreme="min" fill="${lowColor}">${min.value}</text>`:'';
        const trigger=column?`data-sleep-vital-night="${column.key}"`:`data-sleep-vital-hour="${bucket.start}"`;
        svg+=`<g ${trigger} tabindex="0" role="button" aria-haspopup="dialog" aria-label="${e(label)}"><rect x="${from}" y="${top-5}" width="${to-from}" height="${bottom-top+10}" fill="transparent"/>${mark}${highText}${lowText}</g>`;
      }
      const labels=period?sleepPeriodLabels(timeline,bottom+25):sleepTimelineLabels(timeline,bottom+25);
      svg+=labels+'</g>';
    }
    return svg+'</svg>';
  }

  function sleepVitals(night){
    const buckets=sleepVitalHours(night);
    if(!buckets.length){
      const comment=sleepDongdongComment('这晚还没有睡眠体征记录。','sleep-vitals-comment');
      return sleepCard('睡眠时生命体征',comment);
    }
    const extrema=sleepVitalExtrema(buckets);
    const chart=`<div class="chart-box">${sleepVitalChart(sleepTimeline(night),night.source,buckets,extrema)}</div>`;
    return sleepCard('睡眠时生命体征',chart+sleepVitalComment(extrema));
  }

  function sleepCalendar(days,currentByDay){
    const today=activityDateKey(new Date());
    const offset=(days[0].getDay()+6)%7;
    const headers=sleepWeekdays.map(label=>`<span>${label}</span>`).join('');
    const dates=days.map((day,i)=>{
      const key=activityDateKey(day),future=key>today;
      const current=key===today?' aria-current="date"':'';
      const placement=i===0?` style="grid-column-start:${offset+1}"`:'';
      const date=`<span class="sleep-calendar-date">${day.getDate()}</span>`;
      const cell=`class="sleep-calendar-day${future?' sleep-calendar-future':''}" data-sleep-calendar-date="${key}"${current}${placement}`;
      if(future)return `<span ${cell} role="img" aria-label="${fullDate(day)}，尚未到该日期">${date}</span>`;

      const night=currentByDay.get(key);
      const attrs=`type="button" ${cell} data-open-sleep-report="${key}" aria-haspopup="dialog"`;
      if(!night){
        return `<button ${attrs} aria-label="${fullDate(day)}，暂无睡眠记录，查看当晚睡眠">${date}</button>`;
      }
      const score=sleepScoreValue(night);
      const duration=Number.isFinite(night.minutes)?sleepDuration(night.minutes):null;
      const compactDuration=duration?.replace('小时','h').replace('分','m')??'—';
      const hasScore=Number.isFinite(score);
      const scoreLabel=hasScore?`睡眠评分 ${score} 分`:'暂无评分';
      const durationLabel=duration?`睡眠时长 ${duration}`:'暂无睡眠时长';
      const label=`${fullDate(day)}，${scoreLabel}，${durationLabel}，查看当晚睡眠`;
      const marker=hasScore?sleepScoreRing(score,sleepStageSummary(night)):date;
      return `<button ${attrs} aria-label="${e(label)}">${marker}<span class="sleep-calendar-duration">${compactDuration}</span></button>`;
    }).join('');
    return `<div class="sleep-calendar" role="group" aria-label="睡眠日历"><div class="sleep-calendar-weekdays" aria-hidden="true">${headers}</div><div class="sleep-calendar-days">${dates}</div></div>`;
  }
  function sleepDayContent(night,source=night?.source){
    const stages=sleepStageSummary(night);
    const scoreDisplay=sleepScoreWithStatus(sleepScoreValue(night),stages);
    const authorization=!source?'<button type="button" class="text-button" data-action="source-settings">前往健康数据授权</button>':'';
    return scoreDisplay+sleepStructure(night,stages)+sleepVitals(night)+authorization;
  }

  function sleepAverage(values){
    const known=values.filter(Number.isFinite);
    return known.length?Math.round(known.reduce((sum,value)=>sum+value,0)/known.length):null;
  }

  function sleepAverageClock(nights,field){
    const offset=sleepAverage(nights.map(night=>night[field]?sleepMinutes(night.day,night[field]):null));
    return offset===null?null:sleepClock(sleepAt(nights[0].day,offset));
  }

  function sleepPeriodStageSummary(nights){
    const stageNights=nights.filter(night=>night.stages.length);
    const totals=Object.fromEntries(sleepStages.map(stage=>[stage.key,0]));
    for(const night of stageNights){
      for(const part of night.stages)totals[part.key]+=sleepMinutes(part.start,part.end);
    }
    const total=Object.values(totals).reduce((sum,minutes)=>sum+minutes,0);
    if(!total)return [];
    return sleepStages.map(stage=>{
      const minutes=totals[stage.key];
      return {...stage,minutes:Math.round(minutes/stageNights.length),...sleepStageAssessment(stage,minutes/total)};
    });
  }

  function sleepPeriodAxis(days,range){
    const left=31,right=318,width=(right-left)/days.length;
    const columns=days.map((day,i)=>{
      const label=range==='week'?sleepWeekdays[(day.getDay()+6)%7]:i%6===0||i===days.length-1?`${day.getDate()}日`:'';
      return {day,key:activityDateKey(day),left:left+i*width,center:left+(i+.5)*width,label};
    });
    return {left,right,width,columns};
  }
  function sleepPeriodLabels(axis,y){
    return `<g class="sleep-chart-timeline">${axis.columns.filter(column=>column.label).map(({center,label})=>
      `<text x="${center}" y="${y}" text-anchor="middle" class="sleep-vitals-chart-axis">${label}</text>`
    ).join('')}</g>`;
  }
  function sleepPeriodStageChart(axis,currentByDay){
    const {left,right,width,columns}=axis;
    const nightly=columns.map(column=>currentByDay.get(column.key));
    const minuteOf=(night,at)=>sleepMinutes(night.day,at);
    const minutes=nightly.flatMap(night=>night?.stages.flatMap(part=>[minuteOf(night,part.start),minuteOf(night,part.end)])||[]);
    if(!minutes.length)return '';

    const top=10,bottom=182;
    const gridStep=120;
    const earliest=Math.floor(Math.min(...minutes)/gridStep)*gridStep;
    const latest=Math.ceil(Math.max(...minutes)/gridStep)*gridStep;
    const columnWidth=width*.68;
    const y=minute=>top+(minute-earliest)/(latest-earliest)*(bottom-top);
    let svg='<svg viewBox="0 0 330 207" role="group" aria-label="逐晚睡眠结构，纵轴为时间">';
    for(let minute=earliest;minute<=latest;minute+=gridStep){
      const yy=y(minute),label=sleepClock(sleepAt(columns[0].day,minute));
      svg+=`<line x1="${left}" x2="${right}" y1="${yy}" y2="${yy}" stroke="#eaedf5"/><text x="0" y="${yy+3}" class="sleep-vitals-chart-axis">${label}</text>`;
    }
    columns.forEach(({day,key,left:col,center},i)=>{
      svg+=`<line x1="${col}" x2="${col}" y1="${top}" y2="${bottom}" stroke="#eaedf5" stroke-dasharray="2 2"/>`;
      const night=nightly[i];
      if(!night?.stages.length)return;
      const label=`${fullDate(day)}，查看当晚睡眠结构`;
      svg+=`<g data-sleep-night="${key}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${e(label)}"><rect x="${col}" y="${top}" width="${width}" height="${bottom-top}" fill="transparent"/>`;
      for(const part of night.stages){
        const from=y(minuteOf(night,part.start)),to=y(minuteOf(night,part.end));
        const stage=sleepStages.find(item=>item.key===part.key);
        svg+=`<rect x="${center-columnWidth/2}" y="${from}" width="${columnWidth}" height="${to-from}" fill="${stage.color}" data-sleep-stage-segment="${stage.key}"/>`;
      }
      svg+='</g>';
    });
    return `${svg}<line x1="${right}" x2="${right}" y1="${top}" y2="${bottom}" stroke="#eaedf5"/>${sleepPeriodLabels(axis,198)}</svg>`;
  }

  function sleepPeriodStructure(current,prior,axis,currentByDay,stageSummary,range,source){
    const periodName=range==='week'?'周':'月';
    const durations=sleepStructureDurations([
      ['平均卧床时长',sleepAverage(current.map(sleepBedMinutes))],
      ['平均睡眠时长',sleepAverage(current.map(night=>night.minutes))]
    ]);
    const plot=sleepPeriodStageChart(axis,currentByDay);
    const chart=plot?`<div class="chart-box sleep-period-structure-chart">${plot}</div>`:'';
    const card=sleepCard('睡眠结构',durations+chart+sleepPeriodComment(current,prior,periodName,source));
    return `<div data-sleep-stage-view>${card}${sleepStageCards(stageSummary,true)}</div>`;
  }

  function sleepNightVitalStats(hours){
    return Object.fromEntries(sleepVitalMetrics.map(({key})=>{
      if(key==='hrv')return [key,sleepVitalStats(hours.map(hour=>hour.hrv).filter(Number.isFinite))];
      const hourly=hours.map(hour=>hour.stats[key]).filter(Boolean);
      if(!hourly.length)return [key,null];
      return [key,{
        mean:sleepVitalStats(hourly.map(hour=>hour.mean)).mean,
        min:Math.min(...hourly.map(hour=>hour.min)),
        max:Math.max(...hourly.map(hour=>hour.max))
      }];
    }));
  }
  function sleepPeriodVitals(axis,currentByDay,source){
    const nightly=axis.columns.map(({day,key})=>{
      const hours=sleepVitalHours(currentByDay.get(key));
      if(!hours.length)return null;
      const stats=sleepNightVitalStats(hours);
      return {start:+day,stats};
    });
    const records=nightly.filter(Boolean);
    if(!records.length){
      return sleepCard('睡眠时生命体征',sleepDongdongComment('这段时间还没有睡眠体征记录。','sleep-vitals-comment'));
    }
    const extrema=sleepVitalExtrema(records);
    const chart=`<div class="chart-box sleep-period-vitals-chart">${sleepVitalChart(axis,source,nightly,extrema)}</div>`;
    return sleepCard('睡眠时生命体征',chart+sleepVitalComment(extrema,true));
  }

  function sleepPeriodComment(current,prior,periodName,source){
    const now=sleepAverage(current.map(night=>night.minutes));
    const before=sleepAverage(prior.map(night=>night.minutes));
    let body='这段时间还没有睡眠记录。有记录后，我再帮您回顾变化。';
    if(now!==null){
      const mean=`平均每晚睡了 <strong>${sleepDuration(now)}</strong>`;
      body=`这段时间，您${mean}。`;
      if(before!==null){
        const delta=now-before;
        const compare=delta===0?`和前一${periodName}一样`:`比前一${periodName}${delta>0?'多':'少'}睡 <strong>${Math.abs(delta)} 分钟</strong>`;
        body=`这段时间，您${mean}，${compare}。`;
      }
      const schedule=[[sleepAverageClock(current,'start'),'入睡'],[sleepAverageClock(current,'end'),'起床']]
        .filter(([clock])=>clock)
        .map(([clock,label])=>`<strong>${clock}</strong> ${label}`);
      if(schedule.length)body+=`您平均在 ${schedule.join('，')}。`;
    }else if(!source){
      body='连接睡眠数据来源后，我就能帮您回顾这段时间的睡眠。';
    }
    return sleepDongdongComment(body,'sleep-period-comment');
  }

  function sleepStatusCounts(scores){
    const statuses=scores.map(sleepScoreStatus);
    const items=sleepScoreStatuses.map(status=>{
      const count=statuses.filter(item=>item===status).length;
      return `<li>${sleepScoreBadge(status)}<span class="sleep-overview-state-count">×${count}</span></li>`;
    }).join('');
    return `<ul class="sleep-overview-statuses" aria-label="各睡眠状态的记录次数">${items}</ul>`;
  }

  function sleepTrend(nights,source){
    const range=currentRange(),bounds=periodBounds(),days=periodDays();
    const currentByDay=new Map(nights.map(night=>[activityDateKey(night.day),night]));
    const current=days.map(day=>currentByDay.get(activityDateKey(day))).filter(Boolean);
    const priorStart=new Date(bounds.start);
    if(range==='week')priorStart.setDate(priorStart.getDate()-7);
    else priorStart.setMonth(priorStart.getMonth()-1);
    const prior=nights.filter(night=>night.day>=priorStart&&night.day<bounds.start);
    const stageSummary=sleepPeriodStageSummary(current);
    const scores=current.map(sleepScoreValue).filter(Number.isFinite);
    const scoreTitle=range==='week'?'周均睡眠评分':'月均睡眠评分';
    const overview=`<section class="surface sleep-card sleep-overview sleep-overview-${range}">
      <div class="sleep-overview-header">
        ${sleepScoreRing(sleepAverage(scores),stageSummary,{label:scoreTitle,average:true})}
        <div class="sleep-overview-summary">
          ${sleepStatusCounts(scores)}
          <p class="sleep-overview-count">已记录${scores.length}晚睡眠</p>
        </div>
      </div>
      ${sleepCalendar(days,currentByDay)}
    </section>`;
    const axis=sleepPeriodAxis(days,range);
    const structure=sleepPeriodStructure(current,prior,axis,currentByDay,stageSummary,range,source);
    const vitals=sleepPeriodVitals(axis,currentByDay,source);
    return overview+structure+vitals;
  }

  function renderSleep(){
    const source=selectedSource('sleep'),nights=sleepDemoNights(source),range=currentRange();
    const day=periodBounds('day').start;
    const content=range==='day'
      ?sleepDayContent(nights.find(night=>+night.day===+day),source)
      :sleepTrend(nights,source);
    return header('睡眠')+readyContent(`<div class="sleep-page">${rangeTabs()}${content}</div>`);
  }

  function sleepNightForDate(key){
    return sleepDemoNights(selectedSource('sleep')).find(night=>activityDateKey(night.day)===key);
  }
  function openSleepReport(trigger){
    const key=trigger.dataset.sleepNight??trigger.dataset.openSleepReport;
    const night=sleepNightForDate(key);
    const day=night?.day??new Date(`${key}T00:00:00`);
    const source=night?.source??selectedSource('sleep');
    const sourceName=displaySourceName(source)||'未连接来源';
    sleepSheet('当晚睡眠',[fullDate(day),sourceName],sleepDayContent(night,source),trigger,key);
  }
  function sleepSheet(title,meta,body,trigger,reportKey=''){
    const isReport=Boolean(reportKey);
    const stack=Boolean(trigger.closest('.sleep-report-sheet'));
    const closeButton=isReport?'':'<button type="button" data-action="close-sheet" aria-label="关闭详情">×</button>';
    const headingFocus=isReport?' tabindex="-1" data-sheet-initial-focus':'';
    const reportAttr=isReport?` data-sleep-report="${e(reportKey)}"`:'';
    sheet(`<div${reportAttr}><div class="hrv-detail-head"><h2${headingFocus}>${e(title)}</h2>${closeButton}</div><p class="hrv-detail-meta sleep-sheet-meta"><span>${e(meta[0])}</span><span>· ${e(meta[1])}</span></p>${body}</div>`,
      isReport?'sleep-report-sheet':'sleep-detail-sheet',{title,opener:trigger,stack});
  }
  function openSleepVitalHour(target){
    const reportKey=target.closest('[data-sleep-report]')?.dataset.sleepReport||'';
    const night=sleepNightForDate(reportKey||activityDateKey(periodBounds('day').start));
    if(!night)return;
    const bucket=sleepVitalHours(night).find(hour=>hour.start===Number(target.dataset.sleepVitalHour));
    if(!bucket)return;
    const interval=sleepCompactInterval(new Date(bucket.start),new Date(bucket.end));
    showSleepVitalStats(bucket.stats,interval,night.source,target);
  }
  function openSleepVitalNight(target){
    const night=sleepNightForDate(target.dataset.sleepVitalNight);
    if(!night)return;
    const hours=sleepVitalHours(night);
    if(hours.length)showSleepVitalStats(sleepNightVitalStats(hours),fullDate(night.day),night.source,target);
  }
  function showSleepVitalStats(summary,interval,source,target){
    const values=sleepVitalMetrics.map(metric=>{
      const stats=summary[metric.key];
      const fields=[['平均值','mean'],['最小值','min'],['最大值','max']].map(([label,key])=>[
        label,stats?sleepVitalValue(metric,stats[key]):'--'
      ]);
      return `<section class="sleep-vital-stats-card"><h3>${metric.label}</h3>${sleepFacts(fields)}</section>`;
    }).join('');
    sleepSheet('睡眠时生命体征',[interval,displaySourceName(source)],`<div class="sleep-vital-stat-list">${values}</div>`,target);
  }
  function handleSleepClick(target){
    if(state.route!=='sleep')return false;
    const stage=target.closest('[data-sleep-stage-select]');
    if(stage){selectSleepStage(stage);return true;}
    const hour=target.closest('[data-sleep-vital-hour]');
    if(hour){openSleepVitalHour(hour);return true;}
    const night=target.closest('[data-sleep-vital-night]');
    if(night){openSleepVitalNight(night);return true;}
    const report=target.closest('[data-open-sleep-report],[data-sleep-night]');
    if(report){openSleepReport(report);return true;}
    const range=target.closest('[data-range]');
    if(range){
      state.ranges.sleep=range.dataset.range;
      render(true);
      app.querySelector(`[data-range="${range.dataset.range}"]`)?.focus();
      return true;
    }
    return false;
  }
  function openMetricDetail(encoded,target){
    if(state.route==='sleep'){
      let point;
      try{point=JSON.parse(decodeURIComponent(encoded));}catch{return;}
      const report=target?.closest('[data-sleep-report]');
      if(point.type==='sleep-stage'){
        const start=new Date(point.start),end=new Date(point.end);
        sleepSheet(point.title,[sleepCompactInterval(start,end),displaySourceName(point.source)],
          `<div class="sleep-segment-duration">${sleepSegmentDuration(sleepMinutes(start,end))}</div>`,target);
        return;
      }
      if(report){
        const note=point.note?`<div class="callout">${e(point.note)}</div>`:'';
        sleepSheet(point.title,[point.time,displaySourceName(point.source)],`<div class="metric-number"><strong>${e(point.value)}</strong></div>${note}`,target);
        return;
      }
    }
    showDetail(encoded);
  }
  function renderOxygen(){const rg=currentRange(),all=[{title:'血氧测量',value:'98%',time:'今天 18:35',source:'苹果健康',icon:'oxygen'},{title:'血氧测量',value:'97%',time:'今天 09:20',source:'苹果健康',icon:'oxygen'}],period=periodRecords(all),latest=period[0],trend=recordTrend(all);return header('血氧饱和度')+readyContent(hero({label:periodHeroLabel('当日最近一次血氧'),value:latest?String(recordNumber(latest)):'--',unit:'%',time:latest?fullDetailTime(latest.time):'--',sourceName:'苹果健康',accent:'pink'})+rangeTabs()+chartCard(rg==='day'?'当日测量':'历史测量分布',chart(trend.values,{kind:'scatter',labels:trend.labels,min:94,max:100,unit:'%',color:C.pink,aria:'血氧测量趋势',source:'苹果健康',pointTimes:trend.times,dynamicPeriod:true,referenceRange:referenceRanges.oxygen}))+stats(measuredStats(period,'%'))+sectionTitle('全部数据')+records(all));}
  function renderTemperature(){const wrist=selectedSource('temperature')==='苹果健康',rg=currentRange();state.temp=wrist?'wrist':'skin';const name=wrist?'睡眠腕温':'皮肤温度',src=wrist?'苹果健康':'华为运动健康',base=wrist?'36.5':'35.7',all=[{title:name,value:`${base} °C`,time:wrist?'今天 07:35':'今天 14:28',source:src,icon:'temp'},{title:name,value:wrist?'36.4 °C':'35.6 °C',time:'前一天 07:35',source:src,icon:'temp'}],period=periodRecords(all),latest=period[0],trend=recordTrend(all);return header('温度')+readyContent(hero({label:periodHeroLabel(`当日最近一次${name}`),value:latest?String(recordNumber(latest)):'--',unit:'°C',time:latest?fullDetailTime(latest.time):'--',sourceName:src,accent:'blue'})+rangeTabs()+chartCard(`${name}趋势`,chart(trend.values,{kind:'scatter',labels:trend.labels,min:wrist?35.8:35,max:wrist?37:36.2,unit:'°C',color:wrist?C.blue:C.mint,aria:`${name}趋势`,source:src,pointTimes:trend.times,dynamicPeriod:true}))+stats([...measuredStats(period,'°C').slice(0,2),['测量部位',wrist?'手腕':'皮肤',''],['记录次数',period.length?String(period.length):'--','次']])+sectionTitle('全部数据')+records(all));}
  function renderDiet(){
    const rg=currentRange(),sourceName='手动录入',meals=['早餐','午餐','晚餐','加餐'],colors=[C.blue,C.mint,C.orange,C.pink],plans=[[320,568,200,120],[360,620,260,120],[300,510,230,100]];
    const all=plans.flatMap((values,age)=>values.map((value,index)=>({title:`${meals[index]} · ${['鸡蛋与面包','鸡肉饭','家常晚餐','水果'][index]}`,value:`${value} kcal`,time:`${age===0?'今天':age===1?'昨天':'2天前'} ${['08:16','12:42','18:05','19:20'][index]}`,source:sourceName,icon:'diet',meal:index}))).concat(state.added.diet.map(r=>({title:r.name,value:`${r.value} kcal`,time:r.time,source:sourceName,icon:'diet',meal:3})));
    const period=periodRecords(all),total=period.reduce((sum,r)=>sum+(recordNumber(r)||0),0),days=new Map();for(const r of period){const key=activityDateKey(recordDay(r.time));days.set(key,(days.get(key)||0)+(recordNumber(r)||0));}
    const selectedDay=periodBounds('day').start,dayRecords=all.filter(r=>activityDateKey(recordDay(r.time))===activityDateKey(selectedDay)),mealTotals=meals.map((_,index)=>dayRecords.filter(r=>r.meal===index).reduce((sum,r)=>sum+(recordNumber(r)||0),0)),mealTimes=meals.map((_,index)=>dayRecords.find(r=>r.meal===index)?.time||''),mealHours=mealTimes.map((time,index)=>{const clock=time.match(/(\d{1,2}):(\d{2})/);return clock?Number(clock[1])+Number(clock[2])/60:[8,12,18,20][index];});
    const dates=[],bounds=periodBounds(rg);if(rg!=='day')for(const date=new Date(bounds.start);date<bounds.end;date.setDate(date.getDate()+1))dates.push(new Date(date));const labels=rg==='day'?meals:dates.map((date,index)=>rg==='week'?['一','二','三','四','五','六','日'][index]:String(date.getDate())),values=rg==='day'?mealTotals.map(value=>value||null):dates.map(date=>days.get(activityDateKey(date))??null);
    const mealBar=`<div class="surface card-padding"><div class="chart-heading"><h2>当日摄入构成</h2></div><div class="meal-bar">${mealTotals.map((value,index)=>`<span style="width:${total?value/total*100:0}%;background:${colors[index]}"></span>`).join('')}</div>${meals.map((name,index)=>`<div class="meal-row"><span><i style="display:inline-block;width:8px;height:8px;background:${colors[index]};border-radius:50%;margin-right:7px"></i>${name}</span><strong>${mealTotals[index]||'--'} kcal</strong></div>`).join('')}</div>`;
    const info=rg==='day'?[['每日目标','2000','kcal'],['已记录餐次',String(mealTotals.filter(Boolean).length||'--'),'餐'],['剩余目标',total?String(Math.max(0,2000-total)):'--','kcal']]:[['有记录天数',days.size?String(days.size):'--','天'],['日均摄入',days.size?String(Math.round(total/days.size)):'--','kcal']];
    return header('饮食热量')+hero({label:rg==='day'?'当日摄入热量':'本期累计摄入',value:period.length?String(total):'--',unit:'kcal',time:rg==='day'?fullDate(selectedDay):periodLabel(rg),sourceName,accent:'orange'})+`<div class="action-row" style="margin-top:12px"><button class="primary-button full" data-action="add-diet">${icon('plus')} 记录饮食</button></div>`+rangeTabs()+chartCard(rg==='day'?'当日餐次热量':'每日摄入趋势',chart(values,{kind:'bar',labels,min:0,max:rg==='day'?750:2200,unit:' kcal',color:C.orange,aria:'饮食热量趋势',source:sourceName,pointTimes:rg==='day'?mealTimes:dates.map(fullDate),dayHours:rg==='day'?mealHours:undefined,dynamicPeriod:true}))+(rg==='day'?sectionTitle('餐次分布')+mealBar:'')+stats(info)+sectionTitle('全部数据')+records(all);
  }
  function renderBpAggregate(){
    const allowed=new Set(eligibleSources('bp')),rg=currentRange();
    const samples=[
      ...(allowed.has('华为运动健康')?[{sys:128,dia:101,time:'今天 18:35',age:0,source:'华为运动健康'},{sys:125,dia:82,time:'今天 15:10',age:0,source:'华为运动健康'},{sys:123,dia:80,time:'昨天 09:10',age:1,source:'华为运动健康'},{sys:127,dia:84,time:'2天前 08:55',age:2,source:'华为运动健康'}]:[]),
      ...(allowed.has('苹果健康')?[{sys:124,dia:81,time:'今天 09:05',age:0,source:'苹果健康'},{sys:126,dia:83,time:'2天前 07:45',age:2,source:'苹果健康'}]:[]),
      ...state.added.bp.map(r=>({sys:Number(r.sys),dia:Number(r.dia),time:r.time,age:0,source:'手动录入'}))
    ].sort((a,b)=>a.age-b.age||String(b.time).localeCompare(String(a.time)));
    if(!samples.length)return renderEmptyBp('全部来源');
    const period=samples.filter(r=>inCurrentPeriod(recordDay(r.time),rg)),latest=period[0],daily=new Map();
    if(rg!=='day')for(const item of period){const day=recordDay(item.time),key=`${day.getFullYear()}-${day.getMonth()+1}-${day.getDate()}`;if(!daily.has(key))daily.set(key,item);}
    const trend=(rg==='day'?period:[...daily.values()]).reverse(),labels=trend.length?trend.map(r=>rg==='day'?(r.time.match(/\d{2}:\d{2}/)?.[0]||'--'):calendarDay(recordDay(r.time))):mockLabels(rg);
    const plot=trend.length?chart([trend.map(r=>r.sys),trend.map(r=>r.dia)],{kind:'dual',labels,min:50,max:150,unit:' mmHg',color:C.purple,secondColor:C.blue,sources:trend.map(r=>r.source),pointTimes:trend.map(r=>r.time),dynamicPeriod:true,referenceRanges:referenceRanges.bloodPressure}):chart(Array(labels.length).fill(null),{kind:'scatter',labels,min:50,max:150,unit:' mmHg',color:C.purple,dynamicPeriod:true,referenceRanges:referenceRanges.bloodPressure});
    return header('血压')+hero({label:periodHeroLabel('当日最近一次完整测量'),value:latest?`${latest.sys}/${latest.dia}`:'--/--',unit:'mmHg',time:latest?fullDetailTime(latest.time):'--',sourceName:latest?latest.source:'全部来源',accent:'purple'})+`<div class="action-row"><button class="primary-button full" data-action="add-bp">${icon('plus')} 记录血压</button></div>`+rangeTabs()+chartCard(rg==='day'?'当日全部测量':'每日最新血压',plot)+legend([[C.purple,'收缩压'],[C.blue,'舒张压']])+stats([['本期测量',period.length?String(period.length):'--','次'],['最高收缩压',period.length?String(Math.max(...period.map(r=>r.sys))):'--','mmHg'],['最低舒张压',period.length?String(Math.min(...period.map(r=>r.dia))):'--','mmHg']])+sectionTitle('全部数据')+records(samples.map(r=>({title:'血压测量',value:`${r.sys}/${r.dia} mmHg`,time:r.time,source:r.source,icon:'bp'})));
  }
  function renderDirectory(){const groups=[['心脏健康',[['heart','心率','heart'],['hrv','心率变异性','pulse'],['bp','血压','bp']]],['活动与睡眠',[['activity','活动总览','activity'],['sleep','睡眠','sleep']]],['身体指标',[['oxygen','血氧饱和度','oxygen'],['temperature','温度','temp'],['weight','体重与体成分','weight'],['diet','饮食热量','diet']]]];const ecgLinks=[['ecg/record-lists.html?view=ecg&from=health','心电图记录','pulse'],['ecg/device-management.html','心电设备管理','activity'],['ecg/index.html','AI 健康管家','heart']];return header('全部指标')+groups.map(([group,items])=>sectionTitle(group)+`<div class="directory-grid">${items.map(([route,title,ic])=>`<button class="directory-card" data-route="${route}"><span class="icon">${icon(ic)}</span><strong>${title}</strong></button>`).join('')}</div>`).join('')+sectionTitle('心电服务')+`<div class="directory-grid">${ecgLinks.map(([href,title,ic])=>`<a class="directory-card" href="${href}"><span class="icon">${icon(ic)}</span><strong>${title}</strong></a>`).join('')}</div>`;}
  function platformRows(){return `<div class="surface source-settings-list">${platformNames.map(name=>`<div class="setting-line platform-line"><span><strong>${e(name)}</strong></span><button class="text-button" data-platform-authorize="${e(name)}">设置授权</button></div>`).join('')}</div>`;}
  function deviceRows(){const bound=state.sourceSettings.deviceInstances.filter(item=>item.bound);return `<div class="surface source-settings-list">${bound.length?bound.map(item=>`<div class="setting-line"><span><strong>${e(item.name)}</strong><small class="setting-subtitle">${e(item.name==='HELOWIN WATCH H1'?'IMEI':'SN')} ${e(item.id)} · 已绑定</small></span><button class="minor-action" data-device-unbind="${e(item.id)}" aria-label="解绑${e(item.name)} ${e(item.id)}">解绑</button></div>`).join(''):`<div class="setting-line"><span>暂无已绑定设备</span></div>`}</div>`;}
  function renderSourceSettings(){return header('健康数据授权')+platformRows();}
  function renderDeviceManagement(){return header('健康设备管理')+sectionTitle('已绑定设备')+deviceRows()+`<div class="settings-actions"><button class="primary-button full" data-action="bind-new-device">${icon('plus')} 绑定新设备</button></div>`;}

  function sheet(html,className='',{title='详情弹层',opener,stack=false}={}){
    const markup=`<div class="sheet-overlay" data-action="overlay"><div class="sheet${className?` ${e(className)}`:''}" role="dialog" aria-modal="true" aria-label="${e(title)}"><div class="sheet-handle"></div>${html}<button class="text-button" style="display:block;margin:17px auto 0" data-action="close-sheet">关闭</button></div></div>`;
    if(stack){
      sheetRoot.lastElementChild.inert=true;
      sheetRoot.insertAdjacentHTML('beforeend',markup);
    }else{
      sheetRoot.innerHTML=markup;
    }
    const layer=sheetRoot.lastElementChild;
    app.inert=bottomNav.inert=Boolean(opener);
    if(opener)sleepSheetOpeners.set(layer,opener);
    const scope=stack?layer:sheetRoot;
    scope.querySelector('[data-sheet-initial-focus],button,input')?.focus();
  }
  function closeSheet(closeAll=true){
    const layer=sheetRoot.lastElementChild;
    const opener=sleepSheetOpeners.get(layer);
    if(!closeAll&&opener)layer.remove();
    else sheetRoot.innerHTML='';
    const remaining=sheetRoot.lastElementChild;
    if(remaining)remaining.inert=false;
    else app.inert=bottomNav.inert=false;
    state.sourceSheetRoute=null;
    opener?.focus({preventScroll:true});
  }
  function toast(message){toastRoot.innerHTML=`<div class="toast">${e(message)}</div>`;clearTimeout(toast._timer);toast._timer=setTimeout(()=>{toastRoot.innerHTML='';},2600);}
  function hrvIntervalChart(intervals){
    const w=320,h=180,l=37,r=12,t=14,b=30,width=w-l-r,height=h-t-b,low=Math.floor((Math.min(...intervals)-30)/50)*50,high=Math.ceil((Math.max(...intervals)+30)/50)*50,total=intervals.reduce((sum,value)=>sum+value,0)/1000;
    let seconds=0;const points=intervals.map(value=>{const point={x:l+seconds/total*width,y:t+(high-value)/(high-low)*height};seconds+=value/1000;return point;}),path=points.map((point,index)=>`${index?'L':'M'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' '),area=`${path} L${points.at(-1).x.toFixed(1)} ${t+height} L${l} ${t+height} Z`;
    const grid=[low,(low+high)/2,high].map(value=>{const y=t+(high-value)/(high-low)*height;return `<line x1="${l}" x2="${w-r}" y1="${y}" y2="${y}" stroke="${C.grid}"/><text x="2" y="${y+3}" font-size="9" fill="${C.muted}">${Math.round(value)}</text>`;}).join('');
    const ticks=[0,.25,.5,.75,1].map(part=>`<text x="${l+part*width}" y="${h-8}" text-anchor="${part===0?'start':part===1?'end':'middle'}" font-size="9" fill="${C.muted}">${Math.round(total*part)}s</text>`).join('');
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="该次测量的RR间期随时间变化图"><path d="${area}" fill="#dceeff" opacity=".8"/>${grid}<path d="${path}" fill="none" stroke="${C.blue}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${ticks}</svg>`;
  }
  function hrvPoincareChart(intervals){
    const w=320,h=300,l=41,r=16,t=13,b=42,span=Math.min(w-l-r,h-t-b),x0=l+(w-l-r-span)/2,y0=t,min=0,max=2000,x=value=>x0+(value-min)/(max-min)*span,y=value=>y0+span-(value-min)/(max-min)*span;
    const grid=[0,.25,.5,.75,1].map(part=>{const value=Math.round(min+(max-min)*part),xx=x(value),yy=y(value);return `<line x1="${xx}" x2="${xx}" y1="${y0}" y2="${y0+span}" stroke="${C.grid}"/><line x1="${x0}" x2="${x0+span}" y1="${yy}" y2="${yy}" stroke="${C.grid}"/><text x="${xx}" y="${y0+span+14}" text-anchor="middle" font-size="8" fill="${C.muted}">${value}</text><text x="${x0-5}" y="${yy+3}" text-anchor="end" font-size="8" fill="${C.muted}">${value}</text>`;}).join('');
    const dots=intervals.slice(0,-1).map((value,index)=>`<circle class="poincare-point" cx="${x(value).toFixed(1)}" cy="${y(intervals[index+1]).toFixed(1)}" r="2.4" fill="${C.blue}" opacity=".78"/>`).join('');
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="相邻RR间期Poincaré散点图">${grid}<line x1="${x0}" y1="${y0+span}" x2="${x0+span}" y2="${y0}" stroke="#78cdb9" stroke-width="1.5" stroke-dasharray="4 4"/>${dots}<text x="${x0+span/2}" y="${h-5}" text-anchor="middle" font-size="10" fill="#75849d">RRₙ（ms）</text><text x="12" y="${y0+span/2}" text-anchor="middle" transform="rotate(-90 12 ${y0+span/2})" font-size="10" fill="#75849d">RRₙ₊₁（ms）</text></svg>`;
  }
  function hrvPowerSpectrum(intervals){
    const sampleRate=4,beatTimes=[],duration=intervals.reduce((seconds,value)=>{const next=seconds+value/1000;beatTimes.push(next);return next;},0);
    if(duration<300)return null;
    const count=Math.floor(duration*sampleRate),samples=[];let beat=0;
    for(let index=0;index<count;index++){
      const time=index/sampleRate;
      while(beat<beatTimes.length-2&&beatTimes[beat+1]<time)beat++;
      const before=beatTimes[beat],after=beatTimes[beat+1],fraction=time<=before?0:Math.min(1,(time-before)/(after-before));
      samples.push(intervals[beat]+(intervals[beat+1]-intervals[beat])*fraction);
    }
    const center=(count-1)/2,mean=samples.reduce((sum,value)=>sum+value,0)/count,slope=samples.reduce((sum,value,index)=>sum+(index-center)*(value-mean),0)/samples.reduce((sum,_,index)=>sum+(index-center)**2,0),windowed=samples.map((value,index)=>(value-mean-slope*(index-center))*(.5-.5*Math.cos(2*Math.PI*index/(count-1)))),windowEnergy=windowed.reduce((sum,_,index)=>{const hann=.5-.5*Math.cos(2*Math.PI*index/(count-1));return sum+hann*hann;},0),frequencyStep=sampleRate/count,bins=[];
    for(let bin=1;bin<=Math.floor(.4/frequencyStep);bin++){
      const frequency=bin*frequencyStep;let real=0,imaginary=0;
      for(let index=0;index<count;index++){const angle=2*Math.PI*bin*index/count;real+=windowed[index]*Math.cos(angle);imaginary-=windowed[index]*Math.sin(angle);}
      bins.push({frequency,power:2*(real*real+imaginary*imaginary)/(sampleRate*windowEnergy)});
    }
    const band=(low,high)=>bins.filter(item=>item.frequency>=low&&item.frequency<high).reduce((sum,item)=>sum+item.power*frequencyStep,0),tp=band(0,.400001),lf=band(.04,.15),hf=band(.15,.400001);
    return {bins,tp,lf,hf,ratio:hf>0?lf/hf:null,duration};
  }
  function hrvSpectrumChart(spectrum){
    const w=320,h=186,l=38,r=10,t=20,b=29,width=w-l-r,height=h-t-b,maximum=Math.max(1,...spectrum.bins.map(item=>item.power)),x=frequency=>l+frequency/.4*width,y=power=>t+height*(1-Math.log1p(power)/Math.log1p(maximum)),area=[`M${l} ${t+height}`,...spectrum.bins.map(item=>`L${x(item.frequency).toFixed(1)} ${y(item.power).toFixed(1)}`),`L${x(.4)} ${t+height} Z`].join(' '),line=spectrum.bins.map((item,index)=>`${index?'L':'M'}${x(item.frequency).toFixed(1)} ${y(item.power).toFixed(1)}`).join(' ');
    const bands=[['VLF',0,.04,'#f4f6fa'],['LF',.04,.15,'#eaf2ff'],['HF',.15,.4,'#e9f9f5']].map(([name,low,high,color])=>`<rect x="${x(low)}" y="${t}" width="${x(high)-x(low)}" height="${height}" fill="${color}"/><text x="${x((low+high)/2)}" y="${t-5}" text-anchor="middle" font-size="9" fill="#8692a5">${name}</text>`).join('');
    const grid=[0,.5,1].map(part=>{const value=Math.expm1(Math.log1p(maximum)*part),yy=y(value);return `<line x1="${l}" x2="${w-r}" y1="${yy}" y2="${yy}" stroke="${C.grid}"/><text x="2" y="${yy+3}" font-size="8" fill="${C.muted}">${value>=1000?`${Math.round(value/1000)}k`:Math.round(value)}</text>`;}).join('');
    const ticks=[0,.04,.15,.4].map(frequency=>`<text x="${x(frequency)}" y="${h-8}" text-anchor="${frequency===0?'start':frequency===.4?'end':'middle'}" font-size="9" fill="${C.muted}">${frequency.toFixed(2)}</text>`).join('');
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="HRV功率谱密度，横轴频率赫兹，纵轴功率谱密度毫秒平方每赫兹">${bands}${grid}<path d="${area}" fill="#93bbff" opacity=".35"/><path d="${line}" fill="none" stroke="${C.blue}" stroke-width="2" stroke-linejoin="round"/>${ticks}</svg>`;
  }
  function showHrvMeasurement(session){
    const metrics=isExternalHrvSource(session.source)?[[hrvBaseMetric(session.source),hrvMetrics[hrvBaseMetric(session.source)]]]:Object.entries(hrvMetrics);
    const values=metrics.map(([key,metric])=>{const value=session.metrics[key],reference=referenceRanges.hrv[key],status=value<reference.min?'low':value>reference.max?'high':'normal',arrow=status==='low'?'↓':status==='high'?'↑':'';return `<div class="hrv-detail-metric"><span>${metric.label}</span><strong>${value}<small>${metric.unit}</small>${arrow?`<b class="hrv-status ${status}" aria-label="${status==='low'?'低于':'高于'}参考范围">${arrow}</b>`:''}</strong><small>参考范围 ${reference.min}–${reference.max} ${metric.unit}</small></div>`;}).join('');
    const heading=`<div class="hrv-detail-head"><h2>测量详情</h2><button type="button" data-action="close-sheet" aria-label="关闭详情">×</button></div><p class="hrv-detail-meta">${e(fullDetailTime(session.time))}<span>·</span>${e(displaySourceName(session.source))}</p><div class="hrv-detail-grid">${values}</div>`;
    if(isExternalHrvSource(session.source)){sheet(heading,'hrv-detail-sheet');return;}
    const spectrum=hrvPowerSpectrum(session.intervals),frequencyValues=`<div class="hrv-frequency-grid">${[['tp','TP',spectrum?.tp,'ms²'],['lf','LF',spectrum?.lf,'ms²'],['hf','HF',spectrum?.hf,'ms²'],['ratio','LF/HF',spectrum?.ratio,'']].map(([key,label,value,unit])=>`<div class="hrv-frequency-metric" data-frequency-metric="${key}"><span>${label}</span><strong>${value===undefined||value===null?'--':key==='ratio'?value.toFixed(2):Math.round(value)}<small>${unit}</small></strong></div>`).join('')}</div>`;
    const spectrumPlot=spectrum?hrvSpectrumChart(spectrum):'<div class="hrv-frequency-empty">暂无可用频谱数据</div>';
    sheet(`${heading}<div class="hrv-detail-chart"><h3>心率变异性（HRV）图</h3>${hrvIntervalChart(session.intervals)}</div><div class="hrv-detail-chart"><h3>心率散点图（Poincaré Plot）</h3>${hrvPoincareChart(session.intervals)}</div><div class="hrv-detail-chart"><h3>HRV功率谱密度图</h3>${spectrumPlot}${frequencyValues}</div>`,'hrv-detail-sheet');
  }
  function showHrvBeats(encoded){
    let data;try{data=JSON.parse(decodeURIComponent(encoded));}catch{return;}
    const session=hrvMockSessions(data.source).find(item=>fullDetailTime(item.time)===data.time);
    if(!session)return;
    const clock=String(session.time).match(/(\d{1,2}):(\d{2})/),start=clock?(Number(clock[1])*60+Number(clock[2]))*60000:0;
    let elapsed=0;
    const rows=session.intervals.map(interval=>{elapsed+=interval;const time=start+elapsed,hours=String(Math.floor(time/3600000)%24).padStart(2,'0'),minutes=String(Math.floor(time/60000)%60).padStart(2,'0'),seconds=String(Math.floor(time/1000)%60).padStart(2,'0'),hundredths=String(Math.floor(time%1000/10)).padStart(2,'0'),clockText=`${hours}:${minutes}:${seconds}.${hundredths}`,bpm=Math.round(60000/interval);return `<div class="hrv-beat-row"><strong>${bpm}</strong><time>${clockText}</time></div>`;}).join('');
    sheet(`<div class="hrv-detail-head"><h2>逐搏心率（bpm）</h2><button type="button" data-action="close-sheet" aria-label="关闭逐搏列表">×</button></div><p class="hrv-detail-meta">${e(fullDetailTime(session.time))}<span>·</span>${e(displaySourceName(session.source))}</p><div class="hrv-beat-list" aria-label="逐搏测量列表">${rows}</div>`,'hrv-detail-sheet hrv-beat-sheet');
  }
  function showHrvDayRanges(date,sourceName){
    const sessions=hrvMockSessions(sourceName).filter(session=>fullDetailTime(session.time).startsWith(date)&&session.metrics);
    if(!sessions.length)return;
    const metrics=isExternalHrvSource(sourceName)?[[hrvBaseMetric(sourceName),hrvMetrics[hrvBaseMetric(sourceName)]]]:Object.entries(hrvMetrics);
    const values=metrics.map(([key,metric])=>{const numbers=sessions.map(session=>session.metrics[key]).filter(Number.isFinite),low=Math.min(...numbers),high=Math.max(...numbers),reference=referenceRanges.hrv[key],display=low===high?String(low):`${low}–${high}`;return `<div class="hrv-detail-metric"><span>${e(metric.label)}</span><strong>${e(display)}<small>${e(metric.unit)}</small></strong><small>参考范围 ${reference.min}–${reference.max} ${e(metric.unit)}</small></div>`;}).join('');
    sheet(`<div class="hrv-detail-head"><h2>每日HRV</h2><button type="button" data-action="close-sheet" aria-label="关闭详情">×</button></div><p class="hrv-detail-meta">${e(date)}<span>·</span>${e(displaySourceName(sourceName))}</p><div class="hrv-detail-grid">${values}</div>`,'hrv-detail-sheet');
  }
  function referenceDetailBlocks(data){
    const numbers=(String(data.value||'').match(/\d+(?:\.\d+)?/g)||[]).map(Number),route=state.route;let cards=[];
    if(route==='heart'&&numbers.length)cards=[referenceDetailMetric('心率',numbers.slice(0,2),referenceRanges.heart,{min:40,max:120},' bpm')];
    if(route==='oxygen'&&numbers.length)cards=[referenceDetailMetric('血氧饱和度',[numbers[0]],referenceRanges.oxygen,{min:90,max:102},'%')];
    if(route==='bp'){
      const paired=String(data.value||'').match(/(\d+)\s*\/\s*(\d+)/);
      if(paired)cards=referenceRanges.bloodPressure.map((reference,index)=>referenceDetailMetric(reference.label,[Number(paired[index+1])],reference,index===0?{min:60,max:160}:{min:40,max:110},' mmHg'));
      else if(numbers.length){const index=data.title==='舒张压'?1:0,reference=referenceRanges.bloodPressure[index];cards=[referenceDetailMetric(reference.label,[numbers[0]],reference,index===0?{min:60,max:160}:{min:40,max:110},' mmHg')];}
    }
    return cards.length?`<div class="assessment-detail-list">${cards.join('')}</div>`:'';
  }
  function showDetail(encoded){
    let data;
    try{data=JSON.parse(decodeURIComponent(encoded));}catch{return;}
    if(state.route==='hrv'&&mentalAssessmentMetrics.some(metric=>metric.label===data.title)){
      showAssessmentDetail('心理健康评估',data.time,data.source,mentalAssessmentMetrics,mentalAssessmentScale,mentalAssessmentSessions(data.source));
      return;
    }
    if(state.route==='heart'&&heartAssessmentMetrics.some(metric=>metric.label===data.title)){
      showAssessmentDetail('心脏健康评估',data.time,data.source,heartAssessmentMetrics,heartAssessmentScale,heartAssessmentSessions(data.source));
      return;
    }
    if(state.route==='hrv'&&Object.values(hrvMetrics).some(metric=>metric.label===data.title)){
      const session=hrvMockSessions(data.source).find(item=>fullDetailTime(item.time)===data.time);
      if(session)showHrvMeasurement(session);
      else showHrvDayRanges(data.time,data.source);
      return;
    }
    const reference=referenceDetailBlocks(data),heading=`<div class="hrv-detail-head"><h2>${e(data.title||'记录详情')}</h2><button type="button" data-action="close-sheet" aria-label="关闭详情">×</button></div><p class="hrv-detail-meta">${e(data.time||'—')}<span>·</span>${e(displaySourceName(data.source||'—'))}</p>`;
    sheet(`${heading}${reference||`<div class="metric-number" style="margin:0 0 13px"><strong style="font-size:30px">${e(data.value||'—')}</strong></div>`}${data.note?`<div class="callout">${e(data.note)}</div>`:''}`,'assessment-detail-sheet');
  }
  function sourceIcon(name){const type=sourceType(name);return icon(type==='苹果健康'?'heart':type==='华为运动健康'?'activity':type==='手动录入'?'list':type==='蓝牙血压计'?'bp':'pulse');}
  function renderSourcePicker(){
    const route=state.sourceSheetRoute;if(!route)return;
    const aggregate=aggregateRoutes.has(route),options=aggregate?eligibleSources(route):orderedSources(route),title=aggregate?'查看数据来源':'调整来源排序',help=aggregate?'所有已接入的数据来源都汇总展示。':'拖动右侧按钮，调整此指标的数据来源优先级。';
    const rows=options.map((name,index)=>{
      const device=state.sourceSettings.deviceInstances.find(item=>deviceSourceLabel(item)===name);
      const status=device&&!device.bound?'已解绑':'';
      const sourceLabel=device?device.name:name,deviceId=device?`${device.name==='HELOWIN WATCH H1'?'IMEI':'SN'} ${device.id}`:'';
      return `<div class="source-order-row${aggregate?'':' priority-row'}${status?' source-history-row':''}" ${aggregate?'':`data-priority-name="${e(name)}"`}><span class="source-order-icon">${sourceIcon(name)}</span><span class="source-order-name"><strong>${e(sourceLabel)}</strong>${deviceId?`<small>${e(deviceId)}</small>`:''}</span>${status?`<span class="source-history-status">${status}</span>`:''}${!aggregate&&index===0?'<span class="source-preferred">优先</span>':''}${aggregate?'':`<button class="priority-drag-handle" data-priority-drag="${e(name)}" aria-label="拖动排序${e(name)}">☰</button>`}</div>`;
    }).join('');
    sheetRoot.innerHTML=`<div class="sheet-overlay" data-action="overlay"><div class="sheet source-settings-sheet source-order-sheet" role="dialog" aria-modal="true" aria-label="${e(pageNames[route])}${title}"><div class="sheet-handle"></div><div class="source-sheet-head"><h2>${title}</h2><button class="source-sheet-close" data-action="close-sheet" aria-label="关闭">×</button></div><p class="source-sheet-help">${help}</p><div class="source-order-list">${rows||'<div class="source-option-empty">暂无可用数据来源</div>'}</div></div></div>`;
    sheetRoot.querySelector?.('.source-sheet-close')?.focus?.();
  }
  function openSourcePicker(route){if(!sourceOptions[route]||activityDetails.has(route))return;state.sourceSheetRoute=route;renderSourcePicker();}
  function openAuthorizationFlow(name){if(!platformNames.includes(name))return;if(typeof window.HeartPlus?.openAuthorization==='function')window.HeartPlus.openAuthorization(name);else toast('正在打开授权流程');}
  function openBindingAgent(){if(typeof window.HeartPlus?.openDeviceBindingAgent==='function'){window.HeartPlus.openDeviceBindingAgent();return;}sheet('<h2>设备绑定助手</h2><iframe class="binding-agent-frame" src="ecg/index.html?drawer=bind" title="设备绑定助手"></iframe>','binding-agent-sheet');}
  function showAssistant(){sheet(`<h2>健康助手</h2><p>今天已记录心率、活动与睡眠等健康数据。</p><div class="sheet-options"><button class="sheet-option" data-route="heart">查看心率变化</button><button class="sheet-option" data-route="sleep">查看睡眠记录</button><button class="sheet-option" data-route="activity">查看活动进度</button></div>`);}
  function showProfile(){sheet(`<h2>我的</h2><div class="sheet-options"><button class="sheet-option" data-route="sourceSettings">健康数据授权</button><button class="sheet-option" data-route="deviceManagement">健康设备管理</button><button class="sheet-option" data-route="metrics">全部健康指标</button></div>`);}
  function showAddForm(kind){let body='';if(kind==='weight')body=`<h2>记录体重</h2><p>新增记录后，顶部最近一次测量和记录明细会同步更新。</p><form data-form="weight"><label for="weightValue">体重（kg）</label><input id="weightValue" name="weight" type="number" step="0.1" min="20" max="400" required placeholder="例如 78.5"><div class="form-actions"><button type="button" class="outlined-button" data-action="close-sheet">取消</button><button type="submit" class="primary-button">保存记录</button></div></form>`;
    if(kind==='diet')body=`<h2>记录饮食</h2><p>餐次和摄入热量将加入今天的记录。</p><form data-form="diet"><label for="foodName">食物或餐次</label><input id="foodName" name="name" type="text" maxlength="24" required placeholder="例如 午后加餐"><label for="foodKcal">摄入热量（kcal）</label><input id="foodKcal" name="kcal" type="number" step="1" min="1" max="3000" required placeholder="例如 180"><div class="form-actions"><button type="button" class="outlined-button" data-action="close-sheet">取消</button><button type="submit" class="primary-button">保存记录</button></div></form>`;
    if(kind==='bp')body=`<h2>记录血压</h2><p>收缩压与舒张压必须同时填写，生成一条配对测量记录。</p><form data-form="bp"><label for="sysValue">收缩压（mmHg）</label><input id="sysValue" name="sys" type="number" step="1" min="40" max="260" required placeholder="例如 120"><label for="diaValue">舒张压（mmHg）</label><input id="diaValue" name="dia" type="number" step="1" min="30" max="180" required placeholder="例如 80"><div class="form-actions"><button type="button" class="outlined-button" data-action="close-sheet">取消</button><button type="submit" class="primary-button">保存记录</button></div></form>`;
    sheet(body);
  }
  function saveForm(form){const kind=form.dataset.form,fd=new FormData(form),now=new Date(),time=`今天 ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;if(kind==='weight'){const v=Number(fd.get('weight'));if(!Number.isFinite(v)||v<20||v>400)return;state.latestWeight=v.toFixed(1);state.added.weight.unshift({value:state.latestWeight,time});}
    if(kind==='diet'){const name=String(fd.get('name')||'').trim(),v=Number(fd.get('kcal'));if(!name||!Number.isFinite(v)||v<1||v>3000)return;state.extraDiet+=v;state.added.diet.unshift({name,value:v,time});}
    if(kind==='bp'){const sys=Number(fd.get('sys')),dia=Number(fd.get('dia'));if(!Number.isFinite(sys)||!Number.isFinite(dia)||sys<=dia||sys<40||sys>260||dia<30||dia>180){toast('请填写有效的成对血压值');return;}state.latestBp=[String(sys),String(dia)];state.added.bp.unshift({sys,dia,time});}
    closeSheet();render(false);toast('记录已保存');
  }

  document.addEventListener('click',event=>{
    const target=event.target;
    if(handleSleepClick(target))return;
    if(target.closest('[data-activity-date]')){selectActivityDate(target.closest('[data-activity-date]').dataset.activityDate);return;}
    if(target.closest('[data-activity-week]')){const date=activityDate();date.setDate(date.getDate()+7*Number(target.closest('[data-activity-week]').dataset.activityWeek));const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());selectActivityDate(activityDateKey(date>today?today:date));return;}
    if(target.closest('[data-list-more]')){const key=target.closest('[data-list-more]').dataset.listMore,step=key.endsWith('|days')?7:10;state.recordLimits[key]=(state.recordLimits[key]||step)+step;render(false);return;}
    if(target.closest('[data-group-key]')){const key=target.closest('[data-group-key]').dataset.groupKey;if(state.expandedRecordGroups.has(key))state.expandedRecordGroups.delete(key);else state.expandedRecordGroups.add(key);return;}
    if(target.closest('[data-route]')){navigate(target.closest('[data-route]').dataset.route);return;}
    if(target.closest('[data-platform-authorize]')){openAuthorizationFlow(target.closest('[data-platform-authorize]').dataset.platformAuthorize);return;}
    if(target.closest('[data-device-unbind]')){setDeviceBound(target.closest('[data-device-unbind]').dataset.deviceUnbind,false);return;}
    if(target.closest('[data-range]')){setRange(target.closest('[data-range]').dataset.range);return;}
    if(target.closest('[data-hrv-metric]')){const metric=target.closest('[data-hrv-metric]').dataset.hrvMetric;if(hrvMetrics[metric]){state.hrvMetric=metric;render(false);}return;}
    if(target.closest('[data-heart-assessment-metric]')){const metric=target.closest('[data-heart-assessment-metric]').dataset.heartAssessmentMetric;if(heartAssessmentMetrics.some(item=>item.key===metric)){state.heartAssessmentMetric=metric;render(false);}return;}
    if(target.closest('[data-mental-assessment-metric]')){const metric=target.closest('[data-mental-assessment-metric]').dataset.mentalAssessmentMetric;if(mentalAssessmentMetrics.some(item=>item.key===metric)){state.mentalAssessmentMetric=metric;render(false);}return;}
    if(target.closest('[data-period-step]')){setPeriodStep(Number(target.closest('[data-period-step]').dataset.periodStep));return;}
    if(target.closest('[data-temp]')){state.temp=target.closest('[data-temp]').dataset.temp;render(false);return;}
    if(target.closest('[data-set-status]')){state.demoStatus=target.closest('[data-set-status]').dataset.setStatus;closeSheet();render(false);return;}
    if(target.closest('[data-hrv-beats]')){showHrvBeats(target.closest('[data-hrv-beats]').dataset.hrvBeats);return;}
    const detail=target.closest('[data-detail]');
    if(detail){openMetricDetail(detail.dataset.detail,detail);return;}
    const action=target.closest('[data-action]');if(!action)return;
    if(action.dataset.action==='close-sheet'||(action.dataset.action==='overlay'&&target===action)){closeSheet(false);return;}
    switch(action.dataset.action){case'back':goBack();break;case'source-menu':openSourcePicker(state.route);break;case'source-settings':navigate('sourceSettings');break;case'activity-calendar':showActivityCalendar();break;case'period-reset':resetPeriod();break;case'bind-new-device':openBindingAgent();break;case'assistant':showAssistant();break;case'profile':showProfile();break;case'reset-state':state.demoStatus='normal';render(false);toast('数据已刷新');break;case'add-weight':showAddForm('weight');break;case'add-diet':showAddForm('diet');break;case'add-bp':showAddForm('bp');break;}
  });
  document.addEventListener('submit',event=>{if(event.target.matches('[data-form]')){event.preventDefault();saveForm(event.target);}});
  document.addEventListener('pointerdown',startPriorityDrag);
  document.addEventListener('pointermove',movePriorityDrag);
  document.addEventListener('pointerup',endPriorityDrag);
  document.addEventListener('pointercancel',endPriorityDrag);
  document.addEventListener('keydown',event=>{const handle=event.target.closest?.('[data-priority-drag]');if(!handle||!state.sourceSheetRoute||!['ArrowUp','ArrowDown'].includes(event.key))return;const visible=orderedSources(state.sourceSheetRoute),index=visible.indexOf(handle.dataset.priorityDrag),target=visible[index+(event.key==='ArrowUp'?-1:1)];if(target){event.preventDefault();reorderPriority(state.sourceSheetRoute,handle.dataset.priorityDrag,target);document.querySelector(`[data-priority-drag="${handle.dataset.priorityDrag}"]`)?.focus();}});
  document.addEventListener('keydown',event=>{
    if(event.key==='Tab'&&app.inert){
      const layer=sheetRoot.lastElementChild;
      const controls=layer.querySelectorAll('button:not([disabled]),[tabindex="0"]');
      const atEnd=event.shiftKey?event.target===controls[0]:event.target===controls[controls.length-1];
      if(atEnd||!layer.contains(event.target)||(event.shiftKey&&event.target.matches('[data-sheet-initial-focus]'))){
        event.preventDefault();
        (event.shiftKey?controls[controls.length-1]:controls[0])?.focus();
      }
    }
    if((event.key==='Enter'||event.key===' ')&&state.route==='sleep'&&event.target.matches('[data-sleep-vital-hour]')){
      event.preventDefault();
      openSleepVitalHour(event.target);
    }else if((event.key==='Enter'||event.key===' ')&&state.route==='sleep'&&event.target.matches('[data-sleep-vital-night]')){
      event.preventDefault();
      openSleepVitalNight(event.target);
    }else if((event.key==='Enter'||event.key===' ')&&state.route==='sleep'&&event.target.matches('g[data-sleep-night]')){
      event.preventDefault();
      openSleepReport(event.target);
    }else if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-hrv-beats]')){
      event.preventDefault();
      showHrvBeats(event.target.dataset.hrvBeats);
    }else if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-detail]')){
      event.preventDefault();
      openMetricDetail(event.target.dataset.detail,event.target);
    }
    if(event.key==='Escape')closeSheet(false);
  });
  window.addEventListener('message',event=>{
    if(event.source!==sheetRoot.querySelector('iframe.binding-agent-frame')?.contentWindow)return;
    if(event.data?.type!=='ecg-device-bound')return;
    const {name,id,imei}=event.data.device||{};
    if(!deviceDefinitions[name])return;
    const key=String(imei||id||defaultDeviceIds[name]);
    let item=state.sourceSettings.deviceInstances.find(device=>device.name===name&&device.id===key);
    if(item)item.bound=true;
    else{
      item={name,id:key,bound:true,history:true};
      state.sourceSettings.deviceInstances.push(item);
      for(const route of deviceDefinitions[name])appendPrioritySource(route,deviceSourceLabel(item));
    }
    if(name==='HELOWIN WATCH H1'){
      item.sleepHistory=true;
      appendPrioritySource('sleep',deviceSourceLabel(item));
    }
    state.sourceSettings.boundDevices=[...new Set(state.sourceSettings.deviceInstances.filter(device=>device.bound).map(device=>device.name))];
    saveSourceSettings();render(false);toast(`${name}已绑定`);
  });
  window.addEventListener('hashchange',()=>{const key=location.hash.replace(/^#\/?/,'');if(pageNames[key]&&key!==state.route){if(app.inert)closeSheet();state.route=key;state.demoStatus='normal';render(true);}});
  const initial=location.hash.replace(/^#\/?/,'');if(pageNames[initial])state.route=initial;render(true);
})();
