const React = require('react');
const {View,Text,Pressable,ScrollView,TextInput,SafeAreaView,StatusBar,StyleSheet,Platform,Modal,KeyboardAvoidingView} = require('react-native');

const {spec,initial,reduce,summary,filterItems} = require('./model');
const h=React.createElement;
const {useState,useReducer}=React;
const C={background:'#F6F7F5',surface:'#FFFFFF',ink:'#162524',muted:'#576A65',line:'#E1E7E4',primary:spec.dark,accent:spec.accent};
const styles=StyleSheet.create({
  safe:{flex:1,backgroundColor:C.background},header:{paddingHorizontal:22,paddingTop:12,paddingBottom:8,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
  logo:{width:42,height:42,borderRadius:14,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'},
  glyph:{fontSize:21,color:C.accent,fontWeight:'800'},brand:{fontSize:19,fontWeight:'800',color:C.ink,letterSpacing:-.5},tiny:{fontSize:11,fontWeight:'700',letterSpacing:1.1,color:C.muted},
  scroll:{paddingHorizontal:22,paddingTop:12,paddingBottom:24},hero:{borderRadius:28,padding:23,backgroundColor:C.primary,minHeight:190,overflow:'hidden'},heroTop:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},heroLabel:{color:C.accent,fontSize:11,fontWeight:'800',letterSpacing:1.3},heroTitle:{color:'#fff',fontSize:25,fontWeight:'700',letterSpacing:-.7,marginTop:18},heroValue:{color:'#fff',fontSize:38,fontWeight:'800',letterSpacing:-1.1,marginTop:6},heroCaption:{color:'#fff',opacity:.78,fontSize:13,marginTop:3},progress:{height:8,backgroundColor:'#ffffff28',borderRadius:6,marginTop:18,overflow:'hidden'},progressFill:{backgroundColor:C.accent,height:8,borderRadius:6},
  metricRow:{flexDirection:'row',gap:10,marginTop:12},metric:{flex:1,padding:16,borderRadius:20,backgroundColor:C.surface,borderWidth:1,borderColor:C.line},metricValue:{fontSize:23,fontWeight:'800',color:C.ink},metricLabel:{fontSize:12,color:C.muted,marginTop:3},
  heading:{fontSize:21,fontWeight:'800',letterSpacing:-.4,color:C.ink,marginTop:25,marginBottom:10},row:{flexDirection:'row',alignItems:'center',gap:9},search:{backgroundColor:C.surface,borderWidth:1,borderColor:C.line,borderRadius:14,paddingHorizontal:14,paddingVertical:10,color:C.ink,fontSize:14,marginBottom:12},
  segment:{flexDirection:'row',gap:6,marginBottom:12},chip:{paddingVertical:8,paddingHorizontal:13,borderRadius:20,backgroundColor:'#E8ECE9'},chipOn:{backgroundColor:C.primary},chipText:{fontWeight:'700',fontSize:12,color:C.muted},chipTextOn:{color:'#fff'},
  card:{backgroundColor:'#fff',borderRadius:20,borderWidth:1,borderColor:C.line,padding:15,marginBottom:10},iconBox:{width:49,height:49,borderRadius:15,backgroundColor:C.accent,alignItems:'center',justifyContent:'center'},itemIcon:{fontWeight:'800',color:C.primary,fontSize:19},itemTitle:{fontSize:16,fontWeight:'800',color:C.ink},itemMeta:{fontSize:12,color:C.muted,marginTop:4},itemValue:{fontSize:13,fontWeight:'700',color:C.primary},pill:{paddingHorizontal:9,paddingVertical:6,borderRadius:10,backgroundColor:'#E8F0EA'},pillText:{fontSize:11,fontWeight:'800',color:C.primary},description:{fontSize:14,color:C.muted,lineHeight:21,marginTop:10},footer:{fontSize:11,color:C.muted,lineHeight:17,marginTop:10},
  tabbar:{flexDirection:'row',borderTopWidth:1,borderColor:C.line,backgroundColor:C.surface,padding:8,paddingBottom:Platform.OS==='android'?14:8},tab:{flex:1,alignItems:'center',paddingVertical:10,borderRadius:15},tabActive:{backgroundColor:C.accent},tabLabel:{fontWeight:'700',fontSize:11,color:C.primary,marginTop:4},tabIcon:{fontWeight:'800',fontSize:19,color:C.primary},
  overlay:{flex:1,justifyContent:'flex-end',backgroundColor:'#0008'},sheet:{backgroundColor:'#fff',padding:23,borderTopLeftRadius:30,borderTopRightRadius:30,maxHeight:'88%'},handle:{alignSelf:'center',width:36,height:4,backgroundColor:C.line,borderRadius:3,marginBottom:20},sheetTitle:{fontSize:27,fontWeight:'800',color:C.ink,letterSpacing:-.7,marginTop:8},body:{fontSize:16,lineHeight:24,color:C.ink,marginVertical:14},label:{fontSize:12,fontWeight:'800',color:C.muted,marginTop:10,marginBottom:7},input:{backgroundColor:C.background,borderWidth:1,borderColor:C.line,borderRadius:14,padding:13,minHeight:78,textAlignVertical:'top',color:C.ink},button:{backgroundColor:C.primary,borderRadius:15,alignItems:'center',padding:15,marginTop:12},buttonText:{color:'#fff',fontSize:15,fontWeight:'800'},outline:{backgroundColor:'#fff',borderWidth:1,borderColor:C.line},outlineText:{color:C.primary,fontSize:14,fontWeight:'700'},empty:{padding:22,backgroundColor:'#fff',borderRadius:18,borderWidth:1,borderColor:C.line},count:{fontSize:20,fontWeight:'800',color:C.ink},notice:{borderRadius:13,padding:12,backgroundColor:'#E7F1E9',marginTop:10},
});
const T=(txt,st,props={})=>h(Text,{style:st,...props},txt);
const V=(st,...children)=>h(View,{style:st},...children);
const B=(label,onPress,style,txtStyle)=>h(Pressable,{onPress,style,accessibilityRole:'button',accessibilityLabel:label},T(label,txtStyle));
const symbols={finance:['↗','◷','≋'],social:['♥','✦','○'],voice:['◉','≋','↗'],field:['⌁','◇','✓'],impact:['↗','✿','☼'],kitchen:['◷','▤','◆'],analytics:['▥','↗','▦'],commerce:['+','+','+'],reading:['≡','✦','▤']};
function App(){
 const [state,dispatch]=useReducer(reduce,undefined,initial);const [tab,setTab]=useState('Today');const [query,setQuery]=useState('');const [filter,setFilter]=useState('All');const [selected,setSelected]=useState(null);const [note,setNote]=useState('');const [qty,setQty]=useState(1);
 const sum=summary(state);const items=filterItems(state,query,tab==='Activity'?'Done':filter);
 const open=(item)=>{setSelected(item.id);setNote(item.note||'');setQty(item.quantity||1)};
 const item=state.items.find(i=>i.id===selected);
 const doAction=()=>{dispatch({type:'complete',id:selected,note,quantity:qty});setSelected(null)};
 const isCommerce=spec.kind==='commerce';
 const heroValue=isCommerce?'₹'+sum.total:spec.kind==='impact'?(12.4-sum.total).toFixed(1)+' kg':spec.value;
 const heroCaption=spec.kind==='impact'?'Illustrative remaining weekly CO₂e':spec.caption;
 const renderCard=(i)=>h(Pressable,{key:i.id,onPress:()=>open(i),style:styles.card,accessibilityRole:'button',accessibilityLabel:i.title+', '+(i.done?spec.done:'pending')},
  V(styles.row,V(styles.iconBox,T(symbols[spec.kind][i.id%3],styles.itemIcon)),
    V({flex:1},T(i.title,styles.itemTitle),T(i.meta,styles.itemMeta)),
    i.done?V(styles.pill,T(spec.done,styles.pillText)):T(i.display,styles.itemValue)),
  (spec.kind==='reading'||spec.kind==='voice')?T(i.detail,styles.description,{numberOfLines:2}):null,
  i.done&&i.note?T(i.note,styles.footer,{numberOfLines:2}):null);
 const hero=V(styles.hero,V(styles.heroTop,T(spec.brand.toUpperCase(),styles.heroLabel),T('LOCAL DEMO',styles.heroLabel)),
  T(spec.hero,styles.heroTitle),T(heroValue,styles.heroValue),T(heroCaption,styles.heroCaption),
  V(styles.progress,V([styles.progressFill,{width:(sum.done/state.items.length*100)+'%'}])));
 const metricLabel= isCommerce?'Items in basket':spec.kind==='impact'?'Avoided CO₂e':'Completed';
 const metricVal=isCommerce?sum.quantity:spec.kind==='impact'?sum.total.toFixed(1)+' kg':sum.done+' / '+state.items.length;
 const tabs=['Today','Activity','About'];
 return h(SafeAreaView,{style:styles.safe},h(StatusBar,{barStyle:'dark-content',backgroundColor:C.background}),
  V(styles.header,V(styles.row,V(styles.logo,T(symbols[spec.kind][0],styles.glyph)),V({},T(spec.brand,styles.brand),T('Concept by Ronit Khatwani',styles.tiny))),V(styles.pill,T('MOCK DATA',styles.pillText))),
  h(ScrollView,{contentContainerStyle:styles.scroll,keyboardShouldPersistTaps:'handled'},
    tab==='About'?V(styles.card,T('About this prototype',styles.heading),T(spec.purpose,styles.body),T('Independent concept, not affiliated with '+spec.company+'. Synthetic data, local state only. No live API, external messages, transactions, or production authorization.',styles.description),T('Product reference: '+spec.source,styles.footer),B('Reset all sample data',()=>dispatch({type:'reset'}),styles.button,styles.buttonText)):
    V({},hero,V(styles.metricRow,V(styles.metric,T(String(metricVal),styles.metricValue),T(metricLabel,styles.metricLabel)),V(styles.metric,T(String(sum.pending),styles.metricValue),T('Remaining',styles.metricLabel))),
      T(tab==='Activity'?'Completed activity':spec.section,styles.heading),
      h(TextInput,{value:query,onChangeText:setQuery,placeholder:'Search '+(tab==='Activity'?'activity':'items'),placeholderTextColor:C.muted,style:styles.search,accessibilityLabel:'Search items'}),
      tab==='Today'?V(styles.segment,...['All','Pending','Done'].map(f=>h(Pressable,{key:f,onPress:()=>setFilter(f),style:[styles.chip,filter===f&&styles.chipOn],accessibilityRole:'button',accessibilityState:{selected:filter===f}},T(f,[styles.chipText,filter===f&&styles.chipTextOn])))):null,
      ...items.map(renderCard),items.length===0?V(styles.empty,T('Nothing to show',styles.itemTitle),T('Try another filter or complete an item.',styles.description)):null,
      T('Sample workflow · No live data or external actions',styles.footer))),
  V(styles.tabbar,...tabs.map((t,k)=>h(Pressable,{key:t,onPress:()=>{setTab(t);setQuery('');setFilter('All')},style:[styles.tab,tab===t&&styles.tabActive],accessibilityRole:'tab',accessibilityState:{selected:tab===t}},T(['⌂','✓','ⓘ'][k],styles.tabIcon),T(t,styles.tabLabel)))),
  h(Modal,{visible:!!item,transparent:true,animationType:'slide',onRequestClose:()=>setSelected(null)},h(KeyboardAvoidingView,{behavior:Platform.OS==='ios'?'padding':undefined,style:styles.overlay},item?V(styles.sheet,V(styles.handle),T(item.meta,styles.tiny),T(item.title,styles.sheetTitle),T(item.display,{fontSize:20,fontWeight:'800',color:C.primary,marginTop:6}),h(ScrollView,{keyboardShouldPersistTaps:'handled'},T(item.detail,styles.body),
     isCommerce?V(styles.row,B('−',()=>setQty(Math.max(1,qty-1)),[styles.chip,{minWidth:48}],styles.count),T(String(qty),styles.count),B('+',()=>setQty(Math.min(20,qty+1)),[styles.chip,{minWidth:48}],styles.count),T('₹'+(qty*item.amount),styles.count)):null,
     T(spec.kind==='social'&&spec.company==='YesTonite'?'Optional opening message':'Optional note',styles.label),
     h(TextInput,{value:note,onChangeText:setNote,placeholder:'Add a private sample note',placeholderTextColor:C.muted,multiline:true,maxLength:280,style:styles.input}),
     item.done?V(styles.notice,T('Completed locally. You can update the note, or undo this action.',styles.description)):null,
     B(item.done?'Update '+(isCommerce?'basket':'record'):spec.action,doAction,styles.button,styles.buttonText),
     item.done?B('Undo action',()=>{dispatch({type:'undo',id:item.id});setSelected(null)},[styles.button,styles.outline],styles.outlineText):null,
     B('Close',()=>setSelected(null),[styles.button,styles.outline],styles.outlineText))):null)));
}
module.exports=App;
