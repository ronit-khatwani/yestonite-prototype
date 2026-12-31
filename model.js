const spec = {"slug": "yestonite", "company": "YesTonite", "brand": "First Hello", "kind": "social", "dark": "#382345", "accent": "#FFD3BD", "source": "https://yestonite.com/", "purpose": "Conversation-first discovery with privacy and consent controls.", "hero": "Make the first move", "value": "3", "caption": "Sample profiles nearby", "section": "Discover people", "done": "Chat opened", "action": "Say hello", "unit": "", "items": [{"title": "Alex, 26", "meta": "Active now · Arts & coffee", "amount": 1.0, "detail": "Send a respectful opening message. The demo keeps identities and conversations local.", "display": "Coffee & art"}, {"title": "Jordan, 28", "meta": "Online today · Music", "amount": 2.0, "detail": "A friendly introduction can open a thread without requiring a match.", "display": "Music & walks"}, {"title": "Sam, 29", "meta": "Online today · Travel", "amount": 3.0, "detail": "Start a conversation, or skip if you prefer. No real users are contacted.", "display": "Food & travel"}]};
function initial(){return {items:spec.items.map((i,id)=>({...i,id,done:false,note:'',quantity:0})),history:[]}}
function reduce(state,action){
 if(action.type==='reset')return initial();
 if(!['complete','undo'].includes(action.type)||!state.items.some(i=>i.id===action.id))return state;
 const quantity=Math.min(20,Math.max(1,Math.floor(Number(action.quantity)||1)));
 const items=state.items.map(i=>i.id===action.id?(action.type==='undo'?{...i,done:false,quantity:0,note:''}:{...i,done:true,quantity:spec.kind==='commerce'?quantity:1,note:String(action.note||'').slice(0,280)}):i);
 return {items,history:[...state.history,{id:action.id,type:action.type}]};
}
function summary(state){
 const done=state.items.filter(i=>i.done);return {done:done.length,pending:state.items.length-done.length,quantity:done.reduce((n,i)=>n+i.quantity,0),total:Math.round(done.reduce((n,i)=>n+i.amount*i.quantity,0)*100)/100}
}
function filterItems(state,query='',filter='All'){
 const q=String(query).trim().toLowerCase();return state.items.filter(i=>(filter==='All'||(filter==='Done'?i.done:!i.done))&&[i.title,i.meta,i.detail,i.note].some(s=>s.toLowerCase().includes(q)));
}
module.exports={spec,initial,reduce,summary,filterItems};
